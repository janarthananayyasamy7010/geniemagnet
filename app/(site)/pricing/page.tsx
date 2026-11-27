import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { getSettings, safeList, pageMeta } from '@/lib/site';

export const revalidate = 60;
export const metadata = pageMeta({ title: 'Pricing & Engagement Models | Geniemagnet', description: 'How Geniemagnet prices AI consulting, automation, branding, Meta ads, LMS and website services for clients in India and worldwide.', path: '/pricing' });

export default async function Pricing() {
  const [s, services] = await Promise.all([getSettings(), safeList<any>('services')]);
  return (
    <>
      <PageHero kicker="Pricing" title="How we price *our work.*" intro="Every engagement is scoped to your business. Here is how each service is structured. Taxes such as GST apply where required; advertising spend is paid separately to the platforms." />
      <section className="wrap section">
        <div className="rounded-[24px] bg-ink text-white p-8 lg:p-10 grid gap-6 lg:grid-cols-[1.5fr_1fr] items-center relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 goldline" />
          <div>
            <p className="font-serif text-3xl">{s.consultTitle}</p>
            <p className="mt-3 text-white/70">{s.consultDuration}. The starting point for every AI consulting engagement. {s.consultCredit}</p>
          </div>
          <div className="lg:text-right">
            <p className="font-serif text-4xl text-[color:var(--gold-soft)]">{s.consultFeeINR}</p>
            {s.consultFeeUSD && <p className="text-white/60 mt-1">{s.consultFeeUSD} international</p>}
            <Link href="/consultation" className="btn btn-gold mt-5">Apply</Link>
          </div>
        </div>
        <table className="w-full mt-14 text-left border-t border-line">
          <caption className="sr-only">Service pricing</caption>
          <thead><tr className="text-sm text-muted"><th className="py-4 font-semibold">Service</th><th className="py-4 font-semibold hidden md:table-cell">Model</th><th className="py-4 font-semibold text-right">Pricing</th></tr></thead>
          <tbody>
            {services.map((x) => (
              <tr key={x.id} className="border-t border-line">
                <td className="py-6 pr-4"><Link href={`/services/${x.slug}`} className="font-serif text-xl hover:text-blue">{x.data.title}</Link><p className="text-sm text-muted md:hidden mt-1">{x.data.tier}</p></td>
                <td className="py-6 pr-4 text-muted hidden md:table-cell">{x.data.tier}</td>
                <td className="py-6 text-right text-[15px]">{x.data.priceNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-8 text-sm text-muted">All fees are payable in advance and are non-refundable. See our <Link className="link" href="/refund-policy">refund</Link>, <Link className="link" href="/cancellation-policy">cancellation</Link> and <Link className="link" href="/shipping-and-delivery-policy">delivery</Link> policies.</p>
      </section>
      <CtaBand />
    </>
  );
}
