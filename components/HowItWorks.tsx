'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

type Svc = { key: string; label: string; title: string; summary: string; href: string; cta: string; steps: { title: string; text: string }[] };

/** Tabs for the three core services; each shows its step-by-step process. Auto-advances until the visitor picks one. */
export default function HowItWorks({ items }: { items: Svc[] }) {
  const [tab, setTab] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    const t = setInterval(() => { if (visible) setTab((x) => (x + 1) % items.length); }, 7000);
    return () => { clearInterval(t); io.disconnect(); };
  }, [auto, items.length]);
  const s = items[tab];
  return (
    <div ref={ref}>
      <div role="tablist" className="flex flex-wrap gap-2 justify-center">
        {items.map((it, i) => (
          <button key={it.key} role="tab" aria-selected={i === tab} onClick={() => { setTab(i); setAuto(false); }}
            className={`relative overflow-hidden rounded-full px-5 py-3 text-sm font-extrabold uppercase tracking-wider transition-colors ${i === tab ? 'bg-night text-white' : 'bg-mist text-ink hover:bg-white border border-line'}`}>
            {it.label}
            {i === tab && auto && <span key={tab} className="absolute left-0 bottom-0 h-[3px] bg-[color:var(--gold)] tab-timer" />}
          </button>
        ))}
      </div>
      <div key={s.key} className="method-card mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] items-start">
        <div>
          <h3 className="h2 !text-[clamp(1.8rem,3.2vw,2.6rem)]">{s.title}</h3>
          <p className="lede mt-5">{s.summary}</p>
          <Link href={s.href} data-magnetic className="btn btn-gold mt-8">{s.cta}</Link>
        </div>
        <ol className="relative grid gap-3">
          <span className="absolute left-[22px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[color:var(--blue)] to-[color:var(--gold)] opacity-40" aria-hidden />
          {s.steps.map((st, i) => (
            <li key={st.title} className="relative flex gap-5 rounded-2xl bg-white border border-line p-5 hiw-step" style={{ animationDelay: `${0.08 * i + 0.1}s` }}>
              <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-night text-white font-extrabold">{i + 1}</span>
              <span>
                <span className="block font-serif text-lg">{st.title}</span>
                <span className="block text-muted mt-1 leading-relaxed">{st.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
