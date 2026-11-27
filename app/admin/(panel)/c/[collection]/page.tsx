'use client';
import Link from 'next/link';
import { use, useEffect, useState } from 'react';
import { collectionMap } from '@/lib/schemas';
import { api, Doc, fmtDate } from '@/components/admin/api';
import { PageHead, StatusPill, toast } from '@/components/admin/Shell';

export default function List({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = use(params);
  const def = collectionMap[collection];
  const [docs, setDocs] = useState<Doc[] | null>(null);
  const [q, setQ] = useState('');
  useEffect(() => { api.list(collection).then(setDocs).catch((e) => toast(e.message, 'error')); }, [collection]);
  if (!def) return <p className="p-10">Unknown section.</p>;
  const shown = (docs || []).filter((d) => !q || JSON.stringify(d.data).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title={def.label} sub={def.description}>
        <Link href={`/admin/c/${collection}/new`} className="btn btn-ink !min-h-[42px] text-sm">New {def.singular}</Link>
      </PageHead>
      <div className="px-5 lg:px-10 pb-16">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${def.label.toLowerCase()}`} className="input max-w-sm mb-5" />
        {!docs ? <p className="text-muted">Loading…</p> : shown.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-line p-10 text-center">
            <p className="font-semibold">No {def.label.toLowerCase()} yet</p>
            <Link href={`/admin/c/${collection}/new`} className="btn btn-ink mt-5 text-sm">Add the first {def.singular}</Link>
          </div>
        ) : (
          <ul className="bg-white rounded-2xl border border-line divide-y divide-line overflow-hidden">
            {shown.map((d) => (
              <li key={d.id}>
                <Link href={`/admin/c/${collection}/${d.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold truncate">{d.data[def.titleField] || d.slug}</p>
                    <p className="text-[13px] text-muted truncate">{def.publicPath ? def.publicPath(d.slug) : d.slug} · edited {fmtDate(d.updated_at)}</p>
                  </div>
                  {d.data.kind && <span className="text-[12px] text-muted hidden sm:block">{d.data.kind}</span>}
                  {d.data.tier && <span className="text-[12px] text-muted hidden sm:block">{d.data.tier}</span>}
                  <StatusPill status={d.status} at={d.scheduled_at} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
