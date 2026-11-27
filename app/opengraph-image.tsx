import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Geniemagnet — AI consulting, systems and growth';

export default async function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0B1B2E', color: 'white', fontFamily: 'serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 30, fontFamily: 'sans-serif' }}>
          <div style={{ width: 22, height: 22, borderRadius: 22, background: '#039FFF', boxShadow: '0 0 0 6px rgba(176,138,62,.5)' }} />
          Geniemagnet
        </div>
        <div style={{ fontSize: 74, lineHeight: 1.05, maxWidth: 950 }}>A business that runs without you is the most valuable thing you will ever build.</div>
        <div style={{ display: 'flex', height: 2, width: '100%', background: 'linear-gradient(90deg, transparent, #B08A3E, transparent)' }} />
        <div style={{ fontSize: 26, color: 'rgba(255,255,255,.7)', fontFamily: 'sans-serif' }}>AI consulting, automation, authority marketing and Meta ads</div>
      </div>
    ),
    size
  );
}
