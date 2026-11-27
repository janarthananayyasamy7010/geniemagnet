'use client';
import { useRef, useState } from 'react';
import type { IgMedia } from '@/lib/instagram';

function Reel({ m }: { m: IgMedia }) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const play = () => {
    if (!m.src) { window.open(m.permalink, '_blank', 'noopener'); return; }
    setPlaying(true);
    requestAnimationFrame(() => v.current?.play());
  };
  return (
    <figure className="snap-start shrink-0 w-[240px] sm:w-[260px] lg:w-auto">
      <div className="relative aspect-[9/16] rounded-[22px] overflow-hidden bg-ink border border-line">
        {m.src && playing ? (
          <video ref={v} src={m.src} poster={m.thumb} controls playsInline className="absolute inset-0 size-full object-cover" />
        ) : (
          <button onClick={play} className="group absolute inset-0 size-full" aria-label={`Play reel: ${m.caption || 'Instagram reel'}`}>
            {m.thumb && <img src={m.thumb} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />}
            <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-14 rounded-full grid place-items-center bg-white/85 backdrop-blur ring-1 ring-[color:var(--gold)]/50">
              <svg viewBox="0 0 24 24" className="size-5 ml-0.5 text-ink" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            </span>
            {m.caption && <span className="absolute inset-x-0 bottom-0 p-4 text-left text-white text-[13px] leading-snug line-clamp-2">{m.caption}</span>}
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-[13px]"><a href={m.permalink} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-ink">View on Instagram</a></figcaption>
    </figure>
  );
}

export default function ReelGrid({ items }: { items: IgMedia[] }) {
  return (
    <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible">
      {items.slice(0, 8).map((m) => <Reel key={m.id} m={m} />)}
    </div>
  );
}
