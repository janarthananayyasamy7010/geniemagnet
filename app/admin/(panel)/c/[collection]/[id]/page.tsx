'use client';
import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collectionMap } from '@/lib/schemas';
import { slugify, analyzeSeo } from '@/lib/seo';
import { api, Doc } from '@/components/admin/api';
import { FieldGroups } from '@/components/admin/Fields';
import { PageHead, toast } from '@/components/admin/Shell';

export default function Edit({ params }: { params: Promise<{ collection: string; id: string }> }) {
  const { collection, id } = use(params);
  const def = collectionMap[collection];
  const router = useRouter();
  const isNew = id === 'new';
  const [doc, setDoc] = useState<Partial<Doc>>({ collection, status: 'published', data: {} });
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (!isNew) api.get(id).then(setDoc).catch((e) => toast(e.message, 'error')); }, [id, isNew]);
  if (!def) return <p className="p-10">Unknown section.</p>;
  const data = doc.data || {};
  const hasSlug = def.fields.some((f) => f.name === 'slug');
  const set = (k: string, v: any) => setDoc((d) => {
    const nd = { ...(d.data || {}), [k]: v };
    if (k === def.titleField && hasSlug && isNew && !d.data?.slugTouched) nd.slug = slugify(String(v));
    if (k === 'slug') nd.slugTouched = true;
    return { ...d, data: nd };
  });
  async function save(status?: Doc['status']) {
    setBusy(true);
    try {
      const slug = hasSlug ? slugify(data.slug || data[def.titleField] || '') : doc.slug || `${collection}-${Date.now()}`;
      if (hasSlug && !slug) throw new Error('Add a title first.');
      const saved = await api.save({ ...doc, collection, slug, data: { ...data, slug: hasSlug ? slug : data.slug }, status: status || doc.status } as any);
      toast('Saved');
      if (isNew) router.replace(`/admin/c/${collection}/${saved.id}`); else setDoc(saved);
    } catch (e: any) { toast(e.message, 'error'); }
    setBusy(false);
  }
  async function remove() {
    if (!doc.id || !confirm(`Delete this ${def.singular}? This cannot be undone.`)) return;
    await api.remove(doc.id); toast('Deleted'); router.push(`/admin/c/${collection}`);
  }
  const seo = data.keyword !== undefined && data.body ? analyzeSeo({ title: data.title || '', seoTitle: data.seoTitle, seoDescription: data.seoDescription, slug: data.slug || '', keyword: data.keyword || '', content: data.body || '', excerpt: data.intro || data.summary }) : null;
  return (
    <>
      <PageHead title={isNew ? `New ${def.singular}` : data[def.titleField] || def.singular}>
        {!isNew && def.publicPath && <a href={def.publicPath(doc.slug!)} target="_blank" className="btn btn-line !min-h-[42px] text-sm">View</a>}
        <select value={doc.status} onChange={(e) => setDoc({ ...doc, status: e.target.value as any })} className="input !min-h-[42px] !w-auto text-sm" aria-label="Status">
          <option value="published">Published</option><option value="draft">Draft</option>
        </select>
        <button onClick={() => save()} disabled={busy} className="btn btn-ink !min-h-[42px] text-sm">{busy ? 'Saving…' : 'Save'}</button>
      </PageHead>
      <div className="px-5 lg:px-10 pb-24 grid gap-6 xl:grid-cols-[1fr_320px] items-start">
        <FieldGroups fields={def.fields} data={data} set={set} />
        <aside className="grid gap-4 xl:sticky xl:top-6">
          {seo && (
            <div className="bg-white rounded-2xl border border-line p-5">
              <p className="font-semibold">SEO score <span className={seo.score >= 75 ? 'text-emerald-600' : seo.score >= 50 ? 'text-amber-600' : 'text-red'}>{seo.score}/100</span></p>
              <ul className="mt-3 grid gap-2 text-[13px]">{seo.checks.filter((c) => c.status !== 'good').slice(0, 6).map((c) => <li key={c.id}><span className="font-semibold">{c.label}.</span> <span className="text-muted">{c.tip}</span></li>)}</ul>
            </div>
          )}
          {!isNew && <button onClick={remove} className="text-sm text-red text-left">Delete {def.singular}</button>}
        </aside>
      </div>
    </>
  );
}
