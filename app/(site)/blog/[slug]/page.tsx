import Link from 'next/link';
import Image from 'next/image';
import { notFound, permanentRedirect } from 'next/navigation';
import { bestRoute } from '@/lib/search';
import CtaBand from '@/components/CtaBand';
import { breadcrumbLd } from '@/components/PageHero';
import { getDoc } from '@/lib/store';
import { getPosts, md, pageMeta, JsonLd, SITE_URL, postDate } from '@/lib/site';

export const revalidate = 60;
type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const d = await getDoc('posts', slug, { publicOnly: true }).catch(() => null);
  if (!d) return { robots: { index: false } };
  return pageMeta({ title: d.data.seoTitle || `${d.data.title} | Geniemagnet`, description: d.data.seoDescription || d.data.excerpt, path: `/blog/${slug}`, image: d.data.cover || undefined, type: 'article' });
}

export default async function Post({ params }: P) {
  const { slug } = await params;
  const d = await getDoc<any>('posts', slug, { publicOnly: true }).catch(() => null);
  if (!d) { const best = await bestRoute(slug); if (best) permanentRedirect(best); notFound(); }
  const p = d.data;
  const date = postDate(d);
  const html = md(p.body);
  const words = p.body.split(/\s+/).length;
  const more = (await getPosts()).filter((x) => x.slug !== slug).slice(0, 2);
  const crumbs = [{ href: '/', label: 'Home' }, { href: '/blog', label: 'Insights' }, { href: `/blog/${slug}`, label: p.title }];
  return (
    <>
      <article>
        <header className="night on-dark relative overflow-hidden">
          <div className="absolute inset-0 night-glow" />
          <div className="relative narrow pt-14 lg:pt-20 pb-14">
          <nav className="text-sm text-white/55 mb-8"><Link href="/blog" className="hover:text-white">Insights</Link></nav>
          <h1 className="display text-[clamp(2.1rem,4.6vw,3.6rem)]">{p.title}</h1>
          <p className="lede mt-6">{p.excerpt}</p>
          <p className="mt-8 text-sm text-white/55">{p.author || 'Geniemagnet'}, <time dateTime={date}>{new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>, {Math.max(1, Math.round(words / 220))} min read</p>
          </div>
        </header>
        {p.cover && <div className="wrap mt-12"><div className="relative aspect-[2/1] rounded-[24px] overflow-hidden"><Image src={p.cover} alt={p.title} fill priority className="object-cover" sizes="100vw" /></div></div>}
        <div className="narrow prose py-14 lg:py-20" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
      {more.length > 0 && (
        <section className="narrow pb-20">
          <p className="font-semibold mb-2">Keep reading</p>
          <ul className="border-t border-line">{more.map((m) => <li key={m.id} className="border-b border-line"><Link href={`/blog/${m.slug}`} className="block py-5 font-serif text-xl hover:text-blue">{m.data.title}</Link></li>)}</ul>
        </section>
      )}
      <CtaBand />
      <JsonLd data={breadcrumbLd(SITE_URL, crumbs)} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: date, dateModified: d.updated_at, author: { '@type': 'Person', name: p.author || 'Janarthanan A.' }, publisher: { '@id': SITE_URL + '/#org' }, image: p.cover || SITE_URL + '/opengraph-image', mainEntityOfPage: `${SITE_URL}/blog/${slug}`, keywords: p.keyword }} />
    </>
  );
}
