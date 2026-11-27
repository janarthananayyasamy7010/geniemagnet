import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { safeList, pageMeta } from '@/lib/site';

export const revalidate = 60;
export const metadata = pageMeta({
  title: 'Services — AI Consulting, Automation, Branding & Meta Ads | Geniemagnet',
  description: 'AI consulting, business automation, CRM and WhatsApp automation, LMS for coaches, personal branding, Meta ads with in-house video production, and websites for MSMEs.',
  path: '/services',
});

const tiers = [
  ['Flagship', 'Senior-led engagements for founders who want their company to run on systems.'],
  ['Growth', 'Proven services that bring demand and the systems to handle it.'],
  ['Essentials', 'Accessible tools for small businesses — part of our MSME mission.'],
];

export default async function Services() {
  const services = await safeList<any>('services');
  return (
    <>
      <PageHero kicker="Services" title="Everything you need to scale *without the founder.*" intro="Three tiers, one goal: a company that sells, serves and grows on systems you own." />
      {tiers.map(([tier, blurb]) => {
        const list = services.filter((s) => s.data.tier === tier);
        if (!list.length) return null;
        return (
          <section key={tier} className="wrap py-16 lg:py-20 grid gap-10 lg:grid-cols-[0.7fr_1.3fr] border-b border-line last:border-0">
            <div>
              <h2 className="h3">{tier}</h2>
              <p className="mt-3 text-muted max-w-[28ch]">{blurb}</p>
            </div>
            <div className="grid gap-5" data-stagger>
              {list.map((s) => (
                <Link key={s.id} data-tilt href={`/services/${s.slug}`} className={`group rounded-2xl bg-white border p-7 lg:p-9 transition-colors ${tier === 'Flagship' ? 'border-[color:var(--gold)]/50 hover:border-gold' : 'border-line hover:border-ink/40'}`}>
                  <div className="flex flex-wrap justify-between gap-3">
                    <h3 className="font-serif text-[1.75rem] leading-tight group-hover:text-blue transition-colors">{s.data.title}</h3>
                    <span className="text-sm text-muted">{s.data.priceNote}</span>
                  </div>
                  <p className="mt-3 text-muted max-w-[60ch]">{s.data.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
      <CtaBand />
    </>
  );
}
