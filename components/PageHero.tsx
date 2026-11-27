import Link from 'next/link';
import GenieMark from './GenieMark';

export default function PageHero({ title, intro, crumbs, children }: { title: string; intro?: string; crumbs?: { href: string; label: string }[]; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(50% 80% at 90% 0%, color-mix(in oklab, var(--blue) 10%, transparent), transparent 70%)' }} />
      <GenieMark size={380} className="hidden md:block absolute right-[4%] top-1/2 -translate-y-1/2 opacity-[0.07] pointer-events-none" />
      <div className="relative wrap pt-14 pb-16 lg:pt-20 lg:pb-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="text-sm text-muted mb-8 flex flex-wrap gap-2">
            {crumbs.map((c, i) => (
              <span key={c.href} className="flex gap-2">
                <Link href={c.href} className="hover:text-ink">{c.label}</Link>
                {i < crumbs.length - 1 && <span aria-hidden>/</span>}
              </span>
            ))}
          </nav>
        )}
        <h1 className="h1 max-w-[18ch]">{title}</h1>
        {intro && <p className="lede mt-7">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function breadcrumbLd(base: string, items: { href: string; label: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: base + c.href })),
  };
}
