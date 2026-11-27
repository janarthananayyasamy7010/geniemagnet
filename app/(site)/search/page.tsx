import Link from 'next/link';
import PageHero from '@/components/PageHero';
import SiteSearch from '@/components/SiteSearch';
import { search } from '@/lib/search';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Search | Geniemagnet', robots: { index: false, follow: true } };

const popular = [
  ['/services/ai-consulting', 'AI consulting & automation'],
  ['/services/authority-marketing-personal-branding', 'Personal branding'],
  ['/services/meta-ads-creative-production', 'Video ads on Facebook & Instagram'],
  ['/consultation', 'Book the AI Audit Session'],
  ['/contact', 'Contact us'],
];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams;
  const hits = q ? await search(q, 12) : [];
  return (
    <>
      <PageHero kicker="Search" title={q ? `Results for *${q.slice(0, 40)}*` : 'What can we *help you* find?'}>
        <div className="mt-8 max-w-xl"><SiteSearch initial={q} dark /></div>
      </PageHero>
      <section className="wrap section !pt-14">
        {q && !hits.length && <p className="text-lg mb-10">We couldn’t find an exact match for “{q}”. These pages are the most popular:</p>}
        {hits.length > 0 ? (
          <ul className="grid gap-4 max-w-3xl" data-stagger>
            {hits.map((h) => (
              <li key={h.href}>
                <Link href={h.href} data-tilt className="block rounded-2xl bg-white border border-line p-6">
                  <span className="text-[11px] font-extrabold uppercase tracking-[.14em] text-gold">{h.type}</span>
                  <span className="block font-serif text-xl mt-1">{h.title}</span>
                  {h.text && <span className="block text-muted mt-1">{h.text}</span>}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid gap-3 max-w-3xl">
            {popular.map(([href, label]) => <li key={href}><Link href={href} className="link text-lg font-semibold">{label}</Link></li>)}
          </ul>
        )}
      </section>
    </>
  );
}
