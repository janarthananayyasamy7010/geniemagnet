import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { bestRoute } from '@/lib/search';
import PageHero, { breadcrumbLd } from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { getDoc } from '@/lib/store';
import { services as seedServices } from '@/content/services';
import { safeList, md, pageMeta, JsonLd, SITE_URL, getSettings, fillDeep } from '@/lib/site';

export const revalidate = 60;
type P = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const live = (await safeList('services')).map((s) => s.slug);
  return Array.from(new Set([...live, ...seedServices.map((s) => s.slug)])).map((slug) => ({ slug }));
}

/** Database version first; the built-in starter content keeps core service pages (e.g. AI consulting) online if the database copy is missing. */
async function load(slug: string) {
  const d = await getDoc<any>('services', slug, { publicOnly: true }).catch(() => null);
  if (d) return d;
  const seed = seedServices.find((s) => s.slug === slug);
  return seed ? { slug, data: seed, updated_at: '' } : null;
}

export async function generateMetadata({ params }: P) {
  const { slug } = await params;
  const d = await load(slug);
  if (!d) return { robots: { index: false } };
  return pageMeta({ title: d.data.seoTitle || `${d.data.title} | Geniemagnet`, description: d.data.seoDescription || d.data.summary, path: `/services/${slug}` });
}

export default async function Service({ params }: P) {
  const { slug } = await params;
  const d = await load(slug);
  if (!d) { const best = await bestRoute(slug); if (best) permanentRedirect(best); notFound(); }
  const s = fillDeep(d.data, await getSettings());
  const isBranding = slug === 'authority-marketing-personal-branding';
  const others = (await safeList<any>('services')).filter((x) => x.slug !== slug).slice(0, 3);
  const crumbs = [{ href: '/', label: 'Home' }, { href: '/services', label: 'Services' }, { href: `/services/${slug}`, label: s.title }];
  return (
    <>
      <PageHero title={s.title} intro={s.summary} crumbs={crumbs}>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href={isBranding ? '/personal-branding-application' : s.tier === 'Essentials' ? '/contact' : '/consultation'} data-magnetic className="btn btn-gold">{isBranding ? 'Apply for the programme' : s.tier === 'Essentials' ? 'Get a quote' : 'Book the AI Audit Session'}</Link>
          <span className="text-sm text-muted">{s.priceNote}</span>
        </div>
      </PageHero>
      {s.steps?.length > 0 && (
        <section className="night on-dark relative overflow-hidden">
          <div className="absolute inset-0 grid-lines" />
          <div className="relative wrap section">
            <h2 data-reveal className="h2 max-w-[16ch]">How it <em>works</em></h2>
            <ol className="mt-14 relative grid gap-5 md:grid-cols-2 lg:grid-cols-5" data-stagger>
              {s.steps.map((st: any, i: number) => (
                <li key={st.title} className="relative rounded-3xl border border-white/12 bg-white/[.04] p-6 backdrop-blur">
                  <span className="grid size-11 place-items-center rounded-full font-extrabold text-night" style={{ background: 'linear-gradient(135deg, color-mix(in oklab, var(--gold) 70%, white), var(--gold))' }}>{i + 1}</span>
                  <h3 className="h3 mt-5">{st.title}</h3>
                  <p className="mt-2 text-[15px] text-white/65 leading-relaxed">{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <div className="wrap py-16 lg:py-24 grid gap-14 lg:grid-cols-[1.4fr_0.8fr]">
        <article data-reveal className="prose max-w-[68ch]" dangerouslySetInnerHTML={{ __html: md(s.body) }} />
        <aside data-reveal="right" className="lg:sticky lg:top-28 self-start grid gap-6">
          <div className="rounded-2xl bg-white border border-line p-7">
            <p className="font-semibold">What is included</p>
            <ul className="mt-4 grid gap-2.5 text-[15px]">{(s.features || []).map((f: string) => <li key={f} className="flex gap-3"><span className="mt-[9px] size-1.5 rounded-full bg-gold shrink-0" />{f}</li>)}</ul>
          </div>
          {s.outcomes?.length > 0 && (
            <div className="rounded-2xl border border-line p-7">
              <p className="font-semibold">What changes</p>
              <ul className="mt-4 grid gap-2.5 text-[15px] text-muted">{s.outcomes.map((f: string) => <li key={f}>{f}</li>)}</ul>
            </div>
          )}
        </aside>
      </div>
      {others.length > 0 && (
        <section className="wrap pb-20">
          <p className="font-semibold mb-4">Related services</p>
          <ul className="border-t border-line">
            {others.map((o) => (
              <li key={o.id} className="border-b border-line"><Link href={`/services/${o.slug}`} className="flex justify-between gap-6 py-5 hover:text-blue"><span className="font-serif text-xl">{o.data.title}</span><span className="text-muted text-sm hidden sm:block">{o.data.tagline}</span></Link></li>
            ))}
          </ul>
        </section>
      )}
      {isBranding ? <CtaBand title="Ready to become the *name your market trusts?*" text="The programme is by application only. Tell us about yourself — if it is a fit, we will invite you to a call." href="/personal-branding-application" cta="Apply now" /> : <CtaBand />}
      <JsonLd data={breadcrumbLd(SITE_URL, crumbs)} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.summary, serviceType: s.title, provider: { '@id': SITE_URL + '/#org' }, areaServed: 'Worldwide', url: `${SITE_URL}/services/${slug}` }} />
    </>
  );
}
