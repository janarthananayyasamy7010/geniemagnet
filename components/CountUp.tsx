'use client';
import { useEffect, useRef, useState } from 'react';

/** Counts the numeric part of a value up when it scrolls into view ("150+", "5.0★", "₹2 Cr"). */
export default function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\D*)([\d,]*\.?\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value); // real value first (SEO, no-JS); animates when scrolled into view
  useEffect(() => {
    if (!m) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ''));
    const decimals = (num.split('.')[1] || '').length;
    const isYear = !decimals && target > 1900 && target < 2100;
    if (isYear || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(value); return; }
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setShown(pre + '0' + post);
      const t0 = performance.now(), dur = 1400;
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
        const n = target * eased;
        setShown(pre + (decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString('en-IN')) + post);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref}>{shown}</span>;
}
