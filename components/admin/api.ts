'use client';
export type Doc<T = any> = { id: string; collection: string; slug: string; data: T; status: 'draft' | 'published' | 'scheduled'; scheduled_at: string | null; created_at: string; updated_at: string };

async function handle(r: Response) {
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) { location.href = '/admin/login?next=' + encodeURIComponent(location.pathname); throw new Error('Signed out'); }
  if (!r.ok) throw new Error(j.error || `Request failed (${r.status})`);
  return j;
}
export const api = {
  list: <T = any>(collection: string): Promise<Doc<T>[]> => fetch(`/api/admin/docs?collection=${collection}`, { cache: 'no-store' }).then(handle),
  get: <T = any>(id: string): Promise<Doc<T>> => fetch(`/api/admin/docs?id=${id}`, { cache: 'no-store' }).then(handle),
  status: (): Promise<{ usingSupabase: boolean; meta: { instagram: boolean; facebook: boolean }; ai: boolean }> => fetch(`/api/admin/docs?collection=__status`).then(handle),
  save: <T = any>(doc: Partial<Doc<T>> & { collection: string }): Promise<Doc<T>> => fetch('/api/admin/docs', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(doc) }).then(handle),
  saveMany: (docs: any[]): Promise<Doc[]> => fetch('/api/admin/docs', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(docs) }).then(handle),
  remove: (id: string) => fetch(`/api/admin/docs?id=${id}`, { method: 'DELETE' }).then(handle),
  upload: async (file: File): Promise<string> => { const f = new FormData(); f.append('file', file); return (await fetch('/api/admin/upload', { method: 'POST', body: f }).then(handle)).url; },
  ai: (body: any) => fetch('/api/admin/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then(handle),
  publish: (id: string) => fetch('/api/admin/publish', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id }) }).then(handle),
};

export const toLocalInput = (iso?: string | null) => {
  if (!iso) return '';
  const d = new Date(iso);
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 16);
};
export const fromLocalInput = (v: string) => (v ? new Date(v).toISOString() : null);
export const fmtDate = (iso?: string | null) => (iso ? new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');
