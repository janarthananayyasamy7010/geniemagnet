import Image from 'next/image';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import Rich from '@/components/Rich';
import { getHome, getSettings, md, pageMeta } from '@/lib/site';

export const revalidate = 60;
export const metadata = pageMeta({
  title: 'About Geniemagnet — AI Consulting & Growth Firm from Erode, India',
  description: 'Founded by Janarthanan A. in 2018, Geniemagnet helps coaches, consultants and founder-led brands build owner-independent businesses with AI, automation and creative-led marketing.',
  path: '/about',
});

const values = [
  ['Family', 'We build companies that give founders their time back — for the people who matter most.'],
  ['Freedom', 'Owner-independent systems are the point of every engagement, not a side effect.'],
  ['Service', 'We serve MSMEs as seriously as large brands, because that is where most of India’s economy lives.'],
];

export default async function About() {
  const [s, h] = await Promise.all([getSettings(), getHome()]);
  return (
    <>
      <PageHero kicker="About Geniemagnet" title="We build businesses that *don’t depend* on their founders." intro={`${s.brandName} started in ${s.city} in ${s.foundedYear} as a digital branding and video production studio. Today we are an AI consulting and growth firm serving coaches, consultants, CEOs and established brands in India and abroad.`} />
      <section className="wrap section grid gap-12 lg:grid-cols-[0.8fr_1.2fr] items-start">
        <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-white border border-line">
          {s.founderPhoto ? <Image src={s.founderPhoto} alt={s.founder} fill className="object-cover" sizes="40vw" /> : <div className="absolute inset-0 grid place-items-center" style={{ background: 'radial-gradient(circle at 50% 45%, var(--blue-soft), white 70%)' }}><Image src="/mark.png" alt="" width={240} height={240} /></div>}
        </div>
        <div>
          <h2 className="h2 !text-[clamp(1.9rem,3.4vw,2.8rem)]"><Rich text={h.founderTitle} /></h2>
          <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: md(h.founderBody) }} />
          <h3 className="h3 mt-14">What we stand on</h3>
          <dl className="mt-6 border-t border-line">
            {values.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[10rem_1fr] gap-2 py-5 border-b border-line">
                <dt className="font-serif text-xl text-blue">{k}</dt><dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="bg-mist">
        <div className="wrap section grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h2">The A.T.T.R.A.C.T. Framework</h2>
            <p className="mt-6 text-muted text-lg">Our positioning and authority framework for coaches, consultants and founders — how to become the name your market already trusts before the first sales call.</p>
          </div>
          <div>
            <h2 className="h2">The Magnetic Online Marketing Model</h2>
            <p className="mt-6 text-muted text-lg">MOMM connects content, advertising, automation and follow-up into one system, so attention turns into enquiries and enquiries turn into clients — without the founder chasing each one.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
