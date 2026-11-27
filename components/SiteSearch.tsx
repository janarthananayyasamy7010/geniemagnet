'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

type Hit = { href: string; title: string; text: string; type: string };
const suggestions = ['Personal branding', 'AI consulting', 'Facebook ads Tamil Nadu', 'WhatsApp automation', 'LMS for coaches', 'Pricing'];

/** Search box with live suggestions. Enter always lands on a real page — never a 404. */
export default function SiteSearch({ initial = '', dark = false, placeholder = 'What do you want to grow? Try “personal branding”' }: { initial?: string; dark?: boolean; placeholder?: string }) {
  const [q, setQ] = useState(initial);
  const [hits, setHits] = useState<Hit[]>([]);
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(-1);
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (q.trim().length < 2) { setHits([]); return; }
    const t = setTimeout(() => fetch(`/api/search?q=${encodeURIComponent(q)}`).then((r) => r.json()).then((h) => { setHits(h); setI(-1); }).catch(() => {}), 160);
    return () => clearTimeout(t);
  }, [q]);
  useEffect(() => {
    const off = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', off);
    return () => document.removeEventListener('mousedown', off);
  }, []);
  function go(e?: React.FormEvent) {
    e?.preventDefault();
    const pick = i >= 0 ? hits[i] : hits[0];
    if (pick && (i >= 0 || hits.length === 1 || q.trim().split(/\s+/).length <= 4)) router.push(pick.href);
    else if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
    setOpen(false);
  }
  return (
    <div ref={box} className="relative">
      <form onSubmit={go} role="search" className={`flex items-center gap-2 rounded-full p-1.5 pl-5 border ${dark ? 'bg-white/10 border-white/20 backdrop-blur' : 'bg-white border-line shadow-[0_20px_40px_-28px_rgba(7,11,31,.35)]'}`}>
        <svg viewBox="0 0 24 24" className={`size-5 shrink-0 ${dark ? 'text-white/60' : 'text-muted'}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input
          value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
          onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(hits.length - 1, x + 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(-1, x - 1)); } if (e.key === 'Escape') setOpen(false); }}
          placeholder={placeholder} aria-label="Search Geniemagnet"
          className={`flex-1 min-w-0 bg-transparent outline-none text-[15px] py-2.5 ${dark ? 'text-white placeholder:text-white/45' : 'placeholder:text-muted'}`}
        />
        <button className="btn btn-gold !min-h-[44px] !px-5">Search</button>
      </form>
      {open && (hits.length > 0 || q.length < 2) && (
        <div className="absolute z-30 left-0 right-0 mt-2 rounded-2xl bg-white text-ink border border-line shadow-[0_30px_60px_-30px_rgba(7,11,31,.5)] overflow-hidden">
          {q.length < 2 ? (
            <div className="p-4 flex flex-wrap gap-2">
              {suggestions.map((s) => <button key={s} type="button" onClick={() => setQ(s)} className="px-3 py-1.5 rounded-full bg-mist text-sm font-semibold hover:bg-blue hover:text-white transition-colors">{s}</button>)}
            </div>
          ) : (
            <ul role="listbox">
              {hits.slice(0, 6).map((h, k) => (
                <li key={h.href} role="option" aria-selected={k === i}>
                  <button type="button" onMouseEnter={() => setI(k)} onClick={() => { router.push(h.href); setOpen(false); }} className={`w-full text-left px-5 py-3 flex gap-3 items-baseline ${k === i ? 'bg-mist' : ''}`}>
                    <span className="text-[10px] font-extrabold uppercase tracking-[.14em] text-gold w-16 shrink-0">{h.type}</span>
                    <span className="min-w-0"><span className="block font-semibold truncate">{h.title}</span><span className="block text-sm text-muted truncate">{h.text}</span></span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
