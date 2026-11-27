'use client';
import { useEffect, useMemo, useState } from 'react';
import { api, Doc, toLocalInput, fromLocalInput, fmtDate } from '@/components/admin/api';
import { ImageInput, inputCls } from '@/components/admin/Fields';
import { PageHead, StatusPill, toast } from '@/components/admin/Shell';
import { socialPlatforms, socialFormats } from '@/lib/schemas';

type S = { title: string; pillar: string; format: string; platforms: string[]; caption: string; hashtags: string; mediaUrl: string; notes: string; autoPublish?: boolean; log?: string[] };
const pillars: Record<string, [string, string]> = { ai: ['AI consulting', '#039FFF'], brand: ['Personal brand', '#B08A3E'], ads: ['Meta ads', '#C1202A'], sys: ['Systems', '#0B1B2E'], msme: ['MSME', '#10b981'] };
const blank: S = { title: '', pillar: 'ai', format: 'Reel', platforms: ['Instagram'], caption: '', hashtags: '', mediaUrl: '', notes: '', autoPublish: false, log: [] };
const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export default function Social() {
  const [docs, setDocs] = useState<Doc<S>[] | null>(null);
  const [view, setView] = useState<'month' | 'list'>('list');
  const [month, setMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [edit, setEdit] = useState<Partial<Doc<S>> | null>(null);
  const [modal, setModal] = useState<'' | 'bulk' | 'ai'>('');
  const [status, setStatus] = useState<{ meta: { instagram: boolean; facebook: boolean }; ai: boolean } | null>(null);
  const [filter, setFilter] = useState('upcoming');

  const load = () => api.list<S>('social').then((d) => setDocs(d.sort((a, b) => (a.scheduled_at || '').localeCompare(b.scheduled_at || '')))).catch((e) => toast(e.message, 'error'));
  useEffect(() => { load(); api.status().then(setStatus).catch(() => {}); }, []);
  useEffect(() => { if (window.innerWidth >= 1024) setView('month'); }, []);

  const byDay = useMemo(() => {
    const m: Record<string, Doc<S>[]> = {};
    (docs || []).forEach((d) => { if (!d.scheduled_at) return; const k = dayKey(new Date(d.scheduled_at)); (m[k] ||= []).push(d); });
    return m;
  }, [docs]);

  const listed = (docs || []).filter((d) => filter === 'all' ? true : filter === 'drafts' ? d.status === 'draft' : filter === 'published' ? d.status === 'published' : d.status !== 'published');

  const cells = useMemo(() => {
    const first = new Date(month); const start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
    return Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  }, [month]);

  async function save(d: Partial<Doc<S>>) {
    try {
      const saved = await api.save({ ...d, collection: 'social', slug: d.slug || `post-${Date.now()}`, status: d.status || (d.scheduled_at ? 'scheduled' : 'draft') } as any);
      toast('Saved'); setEdit(saved); load();
    } catch (e: any) { toast(e.message, 'error'); }
  }
  async function publishNow(d: Partial<Doc<S>>) {
    if (!d.id) return toast('Save the post first.', 'error');
    try { const r = await api.publish(d.id); toast(r.ok ? 'Published' : 'Not published — see the log', r.ok ? 'ok' : 'error'); setEdit(r.doc); load(); }
    catch (e: any) { toast(e.message, 'error'); }
  }
  async function markPosted(d: Partial<Doc<S>>) { await save({ ...d, status: 'published', data: { ...(d.data as S), log: [...(d.data?.log || []), `${new Date().toISOString().slice(0, 16).replace('T', ' ')} Marked as posted manually`] } }); }
  async function remove(d: Partial<Doc<S>>) { if (!d.id || !confirm('Delete this post?')) return; await api.remove(d.id); setEdit(null); load(); toast('Deleted'); }
  const copy = (d: S) => { navigator.clipboard.writeText([d.caption, d.hashtags].filter(Boolean).join('\n\n')); toast('Caption copied'); };

  return (
    <>
      <PageHead title="Social calendar" sub="Plan, write and schedule posts for Instagram, Facebook, LinkedIn and YouTube. Instagram and Facebook posts can publish automatically once Meta is connected.">
        <button onClick={() => setModal('ai')} className="btn btn-gold !min-h-[42px] text-sm">Generate with AI</button>
        <button onClick={() => setModal('bulk')} className="btn btn-line !min-h-[42px] text-sm">Bulk add</button>
        <button onClick={() => setEdit({ collection: 'social', status: 'draft', data: { ...blank }, scheduled_at: new Date(Date.now() + 86400000).toISOString() })} className="btn btn-ink !min-h-[42px] text-sm">New post</button>
      </PageHead>

      <div className="px-5 lg:px-10 pb-16">
        {status && !status.meta.instagram && (
          <p className="text-[13px] bg-amber-50 text-amber-800 rounded-xl px-4 py-3 mb-5">Auto-publishing is off until Instagram is connected. <a href="/admin/connect" className="underline font-semibold">Connect Instagram</a>. Until then, use <b>Copy caption</b> and <b>Mark as posted</b>.</p>
        )}
        <div className="flex flex-wrap gap-3 items-center mb-5">
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-white border border-line p-1 text-[13px]">
            {(['month', 'list'] as const).map((v) => <button key={v} onClick={() => setView(v)} className={`px-4 py-1.5 rounded-lg ${view === v ? 'bg-ink text-white' : ''}`}>{v === 'month' ? 'Month' : 'List'}</button>)}
          </div>
          {view === 'month' ? (
            <div className="flex items-center gap-2">
              <button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="size-9 rounded-full border border-line bg-white" aria-label="Previous month">‹</button>
              <p className="font-semibold w-40 text-center">{month.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
              <button onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="size-9 rounded-full border border-line bg-white" aria-label="Next month">›</button>
            </div>
          ) : (
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className={inputCls + ' !w-auto'} aria-label="Filter">
              <option value="upcoming">Not yet posted</option><option value="drafts">Drafts</option><option value="published">Posted</option><option value="all">All</option>
            </select>
          )}
          <div className="flex flex-wrap gap-3 text-[12px] text-muted ml-auto">{Object.entries(pillars).map(([k, [l, c]]) => <span key={k} className="flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: c }} />{l}</span>)}</div>
        </div>

        {!docs ? <p className="text-muted">Loading…</p> : view === 'month' ? (
          <div className="bg-white rounded-2xl border border-line overflow-hidden">
            <div className="grid grid-cols-7 text-[12px] text-muted border-b border-line">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <p key={d} className="px-3 py-2">{d}</p>)}</div>
            <div className="grid grid-cols-7">
              {cells.map((d) => {
                const k = dayKey(d); const items = byDay[k] || []; const inMonth = d.getMonth() === month.getMonth(); const today = k === dayKey(new Date());
                return (
                  <div key={k} className={`min-h-[118px] border-b border-r border-line p-1.5 ${inMonth ? '' : 'bg-slate-50/70'}`}>
                    <button onClick={() => { const at = new Date(d); at.setHours(19, 0, 0, 0); setEdit({ collection: 'social', status: 'scheduled', data: { ...blank }, scheduled_at: at.toISOString() }); }} className={`text-[12px] px-1.5 rounded ${today ? 'bg-blue text-white' : inMonth ? '' : 'text-muted'}`} aria-label={`Add post on ${k}`}>{d.getDate()}</button>
                    <div className="grid gap-1 mt-1">
                      {items.map((it) => (
                        <button key={it.id} onClick={() => setEdit(it)} className={`text-left text-[11.5px] leading-tight rounded-md px-1.5 py-1 border-l-[3px] bg-slate-50 hover:bg-slate-100 ${it.status === 'published' ? 'opacity-50' : ''}`} style={{ borderColor: pillars[it.data.pillar]?.[1] || '#999' }}>
                          <span className="line-clamp-2">{it.data.title || it.data.caption.slice(0, 40)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <ul className="grid gap-3">
            {listed.length === 0 && <li className="bg-white rounded-2xl border border-dashed border-line p-10 text-center text-muted">Nothing here. Create a post or bulk-add a month of content.</li>}
            {listed.map((d) => (
              <li key={d.id} className="bg-white rounded-2xl border border-line p-4 lg:p-5 flex gap-4">
                <span className="w-1 rounded-full shrink-0" style={{ background: pillars[d.data.pillar]?.[1] || '#999' }} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-muted">
                    <span className="font-semibold text-ink">{d.scheduled_at ? fmtDate(d.scheduled_at) : 'No date'}</span>
                    <span>{d.data.format}</span><span>{(d.data.platforms || []).join(', ')}</span><StatusPill status={d.status} at={d.scheduled_at} />
                    {d.data.autoPublish && <span className="text-blue">auto</span>}
                  </div>
                  <button onClick={() => setEdit(d)} className="block text-left font-semibold mt-1.5 hover:text-blue">{d.data.title}</button>
                  <p className="text-[14px] text-muted mt-1 line-clamp-2 whitespace-pre-line">{d.data.caption}</p>
                </div>
                <div className="hidden sm:flex flex-col gap-2 text-[13px] shrink-0">
                  <button onClick={() => copy(d.data)} className="font-semibold text-blue text-right">Copy caption</button>
                  <button onClick={() => setEdit(d)} className="text-right">Edit</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {edit && <Editor doc={edit} onClose={() => setEdit(null)} onSave={save} onPublish={publishNow} onPosted={markPosted} onDelete={remove} onCopy={copy} canAuto={!!status?.meta.instagram || !!status?.meta.facebook} />}
      {modal === 'bulk' && <Bulk onClose={() => setModal('')} onDone={() => { setModal(''); load(); }} />}
      {modal === 'ai' && <AiGen onClose={() => setModal('')} onDone={() => { setModal(''); load(); }} enabled={!!status?.ai} />}
    </>
  );
}

function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => { const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, [onClose]);
  return (
    <div className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-6" onClick={onClose}>
      <div role="dialog" aria-modal aria-label={title} onClick={(e) => e.stopPropagation()} className={`bg-white w-full ${wide ? 'sm:max-w-3xl' : 'sm:max-w-2xl'} max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-5 lg:p-7`}>
        <div className="flex justify-between items-center mb-5"><h2 className="font-serif text-2xl">{title}</h2><button onClick={onClose} className="size-9 rounded-full hover:bg-slate-100 text-xl" aria-label="Close">×</button></div>
        {children}
      </div>
    </div>
  );
}

function Editor({ doc, onClose, onSave, onPublish, onPosted, onDelete, onCopy, canAuto }: { doc: Partial<Doc<S>>; onClose: () => void; onSave: (d: Partial<Doc<S>>) => void; onPublish: (d: Partial<Doc<S>>) => void; onPosted: (d: Partial<Doc<S>>) => void; onDelete: (d: Partial<Doc<S>>) => void; onCopy: (d: S) => void; canAuto: boolean }) {
  const [d, setD] = useState(doc);
  useEffect(() => setD(doc), [doc]);
  const s = { ...blank, ...(d.data || {}) } as S;
  const set = (k: keyof S, v: any) => setD({ ...d, data: { ...s, [k]: v } });
  const len = (s.caption + (s.hashtags ? '\n\n' + s.hashtags : '')).length;
  return (
    <Modal title={d.id ? 'Edit post' : 'New post'} onClose={onClose} wide>
      <div className="grid gap-4">
        <label className="grid gap-1 text-[13px] font-semibold">Hook / title<input value={s.title} onChange={(e) => set('title', e.target.value)} className={inputCls} /></label>
        <div className="grid sm:grid-cols-3 gap-3">
          <label className="grid gap-1 text-[13px] font-semibold">Format<select value={s.format} onChange={(e) => set('format', e.target.value)} className={inputCls}>{socialFormats.map((f) => <option key={f}>{f}</option>)}</select></label>
          <label className="grid gap-1 text-[13px] font-semibold">Content pillar<select value={s.pillar} onChange={(e) => set('pillar', e.target.value)} className={inputCls}>{Object.entries(pillars).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select></label>
          <label className="grid gap-1 text-[13px] font-semibold">Date & time<input type="datetime-local" value={toLocalInput(d.scheduled_at)} onChange={(e) => setD({ ...d, scheduled_at: fromLocalInput(e.target.value) })} className={inputCls} /></label>
        </div>
        <fieldset className="grid gap-2"><legend className="text-[13px] font-semibold mb-1">Platforms</legend>
          <div className="flex flex-wrap gap-2">{socialPlatforms.map((p) => { const on = s.platforms.includes(p); return <button type="button" key={p} onClick={() => set('platforms', on ? s.platforms.filter((x) => x !== p) : [...s.platforms, p])} className={`px-3 py-1.5 rounded-full text-[13px] border ${on ? 'bg-ink text-white border-ink' : 'border-line'}`} aria-pressed={on}>{p}</button>; })}</div>
        </fieldset>
        <label className="grid gap-1 text-[13px] font-semibold"><span className="flex justify-between">Caption <span className={`font-normal ${len > 2200 ? 'text-red' : 'text-muted'}`}>{len} / 2,200</span></span>
          <textarea value={s.caption} onChange={(e) => set('caption', e.target.value)} rows={7} className={inputCls} />
        </label>
        <label className="grid gap-1 text-[13px] font-semibold">Hashtags<input value={s.hashtags} onChange={(e) => set('hashtags', e.target.value)} className={inputCls} /></label>
        <div className="grid gap-1 text-[13px] font-semibold">Image or video (public URL or upload)<ImageInput value={s.mediaUrl} onChange={(v) => set('mediaUrl', v)} accept="image/*,video/*" /></div>
        <label className="grid gap-1 text-[13px] font-semibold">Notes for the team<textarea value={s.notes} onChange={(e) => set('notes', e.target.value)} rows={2} className={inputCls} /></label>
        <label className={`flex items-start gap-3 text-[14px] rounded-xl border border-line p-3 ${canAuto ? '' : 'opacity-60'}`}>
          <input type="checkbox" checked={!!s.autoPublish} disabled={!canAuto} onChange={(e) => { set('autoPublish', e.target.checked); }} className="size-5 mt-0.5 accent-[var(--blue)]" />
          <span><b>Publish automatically</b> to Instagram and Facebook at the scheduled time.{!canAuto && ' Connect Meta first.'} Other platforms stay manual.</span>
        </label>
        {s.log && s.log.length > 0 && <div className="rounded-xl bg-slate-50 p-3 text-[12px] font-mono grid gap-1">{s.log.map((l, i) => <p key={i}>{l}</p>)}</div>}
        <div className="flex flex-wrap gap-2 pt-2">
          <button onClick={() => onSave({ ...d, status: d.status === 'published' ? 'published' : d.scheduled_at ? 'scheduled' : 'draft' })} className="btn btn-ink !min-h-[42px] text-sm">Save</button>
          <button onClick={() => onSave({ ...d, status: 'draft' })} className="btn btn-line !min-h-[42px] text-sm">Save as draft</button>
          <button onClick={() => onCopy(s)} className="btn btn-line !min-h-[42px] text-sm">Copy caption</button>
          {d.id && canAuto && <button onClick={() => onPublish(d)} className="btn btn-gold !min-h-[42px] text-sm">Publish now</button>}
          {d.id && d.status !== 'published' && <button onClick={() => onPosted(d)} className="btn btn-line !min-h-[42px] text-sm">Mark as posted</button>}
          {d.id && <button onClick={() => onDelete(d)} className="text-sm text-red ml-auto">Delete</button>}
        </div>
      </div>
    </Modal>
  );
}

function Bulk({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  const [text, setText] = useState('');
  const [start, setStart] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [time, setTime] = useState('19:00');
  const [busy, setBusy] = useState(false);
  function parse() {
    const t = text.trim();
    if (t.startsWith('[')) return JSON.parse(t) as any[];
    return t.split('\n').filter((l) => l.trim()).map((l) => {
      const parts = l.split('|').map((x) => x.trim());
      if (/^\d{4}-\d{2}-\d{2}/.test(parts[0])) { const [date, platforms, format, title, ...cap] = parts; return { date, platforms, format, title, caption: cap.join(' | ').replace(/\\n/g, '\n') }; }
      const [platforms, format, title, ...cap] = parts; return { platforms, format, title, caption: cap.join(' | ').replace(/\\n/g, '\n') };
    });
  }
  async function go() {
    setBusy(true);
    try {
      const rows = parse();
      let day = new Date(`${start}T${time}`);
      const docs = rows.map((r, i) => {
        const at = r.date ? new Date(r.date.length <= 10 ? `${r.date}T${time}` : r.date.replace(' ', 'T')) : new Date(day.getTime() + i * 86400000);
        return { collection: 'social', slug: `bulk-${Date.now()}-${i}`, status: 'scheduled', scheduled_at: at.toISOString(), data: { ...blank, ...r, platforms: Array.isArray(r.platforms) ? r.platforms : String(r.platforms || 'Instagram').split(',').map((x: string) => x.trim()), title: r.title || String(r.caption || '').slice(0, 60) } };
      });
      if (!docs.length) throw new Error('Nothing to import.');
      await api.saveMany(docs); toast(`${docs.length} posts added`); onDone();
    } catch (e: any) { toast(e.message || 'Could not read that format', 'error'); }
    setBusy(false);
  }
  return (
    <Modal title="Bulk add posts" onClose={onClose} wide>
      <p className="text-[14px] text-muted">One post per line: <code className="text-ink">Platforms | Format | Title | Caption</code>. Add a date at the start (<code className="text-ink">2026-12-05 |</code>) to fix the day, otherwise posts are spread one per day from the start date. Use <code className="text-ink">\n</code> for line breaks. A JSON array also works.</p>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={10} className={inputCls + ' mt-4 font-mono text-[13px]'} placeholder={'Instagram,Facebook | Reel | Why AI audits come first | Most owners buy tools before mapping the work...\\nComment AUDIT for the checklist.\nLinkedIn | Text post | Owner vs operator | An operator runs the steps...'} />
      <div className="grid grid-cols-2 gap-3 mt-4 max-w-md">
        <label className="grid gap-1 text-[13px] font-semibold">Start date<input type="date" value={start} onChange={(e) => setStart(e.target.value)} className={inputCls} /></label>
        <label className="grid gap-1 text-[13px] font-semibold">Post time<input type="time" value={time} onChange={(e) => setTime(e.target.value)} className={inputCls} /></label>
      </div>
      <button onClick={go} disabled={busy} className="btn btn-ink mt-5">{busy ? 'Adding…' : 'Add to calendar'}</button>
    </Modal>
  );
}

function AiGen({ onClose, onDone, enabled }: { onClose: () => void; onDone: () => void; enabled: boolean }) {
  const [brief, setBrief] = useState('');
  const [count, setCount] = useState(14);
  const [start, setStart] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [busy, setBusy] = useState(false);
  async function go() {
    setBusy(true);
    try {
      const posts: any[] = await api.ai({ action: 'social', brief, count });
      const base = new Date(`${start}T19:00`);
      await api.saveMany(posts.map((p, i) => ({ collection: 'social', slug: `ai-${Date.now()}-${i}`, status: 'draft', scheduled_at: new Date(base.getTime() + i * 86400000).toISOString(), data: { ...blank, ...p } })));
      toast(`${posts.length} drafts added — review and approve them`); onDone();
    } catch (e: any) { toast(e.message, 'error'); }
    setBusy(false);
  }
  return (
    <Modal title="Generate posts with AI" onClose={onClose}>
      {!enabled && <p className="text-[13px] bg-amber-50 text-amber-800 rounded-xl px-4 py-3 mb-4">Add ANTHROPIC_API_KEY to your hosting settings to turn this on.</p>}
      <label className="grid gap-1 text-[13px] font-semibold">What should the posts be about?<textarea value={brief} onChange={(e) => setBrief(e.target.value)} rows={4} className={inputCls} placeholder="e.g. Two weeks promoting the AI Audit Session to coaches in the UAE, mixing education, proof and founder stories" /></label>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <label className="grid gap-1 text-[13px] font-semibold">How many<input type="number" min={1} max={30} value={count} onChange={(e) => setCount(Number(e.target.value))} className={inputCls} /></label>
        <label className="grid gap-1 text-[13px] font-semibold">Starting<input type="date" value={start} onChange={(e) => setStart(e.target.value)} className={inputCls} /></label>
      </div>
      <p className="text-[13px] text-muted mt-3">Posts are added as drafts, one per day at 7 pm, so nothing goes out until you approve it.</p>
      <button onClick={go} disabled={busy || !enabled} className="btn btn-gold mt-5">{busy ? 'Writing… (up to a minute)' : `Generate ${count} posts`}</button>
    </Modal>
  );
}
