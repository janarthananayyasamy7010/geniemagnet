import './globals.css';
import type { Metadata, Viewport } from 'next';
import { getSettings, SITE_URL } from '@/lib/site';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${s.brandName} — ${s.tagline}`, template: `%s` },
    description: s.description,
    applicationName: s.brandName,
    verification: {
      google: s.gscVerification || undefined,
      other: s.bingVerification ? { 'msvalidate.01': s.bingVerification } : undefined,
    },
    alternates: { types: { 'application/rss+xml': `${SITE_URL}/feed.xml` } },
  };
}

export const viewport: Viewport = { themeColor: '#F7F8FA', width: 'device-width', initialScale: 1 };

const hex = (v: string, d: string) => (/^#[0-9a-f]{3,8}$/i.test(v || '') ? v : d);

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const vars = `:root{--blue:${hex(s.colorBlue, '#039fff')};--red:${hex(s.colorRed, '#c1202a')};--gold:${hex(s.colorGold, '#b08a3e')};--ink:${hex(s.colorInk, '#0b1b2e')};--paper:${hex(s.colorPaper, '#f7f8fa')}}`;
  return (
    <html lang="en">
      <head><style dangerouslySetInnerHTML={{ __html: vars }} /></head>
      <body>{children}</body>
    </html>
  );
}
