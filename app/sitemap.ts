import type { MetadataRoute } from 'next';
import { SITE_URL, safeList, getPosts } from '@/lib/site';

export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, pages, posts] = await Promise.all([safeList('services'), safeList('pages'), getPosts()]);
  const fixed = ['', '/services', '/consultation', '/free-brand-audit', '/personal-branding-application', '/about', '/work', '/blog', '/contact', '/pricing'].map((p) => ({ url: SITE_URL + p, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.8 }));
  return [
    ...fixed,
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.updated_at, priority: 0.9 })),
    ...pages.map((p) => ({ url: `${SITE_URL}/${p.slug}`, lastModified: p.updated_at, priority: p.data.kind === 'legal' ? 0.3 : 0.8 })),
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated_at, priority: 0.7 })),
  ];
}
