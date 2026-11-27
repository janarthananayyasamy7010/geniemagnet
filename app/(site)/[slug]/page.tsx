import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { getDoc } from '@/lib/store';
import { safeList, md, pageMeta } from '@/lib/site';

export const revalidate = 60;
type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await safeList('pages')).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const d = await getDoc('pages', slug, { publicOnly: true }).catch(() => null);
  if (!d) return {};
  return pageMeta({ title: d.data.seoTitle || `${d.data.title} | Geniemagnet`, description: d.data.seoDescription || d.data.intro, path: `/${slug}` });
}

export default async function GenericPage({ params }: P) {
  const { slug } = await params;
  const d = await getDoc<any>('pages', slug, { publicOnly: true }).catch(() => null);
  if (!d) notFound();
  const p = d.data;
  const legal = p.kind === 'legal';
  return (
    <>
      <PageHero title={p.title} intro={p.intro}>
        {p.ctaText && p.ctaHref ? <Link href={p.ctaHref} className="btn btn-gold mt-10">{p.ctaText}</Link> : null}
      </PageHero>
      <article className={`narrow py-16 lg:py-20 prose ${legal ? 'text-[1rem]' : ''}`} dangerouslySetInnerHTML={{ __html: md(p.body) }} />
      {!legal && <CtaBand />}
    </>
  );
}
