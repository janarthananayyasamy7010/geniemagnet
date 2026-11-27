import 'server-only';
import type { Metadata } from 'next';
import { marked } from 'marked';
import { getSingleton, listDocs } from './store';
import type { Settings, Home } from '@/content/defaults';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://geniemagnet.com').replace(/\/$/, '');

export const getSettings = () => getSingleton<Settings>('settings');
export const getHome = () => getSingleton<Home>('home');

export async function safeList<T = any>(collection: string) {
  try {
    return await listDocs<T>(collection, { publicOnly: true });
  } catch (e) {
    console.error(e);
    return [];
  }
}

export async function getPosts() {
  const docs = await safeList<any>('posts');
  return docs.sort((a, b) => postDate(b).localeCompare(postDate(a)));
}
export const postDate = (d: any) => (d.data?.date || d.scheduled_at || d.created_at || '').slice(0, 10);

/** Replaces {{tokens}} in starter content with live values from Settings. */
export function fill(text: string | undefined, s: Settings): string {
  if (!text) return '';
  const address = [s.addressLine, `${s.city}, ${s.region} ${s.postalCode}`, s.country].filter(Boolean).join(', ');
  const map: Record<string, string> = {
    brand: s.brandName, legalName: s.legalName || s.brandName, founder: s.founder, email: s.email, phone: s.phone || s.email,
    address, hours: s.hours, platform: s.platformName || 'our platform', platformUrl: s.platformUrl || '/services/ai-consulting',
    finance: s.financeName || '', financeUrl: s.financeUrl || '#', feeINR: s.consultFeeINR, feeUSD: s.consultFeeUSD,
  };
  return text.replace(/\{\{(\w+)\}\}/g, (_, k) => map[k] ?? '');
}
export function fillDeep<T>(v: T, s: Settings): T {
  if (typeof v === 'string') return fill(v, s) as any;
  if (Array.isArray(v)) return v.map((x) => fillDeep(x, s)) as any;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fillDeep(x, s)])) as any;
  return v;
}

export function md(src = '') {
  return marked.parse(src, { async: false, gfm: true }) as string;
}

export function pageMeta(opts: { title: string; description?: string; path: string; image?: string; type?: 'website' | 'article' }): Metadata {
  const url = SITE_URL + opts.path;
  const images = opts.image ? [{ url: opts.image }] : undefined;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: { title: opts.title, description: opts.description, url, siteName: 'Geniemagnet', type: opts.type || 'website', images, locale: 'en_IN' },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: opts.image ? [opts.image] : undefined },
  };
}

export function orgJsonLd(s: Settings) {
  const sameAs = [s.instagram, s.facebook, s.linkedin, s.youtube, s.justdial].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': SITE_URL + '/#org',
        name: s.brandName,
        url: SITE_URL,
        logo: SITE_URL + '/logo.png',
        image: SITE_URL + '/logo.png',
        description: s.description,
        foundingDate: s.foundedYear,
        founder: { '@type': 'Person', name: s.founder },
        email: s.email || undefined,
        telephone: s.phone || undefined,
        address: {
          '@type': 'PostalAddress',
          streetAddress: s.addressLine,
          addressLocality: s.city,
          addressRegion: s.region,
          postalCode: s.postalCode,
          addressCountry: 'IN',
        },
        legalName: s.legalName || s.brandName,
        knowsLanguage: ['ta', 'en'],
        areaServed: [
          { '@type': 'State', name: 'Tamil Nadu' },
          ...['Chennai', 'Coimbatore', 'Madurai', 'Erode', 'Tiruchirappalli', 'Salem', 'Tiruppur'].map((c) => ({ '@type': 'City', name: c })),
          ...['India', 'Singapore', 'Malaysia', 'United Arab Emirates', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Sri Lanka'].map((c) => ({ '@type': 'Country', name: c })),
        ],
        knowsAbout: ['AI consulting', 'Business automation', 'CRM', 'WhatsApp automation', 'Learning management systems', 'Personal branding', 'Authority marketing', 'Personal branding in Tamil', 'Facebook advertising in Tamil Nadu', 'Video production'],
        sameAs: sameAs.length ? sameAs : undefined,
      },
      { '@type': 'WebSite', '@id': SITE_URL + '/#website', url: SITE_URL, name: s.brandName, publisher: { '@id': SITE_URL + '/#org' } },
    ],
  };
}

export function JsonLd({ data }: { data: any }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
