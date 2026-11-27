'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * One scroll/pointer engine for the whole public site. Server components opt in with attributes:
 *  data-reveal[="up|scale|left|blur"]  animate in when scrolled into view
 *  data-stagger                         children reveal one after another
 *  data-parallax="0.2"                  drift relative to scroll (negative = opposite)
 *  data-fadeout                         fade + shrink as it scrolls away (hero visual)
 *  data-scroll-x="0.4"                  move sideways with scroll (big marquee rows)
 *  data-spin="0.04"                     rotate with scroll
 *  data-words                           words light up one by one while scrolling
 *  data-magnetic                        pulled toward the cursor (buttons)
 *  data-tilt                            3D tilt + spotlight following the cursor (cards)
 */
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.add('motion-ready');
    root.classList.toggle('reduce', reduce);
    const q = <T extends HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));

    q('[data-stagger]').forEach((p) => Array.from(p.children).forEach((c, i) => {
      const el = c as HTMLElement;
      if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', p.getAttribute('data-stagger') || 'up');
      el.style.setProperty('--i', String(i));
    }));

    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('in');
      io.unobserve(el);
      setTimeout(() => el.classList.add('done'), 1400);
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    q('[data-reveal]').forEach((el) => (reduce ? el.classList.add('in', 'done') : io.observe(el)));
    if (reduce) return () => io.disconnect();

    const par = q('[data-parallax]');
    const fades = q('[data-fadeout]');
    const xs = q('[data-scroll-x]');
    const spins = q('[data-spin]');
    const words = q('[data-words]').map((el) => ({ el, w: Array.from(el.querySelectorAll<HTMLElement>('.w')), lit: -1 }));
    const bar = document.getElementById('scroll-progress');
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight, y = window.scrollY;
      if (bar) bar.style.transform = `scaleX(${Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - vh))})`;
      par.forEach((el) => {
        const r = (el.parentElement || el).getBoundingClientRect();
        const c = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(-c * parseFloat(el.dataset.parallax || '0.15')).toFixed(1)}px, 0)`;
      });
      fades.forEach((el) => {
        const k = Math.min(1, Math.max(0, y / (vh * 0.9)));
        el.style.opacity = String(1 - k * 0.85);
        el.style.transform = `translate3d(0, ${k * 80}px, 0) scale(${1 - k * 0.12})`;
      });
      xs.forEach((el) => {
        const r = (el.parentElement || el).getBoundingClientRect();
        el.style.transform = `translate3d(${((r.top - vh) * parseFloat(el.dataset.scrollX || '0.3')).toFixed(1)}px, 0, 0)`;
      });
      spins.forEach((el) => { el.style.transform = `rotate(${(y * parseFloat(el.dataset.spin || '0.04')).toFixed(2)}deg)`; });
      words.forEach((o) => {
        const r = o.el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.25)));
        const lit = Math.round(p * o.w.length);
        if (lit === o.lit) return;
        o.w.forEach((w, i) => w.classList.toggle('lit', i < lit));
        o.lit = lit;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // cursor effects (mouse / trackpad only)
    let mag: HTMLElement | null = null, tilt: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const t = e.target as HTMLElement;
      const m = t.closest<HTMLElement>('[data-magnetic]');
      if (mag && mag !== m) { mag.style.transform = ''; mag = null; }
      if (m) {
        mag = m;
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.28).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.35).toFixed(1)}px)`;
      }
      const c = t.closest<HTMLElement>('[data-tilt]');
      if (tilt && tilt !== c) { tilt.style.transform = ''; tilt = null; }
      if (c) {
        tilt = c;
        const r = c.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        c.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        c.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        c.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 9).toFixed(2)}deg) translateY(-4px)`;
      }
    };
    const onLeave = () => { if (mag) mag.style.transform = ''; if (tilt) tilt.style.transform = ''; mag = tilt = null; };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [path]);
  return <div id="scroll-progress" aria-hidden className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left scale-x-0" style={{ background: 'linear-gradient(90deg, var(--blue), var(--gold))' }} />;
}
