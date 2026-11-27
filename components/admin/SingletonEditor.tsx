'use client';
import { useEffect, useState } from 'react';
import type { Field } from '@/lib/schemas';
import { api, Doc } from './api';
import { FieldGroups } from './Fields';
import { PageHead, toast } from './Shell';

export default function SingletonEditor({ name, title, sub, fields, defaults, viewHref }: { name: 'settings' | 'home'; title: string; sub: string; fields: Field[]; defaults: any; viewHref: string }) {
  const [doc, setDoc] = useState<Doc | null>(null);
  const [data, setData] = useState<any>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api.list(name).then((d) => { const m = d.find((x) => x.slug === 'main') || null; setDoc(m); setData(defaults.layoutVersion && m?.data?.layoutVersion !== defaults.layoutVersion ? { ...defaults } : { ...defaults, ...(m?.data || {}) }); }).catch((e) => toast(e.message, 'error'));
  }, [name, defaults]);
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (dirty) e.preventDefault(); };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);
  async function save() {
    setBusy(true);
    try {
      const saved = await api.save({ id: doc?.id, collection: name, slug: 'main', data, status: 'published' });
      setDoc(saved); setDirty(false); toast('Saved. The website updates within a minute.');
    } catch (e: any) { toast(e.message, 'error'); }
    setBusy(false);
  }
  if (!data) return <p className="p-10 text-muted">Loading…</p>;
  return (
    <>
      <PageHead title={title} sub={sub}>
        <a href={viewHref} target="_blank" className="btn btn-line !min-h-[42px] text-sm">View</a>
        <button onClick={save} disabled={busy} className="btn btn-ink !min-h-[42px] text-sm">{busy ? 'Saving…' : dirty ? 'Save changes' : 'Saved'}</button>
      </PageHead>
      <div className="px-5 lg:px-10 pb-24 max-w-4xl">
        <FieldGroups fields={fields} data={data} set={(k, v) => { setData((d: any) => ({ ...d, [k]: v })); setDirty(true); }} />
      </div>
      {dirty && (
        <div className="fixed bottom-0 inset-x-0 lg:left-[250px] bg-white/90 backdrop-blur border-t border-line px-5 lg:px-10 py-3 flex justify-end gap-3 z-20">
          <span className="text-sm text-muted self-center">Unsaved changes</span>
          <button onClick={save} disabled={busy} className="btn btn-ink !min-h-[40px] text-sm">Save changes</button>
        </div>
      )}
    </>
  );
}
