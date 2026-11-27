import { defaultHome, defaultSettings } from './defaults';
import { services, faqs } from './services';
import { pages } from './pages';
import { posts, postsV2 } from './posts';
import { socialSeed } from './social';

/** Bump when starter content changes. Docs tagged with a higher `rev` are added/refreshed on live sites. */
export const SEED_VERSION = 2;
type SeedDoc = { collection: string; slug: string; data: any; status?: 'draft' | 'published' | 'scheduled'; scheduled_at?: string | null; rev?: number };

export function seedDocs(): SeedDoc[] {
  return [
    { collection: 'settings', slug: 'main', data: defaultSettings },
    { collection: 'home', slug: 'main', data: defaultHome },
    ...services.map((s) => ({ collection: 'services', slug: s.slug, data: s, rev: 2 })),
    ...pages.map(({ rev, ...p }: any) => ({ collection: 'pages', slug: p.slug, data: p, rev })),
    ...faqs.map((f, i) => ({ collection: 'faqs', slug: `faq-${i + 1}`, data: f, rev: 2 })),
    ...postsV2.map((p) => ({ collection: 'posts', slug: p.slug, data: { ...p, author: 'Janarthanan A.', cover: '' }, status: 'published' as const, scheduled_at: new Date(p.date + 'T04:30:00.000Z').toISOString(), rev: 2 })),
    ...posts.map((p) => ({
      collection: 'posts',
      slug: p.slug,
      data: { ...p, author: 'Janarthanan A.', cover: '' },
      status: 'published' as const,
      scheduled_at: new Date(p.date + 'T04:30:00.000Z').toISOString(),
    })),
    ...socialSeed().map((s) => ({ collection: 'social', ...s })),
  ];
}
