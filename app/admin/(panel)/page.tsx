'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, Doc, fmtDate } from '@/components/admin/api';
import { PageHead, toast } from '@/components/admin/Shell';

export default function Overview() {
  const [d, setD] = useState<{ leads: Doc[]; posts: Doc[]; social: Doc[]; status: any } | null>(null);
  useEffect(() => {
    Promise.all([api.list('leads'), api.list('posts'), api.list('social'), api.status()])
      .then(([leads, posts, social, status]) => setD({ leads, posts, social, status }))
      .catch((e) => toast(e.message, 'error'));
  }, []);
  if (!d) return <p className="p-10 text-muted">Loading…</p>;
  const now = Date.now();
  const week = now - 7 * 86400000;
  const upcoming = d.social.filter((s) => s.status !== 'published' && s.scheduled_at && new Date(s.scheduled_at).getTime() >= now - 86400000).sort((a, b) => a.scheduled_at!.localeCompare(b.scheduled_at!));
  const newLeads = d.leads.filter((l) => (l.data.stage || 'New') === 'New');
  const stats: [string, number | string, string][] = [
    ['New leads', newLeads.length, '/admin/leads'],
    ['Leads this week', d.leads.filter((l) => new Date(l.created_at).getTime() > week).length, '/admin/leads'],
    ['Live blog posts', d.posts.filter((p) => p.status === 'published').length, '/admin/blog'],
    ['Posts queued', upcoming.length, '/admin/social'],
  ];
  const setup: [boolean, string, string][] = [
    [d.status.usingSupabase, 'Database connected (Supabase)', 'Without it, edits are lost when the server restarts.'],
    [!!d.status.ai, 'AI writing assistant', 'Add ANTHROPIC_API_KEY.'],
    [!!d.status.meta.instagram, 'Instagram reels feed and auto-publishing', 'Add META_ACCESS_TOKEN and META_IG_USER_ID.'],
    [!!d.status.meta.facebook, 'Facebook auto-publishing', 'Add META_FB_PAGE_ID.'],
  ];
  return (
    <>
      <PageHead title="Good to see you, Janarthanan" sub="Your website, content and leads in one place." />
      <div className="px-5 lg:px-10 pb-16 grid gap-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map(([l, n, h]) => (
            <Link key={l} href={h} className="bg-white rounded-2xl border border-line p-5 hover:border-ink/30">
              <p className="font-serif text-4xl">{n}</p><p className="text-[13px] text-muted mt-1">{l}</p>
            </Link>
          ))}
        </div>
        <div className="grid gap-6 xl:grid-cols-2">
          <section className="bg-white rounded-2xl border border-line p-5 lg:p-6">
            <div className="flex justify-between"><h2 className="font-semibold">Next on social</h2><Link href="/admin/social" className="text-[13px] text-blue font-semibold">Calendar</Link></div>
            <ul className="mt-4 divide-y divide-line">
              {upcoming.slice(0, 6).map((s) => <li key={s.id} className="py-3 flex gap-4 text-[14px]"><span className="text-muted w-28 shrink-0">{fmtDate(s.scheduled_at)}</span><span className="truncate">{s.data.title}</span></li>)}
              {!upcoming.length && <li className="py-3 text-muted text-[14px]">Nothing scheduled. Generate a month of posts in the calendar.</li>}
            </ul>
          </section>
          <section className="bg-white rounded-2xl border border-line p-5 lg:p-6">
            <div className="flex justify-between"><h2 className="font-semibold">Latest leads</h2><Link href="/admin/leads" className="text-[13px] text-blue font-semibold">All leads</Link></div>
            <ul className="mt-4 divide-y divide-line">
              {d.leads.slice(-6).reverse().map((l) => <li key={l.id} className="py-3 flex gap-4 text-[14px]"><span className="text-muted w-28 shrink-0">{fmtDate(l.created_at)}</span><span className="truncate">{l.data.name} — {l.data.company || l.data.source}</span></li>)}
              {!d.leads.length && <li className="py-3 text-muted text-[14px]">No enquiries yet.</li>}
            </ul>
          </section>
        </div>
        <section className="bg-white rounded-2xl border border-line p-5 lg:p-6">
          <h2 className="font-semibold">Setup</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {setup.map(([ok, l, tip]) => (
              <li key={l} className="flex gap-3 text-[14px]"><span className={`mt-1 size-2.5 rounded-full shrink-0 ${ok ? 'bg-emerald-500' : 'bg-amber-400'}`} /><span><b>{l}</b>{!ok && <span className="block text-muted">{tip}</span>}</span></li>
            ))}
          </ul>
        </section>
        <section className="grid gap-3 sm:grid-cols-3">
          {[['/admin/blog/new', 'Write a blog post'], ['/admin/home', 'Edit the homepage'], ['/admin/settings', 'Change fees & payment links']].map(([h, l]) => (
            <Link key={h} href={h} className="rounded-2xl border border-line bg-white p-5 font-semibold hover:border-gold">{l}</Link>
          ))}
        </section>
      </div>
    </>
  );
}
