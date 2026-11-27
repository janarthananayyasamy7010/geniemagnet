'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const nav = [
  { href: '/services/ai-consulting', label: 'AI consulting' },
  { href: '/services/authority-marketing-personal-branding', label: 'Personal branding' },
  { href: '/services/meta-ads-creative-production', label: 'Video ads' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
];

export default function Header({ announcement, announcementLink }: { announcement?: string; announcementLink?: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const isActive = (href: string) => path === href || (!!path?.startsWith(href + '/') && !nav.some((o) => o.href !== href && o.href.startsWith(href) && path.startsWith(o.href)));
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <>
      {announcement ? (
        <Link href={announcementLink || '/consultation'} className="block text-center text-[13px] font-semibold py-2 px-4 text-night hover:brightness-105" style={{ background: 'linear-gradient(90deg, color-mix(in oklab, var(--gold) 70%, white), var(--gold), color-mix(in oklab, var(--gold) 70%, white))' }}>
          {announcement}
        </Link>
      ) : null}
      <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur-xl transition-shadow duration-300 ${scrolled || open ? 'shadow-[0_10px_30px_-18px_rgba(7,11,31,.35)]' : ''}`}>
        <div className="wrap flex items-center justify-between h-[72px]">
          <Link href="/" aria-label="Geniemagnet home" className="shrink-0">
            <Image src="/logo.png" alt="Geniemagnet" width={2455} height={1037} priority sizes="160px" className="h-12 lg:h-14 w-auto" />
          </Link>
          <nav className="hidden xl:flex items-center gap-7 text-[15px]" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={`relative py-1 hover:text-blue transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:bg-blue after:transition-all ${isActive(n.href) ? 'after:w-full' : 'after:w-0 hover:after:w-full'} ${isActive(n.href) ? 'text-ink font-bold' : 'text-ink/70'}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/consultation" data-magnetic className="btn btn-gold hidden sm:inline-flex !min-h-[44px] !py-2 !px-5">Book AI audit</Link>
            <button className="xl:hidden size-11 grid place-items-center rounded-full border border-line" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
              <span className="relative block w-5 h-3">
                <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
        {open && (
          <nav className="xl:hidden wrap pb-8 pt-2 grid gap-1" aria-label="Mobile">
            {[...nav, { href: '/work', label: 'Work' }].map((n) => (
              <Link key={n.href} href={n.href} className="font-serif text-3xl py-3 border-b border-line">{n.label}</Link>
            ))}
            <Link href="/consultation" className="btn btn-gold mt-5">Book AI audit</Link>
          </nav>
        )}
      </header>
    </>
  );
}
