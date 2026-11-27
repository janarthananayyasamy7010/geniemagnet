import Link from 'next/link';
import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import Faq, { faqJsonLd } from '@/components/Faq';
import { getSettings, safeList, pageMeta, JsonLd, SITE_URL } from '@/lib/site';

export const revalidate = 60;
export const metadata = pageMeta({
  title: 'The AI Audit Session — Paid AI Strategy Consultation | Geniemagnet',
  description: 'A 90-minute paid working session with a senior AI consultant. We review your business beforehand and leave you with a written action plan. India and international.',
  path: '/consultation',
});

const get = [
  'A pre-session questionnaire so the call starts with your business, not introductions',
  'A review of your sales, operations, marketing and tools by a senior consultant',
  'A live working session on where AI and automation will pay back first',
  'A written action plan with priorities, rough costs and timelines',
  'A clear recommendation — including when we are not the right fit',
];

export default async function Consultation() {
  const [s, faqs] = await Promise.all([getSettings(), safeList<any>('faqs')]);
  const list = faqs.filter((f) => f.data.page !== 'home').map((f) => f.data);
  return (
    <>
      <PageHero kicker={`${s.consultFeeINR} · ${s.consultDuration}`} title={s.consultTitle} intro="A paid working session for founders, CEOs, coaches and consultants who want a clear, honest view of what AI can do for their business." crumbs={[{ href: '/', label: 'Home' }, { href: '/consultation', label: s.consultTitle }]} />
      <div className="wrap py-16 lg:py-24 grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h2 className="h3">What you get</h2>
          <ol className="mt-8 grid gap-6">
            {get.map((g, i) => (
              <li key={g} className="grid grid-cols-[2.5rem_1fr] gap-4 items-baseline">
                <span className="font-serif text-gold text-xl">{i + 1}.</span>
                <span className="text-lg">{g}</span>
              </li>
            ))}
          </ol>

          <h2 className="h3 mt-16">Who it is for</h2>
          <p className="mt-4 text-muted max-w-[60ch]">Owners of established businesses — typically with a proven offer, a team, and growth that is limited by how much the founder can personally handle. If you are just starting out, our <Link href="/services/website-development-msme" className="link">MSME packages</Link> are a better first step.</p>

          <h2 className="h3 mt-16" id="apply">Apply</h2>
          <p className="mt-3 text-muted">Tell us about your business. If it looks like a fit, you will receive the payment link and booking calendar.</p>
          <div className="mt-8"><LeadForm source="consultation" cta="Submit application" /></div>
        </div>

        <aside className="order-first lg:order-none lg:sticky lg:top-28 self-start">
          <div className="relative rounded-[24px] bg-ink text-white p-8 lg:p-10 overflow-hidden">
            <div className="absolute inset-x-0 top-0 goldline" />
            <p className="text-white/60">{s.consultDuration}</p>
            <p className="font-serif text-5xl mt-4 text-[color:var(--gold-soft)]">{s.consultFeeINR}</p>
            {s.consultFeeUSD && <p className="mt-2 text-white/70">{s.consultFeeUSD} for clients outside India</p>}
            {s.consultCredit && <p className="mt-6 text-sm text-white/60">{s.consultCredit}</p>}
            <div className="mt-8 grid gap-3">
              {s.razorpayLink && <a href={s.razorpayLink} className="btn btn-gold" target="_blank" rel="noopener noreferrer">Pay in INR (UPI, cards, netbanking)</a>}
              {s.stripeLink && <a href={s.stripeLink} className="btn btn-ghost-light" target="_blank" rel="noopener noreferrer">Pay in USD (international cards)</a>}
              {s.calendarLink && <a href={s.calendarLink} className="btn btn-ghost-light" target="_blank" rel="noopener noreferrer">Choose a time</a>}
              {!s.razorpayLink && !s.stripeLink && <a href="#apply" className="btn btn-gold">Apply for a slot</a>}
            </div>
            <p className="mt-6 text-xs text-white/50 leading-relaxed">
              Fees are non-refundable. One free reschedule with 24 hours’ notice. See our <Link href="/refund-policy" className="underline">refund</Link> and <Link href="/cancellation-policy" className="underline">cancellation</Link> policies.
            </p>
          </div>
        </aside>
      </div>
      {list.length > 0 && (
        <section className="wrap pb-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="h2">Before you book</h2>
          <Faq items={list} />
          <JsonLd data={faqJsonLd(list)} />
        </section>
      )}
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: s.consultTitle, provider: { '@id': SITE_URL + '/#org' }, offers: { '@type': 'Offer', priceCurrency: 'INR', price: s.consultFeeINR.replace(/[^\d.]/g, '') || undefined, url: SITE_URL + '/consultation' } }} />
    </>
  );
}
