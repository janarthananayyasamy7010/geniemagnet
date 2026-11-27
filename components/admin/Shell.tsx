'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function toast(message: string, kind: 'ok' | 'error' = 'ok') {
  window.dispatchEvent(new CustomEvent('gm-toast', { detail: { message, kind } }));
}

const groups: { label: string; items: [string, string][] }[] = [
  { label: '', items: [['/admin', 'Overview']] },
  { label: 'Website', items: [['/admin/home', 'Homepage'], ['/admin/c/services', 'Services'], ['/admin/c/pages', 'Pages & policies'], ['/admin/c/cases', 'Case studies'], ['/admin/c/logos', 'Client logos'], ['/admin/c/testimonials', 'Testimonials'], ['/admin/c/reels', 'Instagram reels'], ['/admin/c/faqs', 'FAQs']] },
  { label: 'Marketing', items: [['/admin/blog', 'Blog & SEO'], ['/admin/social', 'Social calendar'], ['/admin/leads', 'Leads']] },
  { label: 'Settings', items: [['/admin/settings', 'Brand, contact & payments'], ['/admin/connect', 'Connect Instagram']] },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname() || '';
  const [t, setT] = useState<{ message: string; kind: string } | null>(null);
  useEffect(() => {
    let timer: any;
    const on = (e: any) => { setT(e.detail); clearTimeout(timer); timer = setTimeout(() => setT(null), 3800); };
    window.addEventListener('gm-toast', on);
    return () => window.removeEventListener('gm-toast', on);
  }, []);
  const active = (href: string) => (href === '/admin' ? path === '/admin' : path.startsWith(href));
  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    location.href = '/admin/login';
  }
  return (
    <div className="lg:grid lg:grid-cols-[250px_1fr] min-h-screen">
      <aside className="hidden lg:flex flex-col bg-ink text-white/70 sticky top-0 h-screen p-5 overflow-y-auto">
        <Link href="/admin" className="bg-white rounded-xl px-3 py-2 self-start"><Image src="/logo-sm.png" alt="Geniemagnet" width={120} height={52} className="h-9 w-auto" /></Link>
        <nav className="mt-8 grid gap-6 text-[14px]">
          {groups.map((g) => (
            <div key={g.label || 'top'}>
              {g.label && <p className="text-[12px] text-white/40 mb-2 px-3">{g.label}</p>}
              <ul className="grid gap-0.5">
                {g.items.map(([href, label]) => (
                  <li key={href}><Link href={href} className={`block px-3 py-2 rounded-lg transition-colors ${active(href) ? 'bg-white/10 text-white' : 'hover:text-white hover:bg-white/5'}`}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-auto pt-6 grid gap-1 text-[14px]">
          <a href="/" target="_blank" className="px-3 py-2 rounded-lg hover:text-white hover:bg-white/5">View website</a>
          <button onClick={logout} className="text-left px-3 py-2 rounded-lg hover:text-white hover:bg-white/5">Sign out</button>
        </div>
      </aside>

      {/* mobile nav */}
      <div className="lg:hidden sticky top-0 z-30 bg-ink text-white">
        <div className="flex items-center justify-between px-4 h-14">
          <span className="font-serif text-lg">Dashboard</span>
          <div className="flex gap-4 text-sm text-white/70"><a href="/" target="_blank">Site</a><button onClick={logout}>Sign out</button></div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 text-[13px] whitespace-nowrap">
          {groups.flatMap((g) => g.items).map(([href, label]) => (
            <Link key={href} href={href} className={`px-3 py-1.5 rounded-full ${active(href) ? 'bg-white text-ink' : 'bg-white/10'}`}>{label}</Link>
          ))}
        </nav>
      </div>

      <div className="min-w-0">{children}</div>

      {t && (
        <div role="status" className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full text-sm shadow-lg ${t.kind === 'error' ? 'bg-red text-white' : 'bg-ink text-white'}`}>{t.message}</div>
      )}
    </div>
  );
}

export function PageHead({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 px-5 lg:px-10 pt-8 lg:pt-10 pb-6">
      <div>
        <h1 className="font-serif text-3xl lg:text-4xl">{title}</h1>
        {sub && <p className="text-sm text-muted mt-2 max-w-[60ch]">{sub}</p>}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function StatusPill({ status, at }: { status: string; at?: string | null }) {
  const future = status === 'scheduled' && at && new Date(at) > new Date();
  const label = status === 'scheduled' ? (future ? 'Scheduled' : 'Due') : status === 'published' ? 'Published' : 'Draft';
  const cls = status === 'published' ? 'bg-emerald-50 text-emerald-700' : status === 'scheduled' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600';
  return <span className={`inline-block text-[12px] font-semibold px-2.5 py-1 rounded-full ${cls}`}>{label}</span>;
}
