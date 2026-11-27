'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const nav = [
  { href: '/services/ai-consulting', label: 'AI consulting' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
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
      <header className={`sticky top-0 z-50 text-white transition-colors duration-300 ${scrolled || open ? 'bg-night/90 backdrop-blur-xl border-b border-white/10' : 'bg-night border-b border-transparent'}`}>
        <div className="wrap flex items-center justify-between h-[72px]">
          <Link href="/" aria-label="Geniemagnet home" className="shrink-0">
            <span className="flex items-center gap-2.5"><Image src="/mark.png" alt="" width={44} height={44} priority className="size-10" /><span className="font-serif text-[1.35rem] tracking-tight leading-none">Genie<span className="text-[color:var(--gold)]">magnet</span></span></span>
          </Link>
          <nav className="hidden lg:flex items-center gap-8 text-[15px]" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={`hover:text-white transition-colors ${isActive(n.href) ? 'text-white font-semibold' : 'text-white/65'}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/consultation" className="btn btn-gold hidden sm:inline-flex !min-h-[44px] !py-2 !px-5">Book AI audit</Link>
            <button className="lg:hidden size-11 grid place-items-center rounded-full border border-white/20" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
              <span className="relative block w-5 h-3">
                <span className={`absolute left-0 h-[1.5px] w-5 bg-white transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-[1.5px] w-5 bg-white transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden wrap pb-8 pt-2 grid gap-1" aria-label="Mobile">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="font-serif text-3xl py-3 border-b border-white/10">{n.label}</Link>
            ))}
            <Link href="/consultation" className="btn btn-gold mt-5">Book AI audit</Link>
          </nav>
        )}
      </header>
    </>
  );
}
