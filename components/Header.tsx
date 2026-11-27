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
        <Link href={announcementLink || '/consultation'} className="block bg-ink text-white/90 text-center text-[13px] py-2 px-4 hover:text-white">
          {announcement}
        </Link>
      ) : null}
      <header className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled || open ? 'bg-paper/85 backdrop-blur-xl border-b border-line' : 'border-b border-transparent'}`}>
        <div className="wrap flex items-center justify-between h-[72px]">
          <Link href="/" aria-label="Geniemagnet home" className="shrink-0">
            <Image src="/logo-sm.png" alt="Geniemagnet" width={150} height={64} priority className="h-11 w-auto" />
          </Link>
          <nav className="hidden lg:flex items-center gap-8 text-[15px]" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className={`hover:text-ink transition-colors ${isActive(n.href) ? 'text-ink font-semibold' : 'text-muted'}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/consultation" className="btn btn-ink hidden sm:inline-flex !min-h-[42px] !py-2 !px-5 text-sm">Book the AI audit</Link>
            <button className="lg:hidden size-11 grid place-items-center rounded-full border border-line" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
              <span className="relative block w-5 h-3">
                <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden wrap pb-8 pt-2 grid gap-1" aria-label="Mobile">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="font-serif text-3xl py-2 border-b border-line">{n.label}</Link>
            ))}
            <Link href="/consultation" className="btn btn-gold mt-5">Book the AI audit</Link>
          </nav>
        )}
      </header>
    </>
  );
}
