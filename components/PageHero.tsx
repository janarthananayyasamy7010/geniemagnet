import Link from 'next/link';
import GenieMark from './GenieMark';
import SplitTitle from './SplitTitle';

export default function PageHero({ title, intro, crumbs, children, kicker }: { title: string; intro?: string; crumbs?: { href: string; label: string }[]; children?: React.ReactNode; kicker?: string }) {
  return (
    <section className="night on-dark relative overflow-hidden">
      <div className="absolute inset-0 night-glow" />
      <div className="absolute inset-0 grid-lines" />
      <div data-parallax="-0.25" className="hidden md:block absolute right-[3%] -bottom-10 pointer-events-none"><GenieMark size={420} className="opacity-[0.18] floaty" /></div>
      <div className="relative wrap pt-12 pb-16 lg:pt-16 lg:pb-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="text-sm text-white/55 mb-8 flex flex-wrap gap-2">
            {crumbs.map((c, i) => (
              <span key={c.href} className="flex gap-2">
                <Link href={c.href} className="hover:text-white">{c.label}</Link>
                {i < crumbs.length - 1 && <span aria-hidden>/</span>}
              </span>
            ))}
          </nav>
        )}
        {kicker && <p className="kicker mb-5">{kicker}</p>}
        <h1 className="h1 max-w-[18ch]"><SplitTitle text={title} /></h1>
        {intro && <p className="lede mt-7 rise" style={{ animationDelay: '.35s' }}>{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function breadcrumbLd(base: string, items: { href: string; label: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label.replace(/\*/g, ''), item: base + c.href })),
  };
}
