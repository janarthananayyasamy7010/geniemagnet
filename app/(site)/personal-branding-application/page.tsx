import PageHero from '@/components/PageHero';
import BrandingApplication from '@/components/BrandingApplication';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Apply: Authority & Personal Branding Programme | Geniemagnet',
  description: 'Apply for Geniemagnet’s 6-month done-for-you personal branding programme for doctors, coaches, consultants, CEOs and founders — in Tamil and English.',
  path: '/personal-branding-application',
});

const expect = [
  ['Six months, fully done for you', 'Positioning, scripts, shoots, editing, publishing and promotion.'],
  ['Around 15 reels every month', 'Recorded in one focused shoot day with our crew.'],
  ['Tamil, English or both', 'Content in the language your audience thinks in.'],
  ['A limited number of clients', 'So every brand gets senior attention. Applications are reviewed personally.'],
];

export default function Apply() {
  return (
    <>
      <PageHero kicker="By application only" title="Apply for the *personal branding* programme" intro="For established doctors, coaches, consultants, CEOs and founders who are ready to show up, commit for six months, and invest in being the most trusted name in their field." />
      <div className="wrap py-16 lg:py-24 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] items-start">
        <aside className="grid gap-6" data-stagger>
          {expect.map(([t, d]) => (
            <div key={t} className="border-l-2 border-[color:var(--gold)] pl-5">
              <p className="font-serif text-xl">{t}</p>
              <p className="mt-1 text-muted">{d}</p>
            </div>
          ))}
        </aside>
        <div data-reveal><BrandingApplication /></div>
      </div>
    </>
  );
}
