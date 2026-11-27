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
        areaServed: ['IN', 'US', 'GB', 'AE', 'AU', 'SG'],
        knowsAbout: ['AI consulting', 'Business automation', 'CRM', 'WhatsApp automation', 'Learning management systems', 'Personal branding', 'Facebook advertising', 'Video production'],
        sameAs: sameAs.length ? sameAs : undefined,
      },
      { '@type': 'WebSite', '@id': SITE_URL + '/#website', url: SITE_URL, name: s.brandName, publisher: { '@id': SITE_URL + '/#org' } },
    ],
  };
}

export function JsonLd({ data }: { data: any }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
