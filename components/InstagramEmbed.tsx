'use client';
import { useEffect } from 'react';

declare global { interface Window { instgrm?: { Embeds: { process: () => void } } } }

export default function InstagramEmbeds({ urls }: { urls: string[] }) {
  useEffect(() => {
    if (!urls.length) return;
    if (window.instgrm) { window.instgrm.Embeds.process(); return; }
    const s = document.createElement('script');
    s.src = 'https://www.instagram.com/embed.js';
    s.async = true;
    s.onload = () => window.instgrm?.Embeds.process();
    document.body.appendChild(s);
  }, [urls]);
  return (
    <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible">
      {urls.map((u) => {
        const clean = u.split('?')[0];
        return (
          <div key={u} className="snap-start shrink-0 w-[300px] lg:w-auto rounded-2xl overflow-hidden bg-white border border-line">
            <blockquote className="instagram-media" data-instgrm-permalink={clean} data-instgrm-version="14" style={{ margin: 0, minWidth: 0, width: '100%', border: 0 }}>
              <a href={clean} target="_blank" rel="noopener noreferrer" className="block p-6 text-sm text-muted">View on Instagram</a>
            </blockquote>
          </div>
        );
      })}
    </div>
  );
}
