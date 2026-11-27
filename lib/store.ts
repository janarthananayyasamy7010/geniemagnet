import 'server-only';
import { promises as fs } from 'fs';
import path from 'path';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { seedDocs, SEED_VERSION } from '@/content/seed';

export type Status = 'draft' | 'published' | 'scheduled';
export type Doc<T = any> = {
  id: string;
  collection: string;
  slug: string;
  data: T;
  status: Status;
  scheduled_at: string | null;
  created_at: string;
  updated_at: string;
};

const SUPA_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPA_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const usingSupabase = Boolean(SUPA_URL && SUPA_KEY);

let supa: SupabaseClient | null = null;
function sb() {
  if (!supa) supa = createClient(SUPA_URL!, SUPA_KEY!, { auth: { persistSession: false } });
  return supa;
}

const uid = () => crypto.randomUUID();
const now = () => new Date().toISOString();

/* ───────── local JSON adapter (dev / testing) ───────── */
const DB_FILE = path.join(process.cwd(), '.data', 'db.json');
let mem: Doc[] | null = null;
async function loadLocal(): Promise<Doc[]> {
  if (mem) return mem;
  try {
    mem = JSON.parse(await fs.readFile(DB_FILE, 'utf8')) as Doc[];
    const marker = mem.find((d) => d.collection === 'system' && d.slug === 'seeded');
    const from = marker?.data?.version || 1;
    if (from < SEED_VERSION) {
      for (const s of upgrades(from)) {
        const ex = mem.find((d) => d.collection === s.collection && d.slug === s.slug);
        if (!ex) mem.push({ id: uid(), created_at: now(), updated_at: now(), ...s } as Doc);
        else if (!ex.data?.userEdited) ex.data = s.data;
      }
      if (marker) marker.data = { ...marker.data, version: SEED_VERSION };
      else mem.push({ id: uid(), collection: 'system', slug: 'seeded', data: { version: SEED_VERSION }, status: 'published', scheduled_at: null, created_at: now(), updated_at: now() });
      await saveLocal();
    }
  } catch {
    mem = seedDocs().map((d) => ({ id: uid(), created_at: now(), updated_at: now(), scheduled_at: null, status: 'published' as Status, ...d }));
    mem.push({ id: uid(), collection: 'system', slug: 'seeded', data: { version: SEED_VERSION }, status: 'published', scheduled_at: null, created_at: now(), updated_at: now() });
    await saveLocal();
  }
  return mem;
}
async function saveLocal() {
  try {
    await fs.mkdir(path.dirname(DB_FILE), { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(mem, null, 1));
  } catch {
    /* read-only filesystem (e.g. serverless without Supabase) – keep in memory */
  }
}

/** Starter content added or rewritten after a given seed version (never overwrites what you edited in the dashboard). */
function upgrades(from: number) {
  return seedDocs().filter((d) => (d.rev || 1) > from).map(({ rev, ...d }) => ({ status: 'published' as Status, scheduled_at: null, ...d }));
}

/* ───────── seeding for Supabase ───────── */
let seededCheck: Promise<void> | null = null;
async function ensureSeeded() {
  if (!usingSupabase) return;
  if (!seededCheck) {
    seededCheck = (async () => {
      const { data, error } = await sb().from('documents').select('id,data').eq('collection', 'system').eq('slug', 'seeded').maybeSingle();
      if (error) throw new Error('Supabase: ' + error.message + ' — did you run supabase/schema.sql?');
      if (data) {
        const from = (data as any).data?.version || 1;
        if (from >= SEED_VERSION) return;
        for (const s of upgrades(from)) {
          const { data: ex } = await sb().from('documents').select('id,data').eq('collection', s.collection).eq('slug', s.slug).maybeSingle();
          if (!ex) await sb().from('documents').insert(s);
          else if (!(ex as any).data?.userEdited) await sb().from('documents').update({ data: s.data, updated_at: now() }).eq('id', (ex as any).id);
        }
        await sb().from('documents').update({ data: { ...(data as any).data, version: SEED_VERSION } }).eq('id', (data as any).id);
        return;
      }
      const rows: any[] = seedDocs().map(({ rev, ...d }) => ({ status: 'published', scheduled_at: null, ...d }));
      rows.push({ collection: 'system', slug: 'seeded', data: { at: now(), version: SEED_VERSION }, status: 'published', scheduled_at: null });
      for (let i = 0; i < rows.length; i += 200) {
        const { error: e } = await sb().from('documents').upsert(rows.slice(i, i + 200), { onConflict: 'collection,slug' });
        if (e) throw new Error('Seeding failed: ' + e.message);
      }
    })().catch((e) => {
      seededCheck = null;
      throw e;
    });
  }
  return seededCheck;
}

/* ───────── public API ───────── */
export async function listDocs<T = any>(collection: string, opts: { publicOnly?: boolean } = {}): Promise<Doc<T>[]> {
  let docs: Doc[];
  if (usingSupabase) {
    await ensureSeeded();
    const { data, error } = await sb().from('documents').select('*').eq('collection', collection).order('created_at', { ascending: true });
    if (error) throw new Error(error.message);
    docs = data as Doc[];
  } else {
    docs = (await loadLocal()).filter((d) => d.collection === collection);
  }
  if (opts.publicOnly) docs = docs.filter(isLive);
  return docs.sort((a, b) => (a.data?.order ?? 999) - (b.data?.order ?? 999)) as Doc<T>[];
}

export function isLive(d: Doc) {
  if (d.status === 'published') return true;
  if (d.status === 'scheduled' && d.scheduled_at && new Date(d.scheduled_at) <= new Date()) return true;
  return false;
}

export async function getDoc<T = any>(collection: string, slug: string, opts: { publicOnly?: boolean } = {}): Promise<Doc<T> | null> {
  let doc: Doc | null = null;
  if (usingSupabase) {
    await ensureSeeded();
    const { data } = await sb().from('documents').select('*').eq('collection', collection).eq('slug', slug).maybeSingle();
    doc = (data as Doc) || null;
  } else {
    doc = (await loadLocal()).find((d) => d.collection === collection && d.slug === slug) || null;
  }
  if (doc && opts.publicOnly && !isLive(doc)) return null;
  return doc as Doc<T> | null;
}

export async function getById(id: string): Promise<Doc | null> {
  if (usingSupabase) {
    const { data } = await sb().from('documents').select('*').eq('id', id).maybeSingle();
    return (data as Doc) || null;
  }
  return (await loadLocal()).find((d) => d.id === id) || null;
}

/** Singleton documents (settings, home) – merged over seed defaults so new fields always exist. */
export async function getSingleton<T = any>(name: 'settings' | 'home'): Promise<T> {
  const seed = seedDocs().find((d) => d.collection === name)!.data;
  const doc = await getDoc(name, 'main').catch(() => null);
  const stored = doc?.data || {};
  // a redesign bumps layoutVersion: older saved homepage content is replaced by the new defaults
  if (seed.layoutVersion && stored.layoutVersion !== seed.layoutVersion) return seed as T;
  return { ...seed, ...stored } as T;
}

export async function saveDoc(input: Partial<Doc> & { collection: string }): Promise<Doc> {
  const slug = (input.slug || input.data?.slug || uid()).toString();
  const row = {
    collection: input.collection,
    slug,
    data: input.data ?? {},
    status: (input.status || 'draft') as Status,
    scheduled_at: input.scheduled_at || null,
    updated_at: now(),
  };
  if (usingSupabase) {
    if (input.id) {
      const { data, error } = await sb().from('documents').update(row).eq('id', input.id).select().single();
      if (error) throw new Error(error.message);
      return data as Doc;
    }
    const { data, error } = await sb().from('documents').insert(row).select().single();
    if (error) throw new Error(error.message.includes('duplicate') ? `Slug "${slug}" is already used.` : error.message);
    return data as Doc;
  }
  const all = await loadLocal();
  if (input.id) {
    const i = all.findIndex((d) => d.id === input.id);
    if (i < 0) throw new Error('Not found');
    all[i] = { ...all[i], ...row };
    await saveLocal();
    return all[i];
  }
  if (all.some((d) => d.collection === row.collection && d.slug === slug)) throw new Error(`Slug "${slug}" is already used.`);
  const doc: Doc = { id: uid(), created_at: now(), ...row };
  all.push(doc);
  await saveLocal();
  return doc;
}

export async function deleteDoc(id: string) {
  if (usingSupabase) {
    const { error } = await sb().from('documents').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }
  const all = await loadLocal();
  mem = all.filter((d) => d.id !== id);
  await saveLocal();
}

export async function uploadFile(file: File): Promise<string> {
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  if (usingSupabase) {
    const { error } = await sb().storage.from('media').upload(name, buf, { contentType: file.type, upsert: false });
    if (error) throw new Error(error.message + ' — create a public storage bucket named "media" in Supabase.');
    return sb().storage.from('media').getPublicUrl(name).data.publicUrl;
  }
  const dir = path.join(process.cwd(), 'public', 'uploads');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), buf);
  return `/uploads/${name}`;
}
