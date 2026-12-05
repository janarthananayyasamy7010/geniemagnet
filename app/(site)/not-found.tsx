import Link from 'next/link';
import SiteSearch from '@/components/SiteSearch';
import GenieMark from '@/components/GenieMark';

export const metadata = { title: 'Page not found | Geniemagnet', robots: { index: false, follow: true } };

const popular = [
  ['/services/ai-consulting', 'AI consulting & automation'],
  ['/services/authority-marketing-personal-branding', 'Authority marketing & personal branding'],
  ['/services/meta-ads-creative-production', 'Video ads on Facebook & Instagram'],
  ['/consultation', 'Book the AI Audit Session'],
  ['/blog', 'Insights'],
  ['/contact', 'Contact us'],
];

/** Shown for removed or unknown pages. Visitors still get a way forward; search engines get a 404 and drop the URL. */
export default function NotFound() {
  return (
    <section className="night on-dark relative overflow-hidden">
      <div className="absolute inset-0 night-glow" />
      <div className="relative wrap py-20 lg:py-28 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
        <div>
          <p className="kicker">Page not found</p>
          <h1 className="h1 mt-5 max-w-[16ch]">This page has <em>moved or been removed.</em></h1>
          <p className="lede mt-6">Parts of our old website were retired. Search for what you need, or pick one of our main services.</p>
          <div className="mt-8 max-w-xl"><SiteSearch dark /></div>
          <ul className="mt-10 grid sm:grid-cols-2 gap-3">
            {popular.map(([href, label]) => (
              <li key={href}><Link href={href} className="block rounded-2xl border border-white/15 bg-white/[.04] px-5 py-4 font-semibold hover:border-[color:var(--gold)]">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="hidden lg:grid place-items-center"><GenieMark size={300} className="floaty drop-shadow-[0_30px_60px_rgba(3,159,255,.45)]" /></div>
      </div>
    </section>
  );
}
