import Link from 'next/link';
import PageHero from '@/components/PageHero';
import FreeAuditForm from '@/components/FreeAuditForm';
import { getSettings, pageMeta, JsonLd, SITE_URL } from '@/lib/site';

export const revalidate = 60;
export const metadata = pageMeta({
  title: 'Free Brand Audit for Coaches | Geniemagnet',
  description:
    'Posting but not getting enquiries? Get a free brand audit of your Instagram profile, content and enquiry path — with the first fixes we recommend. For coaches in India and worldwide.',
  path: '/free-brand-audit',
});

const checks = [
  {
    title: 'Profile positioning',
    text: 'Can a new visitor tell in five seconds who you help, what result you deliver, and why they should trust you?',
  },
  {
    title: 'Content that converts',
    text: 'Are your reels and posts building authority and enquiries — or only views from people who will never buy?',
  },
  {
    title: 'Offer and call to action',
    text: 'Is your offer clear, priced or positioned correctly, and does every post tell the right person what to do next?',
  },
  {
    title: 'Enquiry follow-up',
    text: 'What happens after someone DMs or taps your bio link — and where are warm enquiries going cold?',
  },
];

const faqs = [
  {
    q: 'Is the brand audit really free?',
    a: 'Yes. This audit is free and there is no obligation to buy anything. We review your profile and enquiry path and send you the key findings and first fixes on WhatsApp.',
  },
  {
    q: 'How is this different from the paid AI Audit Session?',
    a: 'The free brand audit looks at your Instagram positioning, content and enquiry path. The paid AI Audit Session is a 90-minute working session on your whole business — sales, operations, automation and growth — with a written action plan.',
  },
  {
    q: 'Who is this for?',
    a: 'Coaches and trainers who already have an offer and are posting (or ready to post) but are not getting enough qualified enquiries from Instagram.',
  },
  {
    q: 'When will I hear back?',
    a: 'Within two working days on WhatsApp. If we are not the right fit to help further, we will say so honestly — the audit findings are still yours to use.',
  },
];

export default async function FreeBrandAudit() {
  const s = await getSettings();
  const wa = s.whatsapp?.replace(/\D/g, '');
  const waLink = wa
    ? `https://wa.me/${wa}?text=${encodeURIComponent('Hi Geniemagnet, I saw the free brand audit for coaches on Instagram. I would like mine.')}`
    : '';

  return (
    <>
      <PageHero
        kicker="Free for coaches · No payment"
        title="Free Brand Audit for *Coaches*"
        intro="Posting regularly but enquiries are not coming? We will review your Instagram profile, content and enquiry path — and tell you exactly what to fix first."
        crumbs={[{ href: '/', label: 'Home' }, { href: '/free-brand-audit', label: 'Free Brand Audit' }]}
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#apply" className="btn btn-gold">Get my free audit</a>
          {waLink && (
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">
              Ask on WhatsApp
            </a>
          )}
        </div>
      </PageHero>

      <div className="wrap py-16 lg:py-24 grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h2 className="h3">What we check</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {checks.map((c, i) => (
              <div key={c.title}>
                <p className="font-serif text-gold text-xl">{i + 1}.</p>
                <h3 className="font-semibold text-lg mt-2">{c.title}</h3>
                <p className="mt-2 text-muted leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>

          <h2 className="h3 mt-16">What you receive</h2>
          <ul className="mt-6 grid gap-3 text-lg">
            <li>— A review of your Instagram profile and recent content</li>
            <li>— The three highest-impact fixes to make first</li>
            <li>— An honest view of whether branding, content, ads or follow-up is your real bottleneck</li>
            <li>— A clear next step, only if we are the right fit to help</li>
          </ul>

          <h2 className="h3 mt-16" id="apply">Request your free audit</h2>
          <p className="mt-3 text-muted">
            Two minutes to complete. We reply on WhatsApp within two working days.
          </p>
          <div className="mt-8">
            <FreeAuditForm />
          </div>
        </div>

        <aside className="order-first lg:order-none lg:sticky lg:top-28 self-start grid gap-6">
          <div className="relative rounded-[24px] bg-ink text-white p-8 lg:p-10 overflow-hidden">
            <div className="absolute inset-x-0 top-0 goldline" />
            <p className="text-white/60">Free brand audit</p>
            <p className="font-serif text-5xl mt-4 text-[color:var(--gold-soft)]">₹0</p>
            <p className="mt-4 text-white/70 leading-relaxed">
              For coaches who want more qualified enquiries from Instagram — not just more views.
            </p>
            <a href="#apply" className="btn btn-gold mt-8">Get my free audit</a>
            <p className="mt-6 text-xs text-white/50 leading-relaxed">
              No payment, no obligation. Prefer a deep dive into your whole business? See the{' '}
              <Link href="/consultation" className="underline">paid AI Audit Session</Link>.
            </p>
          </div>
          <div className="rounded-[24px] border border-line bg-white p-8">
            <p className="font-semibold">Built for coaches</p>
            <p className="mt-2 text-muted leading-relaxed">
              Branding, content, ads and CRM follow-up — in Tamil, English or the mix your audience actually
              speaks. From Tamil Nadu to Tamil communities worldwide.
            </p>
          </div>
        </aside>
      </div>

      <section className="wrap pb-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="h2">Before you apply</h2>
        <div className="grid gap-8">
          {faqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-lg">{f.q}</h3>
              <p className="mt-2 text-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Free Brand Audit for Coaches',
          provider: { '@id': SITE_URL + '/#org' },
          offers: { '@type': 'Offer', priceCurrency: 'INR', price: '0', url: SITE_URL + '/free-brand-audit' },
        }}
      />
    </>
  );
}
