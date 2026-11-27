import { defaultHome, defaultSettings } from './defaults';
import { services, faqs } from './services';
import { pages } from './pages';
import { posts } from './posts';
import { socialSeed } from './social';

type SeedDoc = { collection: string; slug: string; data: any; status?: 'draft' | 'published' | 'scheduled'; scheduled_at?: string | null };

export function seedDocs(): SeedDoc[] {
  return [
    { collection: 'settings', slug: 'main', data: defaultSettings },
    { collection: 'home', slug: 'main', data: defaultHome },
    ...services.map((s) => ({ collection: 'services', slug: s.slug, data: s })),
    ...pages.map((p) => ({ collection: 'pages', slug: p.slug, data: p })),
    ...faqs.map((f, i) => ({ collection: 'faqs', slug: `faq-${i + 1}`, data: f })),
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
