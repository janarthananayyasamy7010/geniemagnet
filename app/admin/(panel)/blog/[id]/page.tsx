'use client';
import { use, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { analyzeSeo, slugify } from '@/lib/seo';
import { api, Doc, toLocalInput, fromLocalInput } from '@/components/admin/api';
import { MarkdownEditor, ImageInput, inputCls } from '@/components/admin/Fields';
import { toast } from '@/components/admin/Shell';

const empty = { title: '', body: '', keyword: '', seoTitle: '', seoDescription: '', slug: '', excerpt: '', cover: '', tags: [] as string[], author: 'Janarthanan A.', date: new Date().toISOString().slice(0, 10) };

function Counter({ n, min, max }: { n: number; min: number; max: number }) {
  return <span className={`text-[12px] ${n >= min && n <= max ? 'text-emerald-600' : n === 0 ? 'text-muted' : 'text-amber-600'}`}>{n} / {max}</span>;
}

export default function BlogEditor({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const isNew = id === 'new';
  const router = useRouter();
  const [doc, setDoc] = useState<Partial<Doc>>({ collection: 'posts', status: 'draft', data: empty });
  const [busy, setBusy] = useState(false);
  const [ai, setAi] = useState<any>(null);
  const [aiBusy, setAiBusy] = useState('');
  const [brief, setBrief] = useState('');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => { if (!isNew) api.get(id).then((d) => setDoc({ ...d, data: { ...empty, ...d.data } })).catch((e) => toast(e.message, 'error')); }, [id, isNew]);
  const p = { ...empty, ...(doc.data || {}) };
  const set = (k: string, v: any) => setDoc((d) => {
    const nd: any = { ...empty, ...(d.data || {}), [k]: v };
    if (k === 'title' && (isNew || !d.data?.slug) && !d.data?.slugTouched) nd.slug = slugify(v);
    if (k === 'slug') nd.slugTouched = true;
    return { ...d, data: nd };
  });
  const seo = useMemo(() => analyzeSeo({ title: p.title, seoTitle: p.seoTitle, seoDescription: p.seoDescription, slug: p.slug, keyword: p.keyword, content: p.body, excerpt: p.excerpt, cover: p.cover, siteHost: 'geniemagnet.com' }), [p.title, p.seoTitle, p.seoDescription, p.slug, p.keyword, p.body, p.excerpt, p.cover]);
  const color = seo.score >= 75 ? '#059669' : seo.score >= 50 ? '#d97706' : 'var(--red)';

  async function save(status?: Doc['status']) {
    setBusy(true);
    try {
      const slug = slugify(p.slug || p.title);
      if (!slug) throw new Error('Add a title first.');
      const st = status || doc.status!;
      if (st === 'scheduled' && !doc.scheduled_at) throw new Error('Pick a date and time to schedule.');
      const date = st === 'scheduled' && doc.scheduled_at ? doc.scheduled_at.slice(0, 10) : p.date;
      const saved = await api.save({ ...doc, collection: 'posts', slug, status: st, data: { ...p, slug, date } } as any);
      toast(st === 'published' ? 'Published' : st === 'scheduled' ? 'Scheduled' : 'Draft saved');
      if (isNew) router.replace(`/admin/blog/${saved.id}`); else setDoc({ ...saved, data: { ...empty, ...saved.data } });
    } catch (e: any) { toast(e.message, 'error'); }
    setBusy(false);
  }

  async function polish() {
    if (!p.body.trim()) return toast('Write or paste the article first.', 'error');
    setAiBusy('polish');
    try { setAi(await api.ai({ action: 'seo', title: p.title, keyword: p.keyword, seoDescription: p.seoDescription, content: p.body, failing: seo.checks.filter((c) => c.status !== 'good').map((c) => `${c.label}: ${c.tip}`) })); }
    catch (e: any) { toast(e.message, 'error'); }
    setAiBusy('');
  }
  async function draft() {
    if (!brief.trim()) return toast('Describe what the article should cover.', 'error');
    setAiBusy('draft');
    try {
      const r = await api.ai({ action: 'draft', instructions: brief, keyword: p.keyword });
      setDoc((d) => ({ ...d, data: { ...p, title: r.title, keyword: r.keyword, seoTitle: r.seoTitle, seoDescription: r.seoDescription, slug: slugify(r.slug || r.title), excerpt: r.excerpt, body: r.content } }));
      toast('Draft written. Review it, then publish.');
    } catch (e: any) { toast(e.message, 'error'); }
    setAiBusy('');
  }
  function applyAi(all: boolean) {
    setDoc((d) => ({ ...d, data: { ...p, keyword: ai.keyword || p.keyword, seoTitle: ai.seoTitle, seoDescription: ai.seoDescription, excerpt: ai.excerpt || p.excerpt, ...(all ? { body: ai.content } : {}), ...(isNew && ai.slug ? { slug: slugify(ai.slug) } : {}) } }));
    setAi(null);
    toast(all ? 'Applied. Review the article, then save.' : 'SEO fields applied.');
  }
  async function remove() {
    if (!doc.id || !confirm('Delete this post? This cannot be undone.')) return;
    await api.remove(doc.id); toast('Deleted'); router.push('/admin/blog');
  }

  const checks = showAll ? seo.checks : seo.checks.filter((c) => c.status !== 'good');
  const serpTitle = (p.seoTitle || p.title || 'Your SEO title').slice(0, 62);
  const serpDesc = (p.seoDescription || p.excerpt || 'Your meta description shows here. Make it 120–160 characters with the keyword and a clear benefit.').slice(0, 160);

  return (
    <div className="px-5 lg:px-10 py-8 grid gap-6 xl:grid-cols-[1fr_380px] items-start">
      <div className="grid gap-5 min-w-0">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <a href="/admin/blog" className="text-sm text-muted">Blog & SEO</a>
          {!isNew && doc.status === 'published' && <a href={`/blog/${p.slug}`} target="_blank" className="text-sm font-semibold text-blue">View live post</a>}
        </div>
        <textarea value={p.title} onChange={(e) => set('title', e.target.value)} placeholder="Article title" rows={2} className="w-full bg-transparent font-serif text-3xl lg:text-[2.6rem] leading-tight focus:outline-none resize-none" aria-label="Title" />

        {(isNew || !p.body) && (
          <div className="rounded-2xl border border-[color:var(--gold)]/40 bg-white p-5">
            <p className="font-semibold">Write with AI</p>
            <p className="text-sm text-muted mt-1">Describe the article — topic, audience, points to cover. AI writes an SEO-ready first draft in Geniemagnet’s voice.</p>
            <textarea value={brief} onChange={(e) => setBrief(e.target.value)} rows={3} className={inputCls + ' mt-3'} placeholder="e.g. How Erode textile exporters can use WhatsApp automation to answer international buyers faster" />
            <button onClick={draft} disabled={!!aiBusy} className="btn btn-gold !min-h-[40px] text-sm mt-3">{aiBusy === 'draft' ? 'Writing… (about 30 s)' : 'Write draft'}</button>
          </div>
        )}

        <MarkdownEditor value={p.body} onChange={(v) => set('body', v)} rows={26} />

        {ai && (
          <div className="rounded-2xl border-2 border-blue/40 bg-white p-5 lg:p-6 grid gap-4">
            <div className="flex justify-between gap-3 flex-wrap items-center">
              <p className="font-semibold text-lg">AI suggestions</p>
              <div className="flex gap-2 flex-wrap">
                <button onClick={() => applyAi(false)} className="btn btn-line !min-h-[38px] text-sm">Apply SEO fields only</button>
                <button onClick={() => applyAi(true)} className="btn btn-ink !min-h-[38px] text-sm">Apply everything</button>
                <button onClick={() => setAi(null)} className="text-sm text-muted px-2">Dismiss</button>
              </div>
            </div>
            <ul className="grid gap-2 text-[14px] list-disc pl-5">{(ai.suggestions || []).map((s: string) => <li key={s}>{s}</li>)}</ul>
            <div className="grid gap-2 text-[14px] rounded-xl bg-slate-50 p-4">
              <p><span className="font-semibold">Keyword:</span> {ai.keyword}</p>
              <p><span className="font-semibold">SEO title:</span> {ai.seoTitle}</p>
              <p><span className="font-semibold">Meta description:</span> {ai.seoDescription}</p>
            </div>
            <details><summary className="text-sm font-semibold text-blue">Preview the corrected article</summary><pre className="whitespace-pre-wrap text-[13px] mt-3 max-h-96 overflow-auto bg-slate-50 rounded-xl p-4">{ai.content}</pre></details>
          </div>
        )}
      </div>

      <aside className="grid gap-5 xl:sticky xl:top-6 xl:max-h-[calc(100vh-3rem)] xl:overflow-y-auto pb-6">
        <div className="bg-white rounded-2xl border border-line p-5 grid gap-3">
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 text-[13px]">
            {(['draft', 'published', 'scheduled'] as const).map((s) => (
              <button key={s} onClick={() => setDoc({ ...doc, status: s })} className={`py-1.5 rounded-lg capitalize ${doc.status === s ? 'bg-white shadow-sm font-semibold' : ''}`}>{s === 'published' ? 'Publish' : s === 'scheduled' ? 'Schedule' : 'Draft'}</button>
            ))}
          </div>
          {doc.status === 'scheduled' && (
            <label className="grid gap-1 text-[13px] font-semibold">Goes live at
              <input type="datetime-local" value={toLocalInput(doc.scheduled_at)} onChange={(e) => setDoc({ ...doc, scheduled_at: fromLocalInput(e.target.value) })} className={inputCls} />
            </label>
          )}
          <button onClick={() => save()} disabled={busy} className="btn btn-ink w-full">{busy ? 'Saving…' : doc.status === 'published' ? 'Publish' : doc.status === 'scheduled' ? 'Schedule' : 'Save draft'}</button>
        </div>

        <div className="bg-white rounded-2xl border border-line p-5">
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 36 36" className="size-16 -rotate-90" aria-hidden>
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e5e7eb" strokeWidth="3.2" />
              <circle cx="18" cy="18" r="15.9" fill="none" stroke={color} strokeWidth="3.2" strokeDasharray={`${seo.score} 100`} strokeLinecap="round" />
            </svg>
            <div>
              <p className="font-semibold">SEO score <span style={{ color }}>{seo.score}</span></p>
              <p className="text-[13px] text-muted">{seo.wordCount} words · readability {seo.readability.flesch}</p>
            </div>
          </div>
          <button onClick={polish} disabled={!!aiBusy} className="btn btn-gold w-full !min-h-[42px] text-sm mt-4">{aiBusy === 'polish' ? 'Analysing… (about 30 s)' : 'Fix & optimise with AI'}</button>
          <ul className="mt-4 grid gap-3 text-[13px]">
            {checks.map((c) => (
              <li key={c.id} className="flex gap-2.5">
                <span className={`mt-1 size-2.5 rounded-full shrink-0 ${c.status === 'good' ? 'bg-emerald-500' : c.status === 'ok' ? 'bg-amber-400' : 'bg-red'}`} />
                <span><span className="font-semibold">{c.label}</span>{c.status !== 'good' && <span className="block text-muted">{c.tip}</span>}</span>
              </li>
            ))}
          </ul>
          <button onClick={() => setShowAll(!showAll)} className="text-[13px] text-blue font-semibold mt-3">{showAll ? 'Show only problems' : `Show all ${seo.checks.length} checks`}</button>
        </div>

        <div className="bg-white rounded-2xl border border-line p-5 grid gap-4">
          <p className="font-semibold">Search appearance</p>
          <div className="rounded-xl border border-line p-4 font-[arial,sans-serif]">
            <p className="text-[12px] text-[#202124]">geniemagnet.com › blog › {p.slug || 'your-post'}</p>
            <p className="text-[18px] text-[#1a0dab] leading-snug mt-1">{serpTitle}{(p.seoTitle || p.title).length > 62 ? '…' : ''}</p>
            <p className="text-[13px] text-[#4d5156] mt-1 leading-snug">{serpDesc}</p>
          </div>
          <label className="grid gap-1 text-[13px] font-semibold">Focus keyword
            <input value={p.keyword} onChange={(e) => set('keyword', e.target.value)} className={inputCls} placeholder="e.g. AI consulting for coaches" />
          </label>
          <label className="grid gap-1 text-[13px] font-semibold"><span className="flex justify-between">SEO title <Counter n={(p.seoTitle || '').length} min={35} max={60} /></span>
            <input value={p.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} className={inputCls} placeholder={p.title} />
          </label>
          <label className="grid gap-1 text-[13px] font-semibold"><span className="flex justify-between">Meta description <Counter n={(p.seoDescription || '').length} min={120} max={160} /></span>
            <textarea value={p.seoDescription} onChange={(e) => set('seoDescription', e.target.value)} rows={3} className={inputCls} />
          </label>
          <label className="grid gap-1 text-[13px] font-semibold">URL slug
            <input value={p.slug} onChange={(e) => set('slug', slugify(e.target.value))} className={inputCls + ' font-mono text-[13px]'} />
          </label>
        </div>

        <div className="bg-white rounded-2xl border border-line p-5 grid gap-4">
          <p className="font-semibold">Post details</p>
          <label className="grid gap-1 text-[13px] font-semibold">Excerpt (shown on blog list)
            <textarea value={p.excerpt} onChange={(e) => set('excerpt', e.target.value)} rows={3} className={inputCls} />
          </label>
          <div className="grid gap-1 text-[13px] font-semibold">Cover image<ImageInput value={p.cover} onChange={(v) => set('cover', v)} /></div>
          <label className="grid gap-1 text-[13px] font-semibold">Tags (comma separated)
            <input value={(p.tags || []).join(', ')} onChange={(e) => set('tags', e.target.value.split(',').map((t) => t.trim()).filter(Boolean))} className={inputCls} />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="grid gap-1 text-[13px] font-semibold">Author<input value={p.author} onChange={(e) => set('author', e.target.value)} className={inputCls} /></label>
            <label className="grid gap-1 text-[13px] font-semibold">Date<input type="date" value={p.date} onChange={(e) => set('date', e.target.value)} className={inputCls} /></label>
          </div>
        </div>
        {!isNew && <button onClick={remove} className="text-sm text-red text-left">Delete post</button>}
      </aside>
    </div>
  );
}
