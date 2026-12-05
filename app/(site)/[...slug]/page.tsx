import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { getDoc } from '@/lib/store';
import { safeList, md, pageMeta, fill, getSettings } from '@/lib/site';
import { bestRoute } from '@/lib/search';

export const revalidate = 60;
type P = { params: Promise<{ slug: string[] }> };

export async function generateStaticParams() {
  return (await safeList('pages')).map((p) => ({ slug: [p.slug] }));
}

async function load(slug: string[]) {
  if (slug.length !== 1) return null;
  return getDoc<any>('pages', slug[0], { publicOnly: true }).catch(() => null);
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const d = await load(slug);
  if (!d) return { robots: { index: false } };
  return pageMeta({ title: (d.data.seoTitle || `${d.data.title} | Geniemagnet`).replace(/\*/g, ''), description: d.data.seoDescription || d.data.intro, path: `/${slug[0]}` });
}

export default async function GenericPage({ params }: P) {
  const { slug } = await params;
  if (['api', '_next', 'admin'].includes(slug[0])) notFound();
  const d = await load(slug);
  const s = await getSettings();
  if (!d) {
    const path = '/' + slug.join('/');
    const lower = path.toLowerCase().replace(/\/$/, '');
    // 1. URLs you listed as removed
    if ((s.goneUrls || []).some((u) => { const g = u.trim().toLowerCase().replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, ''); return g && (g.endsWith('*') ? lower.startsWith(g.slice(0, -1)) : lower === g); })) notFound();
    // 2. Your own redirects
    for (const line of s.redirects || []) {
      const [from, to] = line.split('->').map((x) => x.trim());
      if (from && to && from.toLowerCase().replace(/^https?:\/\/[^/]+/, '').replace(/\/$/, '') === lower) permanentRedirect(to);
    }
    // 3. Closest real page, if we are confident; otherwise a helpful "removed" page (404)
    const best = await bestRoute(slug.join('/'));
    if (best) permanentRedirect(best);
    notFound();
  }
  const p = d.data;
  const legal = p.kind === 'legal';
  return (
    <div lang={p.lang || undefined}>
      <PageHero kicker={legal ? 'Policy' : undefined} title={p.title} intro={fill(p.intro, s)}>
        {p.ctaText && p.ctaHref ? <Link href={p.ctaHref} data-magnetic className="btn btn-gold mt-10">{p.ctaText}</Link> : null}
      </PageHero>
      <article data-reveal className={`narrow py-16 lg:py-20 prose ${legal ? 'text-[1rem]' : ''}`} dangerouslySetInnerHTML={{ __html: md(fill(p.body, s)) }} />
      {legal && <p className="narrow pb-16 text-sm text-muted">Questions about this policy? <Link href="/contact" className="link">Contact us</Link> or email <a className="link" href={`mailto:${s.email}`}>{s.email}</a>.</p>}
      {!legal && <CtaBand />}
    </div>
  );
}
