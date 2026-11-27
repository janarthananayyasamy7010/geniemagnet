'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

/** Pinned "5A method" story: the section sticks while each stage takes its turn as you scroll. */
export default function MethodScroll({ title, intro, steps }: { title: React.ReactNode; intro?: string; steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      setP(prog);
      setActive(Math.min(steps.length - 1, Math.floor(prog * steps.length * 0.999)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [steps.length]);

  const st = steps[active];
  return (
    <section ref={ref} className="night on-dark relative" style={{ height: `${steps.length * 65 + 100}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden flex items-center">
        <div className="absolute inset-0 grid-lines" />
        <div className="absolute inset-0 night-glow" style={{ transform: `translateX(${(p - 0.5) * 30}%)`, transition: 'transform .2s linear' }} />
        <div className="relative wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-center pt-16">
          <div>
            <h2 className="h2 max-w-[13ch]">{title}</h2>
            {intro && <p className="lede mt-5 hidden sm:block">{intro}</p>}
            <ol className="mt-8 lg:mt-10 grid gap-1">
              {steps.map((s, i) => (
                <li key={s.title} className="flex items-center gap-4">
                  <span className={`h-[2px] rounded-full transition-all duration-500 ${i === active ? 'w-12 bg-[color:var(--gold)]' : i < active ? 'w-6 bg-white/50' : 'w-6 bg-white/15'}`} />
                  <span className={`font-serif text-lg lg:text-xl transition-colors duration-500 ${i === active ? 'text-white' : i < active ? 'text-white/55' : 'text-white/30'}`}>{s.title}</span>
                </li>
              ))}
            </ol>
            <Link href="/consultation" className="btn btn-gold mt-10 hidden lg:inline-flex" data-magnetic>Start with the audit</Link>
          </div>

          <div className="relative min-h-[300px] lg:min-h-[420px]">
            <div key={active} className="method-card relative rounded-[32px] border border-white/12 bg-white/[.05] backdrop-blur-md p-8 lg:p-12 overflow-hidden">
              <span className="absolute -right-4 -top-10 display text-[11rem] lg:text-[15rem] leading-none text-transparent select-none" style={{ WebkitTextStroke: '2px color-mix(in oklab, var(--gold) 55%, transparent)' }} aria-hidden>{String(active + 1).padStart(2, '0')}</span>
              <p className="kicker !text-[color:var(--gold)]">Stage {active + 1} of {steps.length}</p>
              <h3 className="display text-[clamp(2.4rem,5vw,4rem)] mt-5">{st.title}</h3>
              <p className="mt-5 text-lg lg:text-xl text-white/75 leading-relaxed max-w-[30ch] relative">{st.text}</p>
            </div>
            <div className="mt-6 h-[3px] rounded-full bg-white/10 overflow-hidden">
              <div className="h-full origin-left" style={{ transform: `scaleX(${p})`, background: 'linear-gradient(90deg, var(--blue), var(--gold))' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
