import Link from 'next/link';
import Image from 'next/image';
import type { Settings } from '@/content/defaults';

export default function Footer({ s, services }: { s: Settings; services: { slug: string; title: string }[] }) {
  const social = [
    ['Instagram', s.instagram], ['Facebook', s.facebook], ['LinkedIn', s.linkedin], ['YouTube', s.youtube], ['Justdial', s.justdial],
  ].filter(([, u]) => u);
  return (
    <footer className="night text-white/70 mt-0 relative overflow-hidden">
      <div className="wrap py-20 grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-block bg-white rounded-2xl px-4 py-2.5"><Image src="/logo.png" alt="Geniemagnet" width={2455} height={1037} sizes="180px" className="h-12 w-auto" /></div>
          <p className="mt-6 max-w-sm text-[15px]">{s.tagline}. Founded in {s.city} in {s.foundedYear}, working in Tamil and English with clients across Tamil Nadu, India and the Tamil world.</p>
          {s.legalName && s.legalName !== s.brandName && <p className="mt-2 text-[13px] text-white/50">Operated by {s.legalName}</p>}
          <address className="not-italic mt-6 text-[15px] leading-relaxed">
            {s.addressLine}<br />{s.city}, {s.region} {s.postalCode}<br />{s.country}
          </address>
          <div className="mt-4 grid gap-1 text-[15px]">
            {s.email && <a className="hover:text-white" href={`mailto:${s.email}`}>{s.email}</a>}
            {s.phone && <a className="hover:text-white" href={`tel:${s.phone.replace(/\s/g, '')}`}>{s.phone}</a>}
          </div>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Services</p>
          <ul className="grid gap-2 text-[15px]">
            {services.map((x) => <li key={x.slug}><Link className="hover:text-white" href={`/services/${x.slug}`}>{x.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Company</p>
          <ul className="grid gap-2 text-[15px]">
            <li><Link className="hover:text-white" href="/about">About</Link></li>
            <li><Link className="hover:text-white" href="/work">Work</Link></li>
            <li><Link className="hover:text-white" href="/pricing">Pricing</Link></li>
            <li><Link className="hover:text-white" href="/blog">Insights</Link></li>
            <li><Link className="hover:text-white" href="/consultation">AI Audit Session</Link></li>
            <li><Link className="hover:text-white" href="/personal-branding-application">Apply for personal branding</Link></li>
            <li><Link className="hover:text-white" href="/search">Search</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
          </ul>
          {social.length > 0 && (
            <>
              <p className="text-white font-semibold mt-8 mb-4">Follow</p>
              <ul className="grid gap-2 text-[15px]">{social.map(([n, u]) => <li key={n}><a className="hover:text-white" href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
            </>
          )}
        </div>
        <div>
          <p className="text-white font-semibold mb-4">Where we work</p>
          <ul className="grid gap-2 text-[15px]">
            <li><Link className="hover:text-white" href="/personal-branding-tamil-nadu">Personal branding, Tamil Nadu</Link></li>
            <li><Link className="hover:text-white" href="/personal-branding-in-tamil" lang="ta">தமிழில் பர்சனல் பிராண்டிங்</Link></li>
            <li><Link className="hover:text-white" href="/tamil-personal-branding-worldwide">Tamil professionals worldwide</Link></li>
            <li><Link className="hover:text-white" href="/facebook-ads-agency-tamil-nadu">Facebook ads, Tamil Nadu</Link></li>
            <li><Link className="hover:text-white" href="/personal-branding-chennai">Chennai</Link>, <Link className="hover:text-white" href="/personal-branding-coimbatore">Coimbatore</Link>, <Link className="hover:text-white" href="/personal-branding-madurai">Madurai</Link>, <Link className="hover:text-white" href="/digital-marketing-agency-erode">Erode</Link></li>
            <li><Link className="hover:text-white" href="/personal-branding-agency-india">Personal branding, India</Link></li>
            <li><Link className="hover:text-white" href="/ai-consulting-usa">United States</Link></li>
            <li><Link className="hover:text-white" href="/ai-consulting-uk">United Kingdom</Link></li>
            <li><Link className="hover:text-white" href="/ai-consulting-dubai-uae">Dubai & UAE</Link></li>
            <li><Link className="hover:text-white" href="/ai-consulting-australia">Australia</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-6 flex flex-col lg:flex-row gap-4 justify-between text-[13px]">
          <p>© {new Date().getFullYear()} {s.brandName}. All rights reserved.</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legal">
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms</Link>
            <Link href="/cancellation-and-refund-policy" className="hover:text-white">Cancellation & Refund</Link>
            <Link href="/shipping-and-delivery-policy" className="hover:text-white">Delivery</Link>
            <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
