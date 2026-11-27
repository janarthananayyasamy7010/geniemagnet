'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const MagnetField = dynamic(() => import('./MagnetField'), { ssr: false, loading: () => <Fallback /> });

function Fallback() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/mark.png" alt="" className="w-[42%] max-w-[260px] drop-shadow-[0_30px_40px_rgba(3,159,255,.35)]" />
    </div>
  );
}

export default function HeroVisual({ gold, blue, results = [] }: { gold: string; blue: string; results?: string[] }) {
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
      {webgl === false ? <Fallback /> : webgl ? <MagnetField gold={gold} blue={blue} results={results} /> : null}
    </div>
  );
}
