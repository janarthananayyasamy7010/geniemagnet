'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const MagnetField = dynamic(() => import('./MagnetField'), { ssr: false, loading: () => <Fallback /> });

function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="size-[46%] rounded-full" style={{ background: 'radial-gradient(circle at 35% 30%, white, var(--blue) 45%, color-mix(in oklab, var(--blue) 50%, var(--ink)) 100%)', boxShadow: '0 0 0 1px var(--gold), 0 40px 80px -30px var(--blue)' }} />
    </div>
  );
}

export default function HeroVisual({ gold, blue }: { gold: string; blue: string }) {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      setWebgl(!!(c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
      setWebgl(false);
    }
  }, []);
  return (
    <div className="absolute inset-0" aria-hidden>
      {webgl === false ? <Fallback /> : webgl ? <MagnetField gold={gold} blue={blue} /> : null}
    </div>
  );
}
