import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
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
  if (!d) return {};
  return pageMeta({ title: d.data.seoTitle || `${d.data.title} | Geniemagnet`, description: d.data.seoDescription || d.data.excerpt, path: `/blog/${slug}`, image: d.data.cover || undefined, type: 'article' });
}

export default async function Post({ params }: P) {
  const { slug } = await params;
  const d = await getDoc<any>('posts', slug, { publicOnly: true }).catch(() => null);
  if (!d) notFound();
  const p = d.data;
  const date = postDate(d);
  const html = md(p.body);
  const words = p.body.split(/\s+/).length;
  const more = (await getPosts()).filter((x) => x.slug !== slug).slice(0, 2);
  const crumbs = [{ href: '/', label: 'Home' }, { href: '/blog', label: 'Insights' }, { href: `/blog/${slug}`, label: p.title }];
  return (
    <>
      <article>
        <header className="narrow pt-14 lg:pt-20 pb-10">
          <nav className="text-sm text-muted mb-8"><Link href="/blog" className="hover:text-ink">Insights</Link></nav>
          <h1 className="display text-[clamp(2.3rem,5vw,3.9rem)]">{p.title}</h1>
          <p className="lede mt-6">{p.excerpt}</p>
          <p className="mt-8 text-sm text-muted">{p.author || 'Geniemagnet'}, <time dateTime={date}>{new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>, {Math.max(1, Math.round(words / 220))} min read</p>
        </header>
        {p.cover && <div className="wrap mb-12"><div className="relative aspect-[2/1] rounded-[24px] overflow-hidden"><Image src={p.cover} alt={p.title} fill priority className="object-cover" sizes="100vw" /></div></div>}
        <div className="narrow prose pb-20" dangerouslySetInnerHTML={{ __html: html }} />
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
