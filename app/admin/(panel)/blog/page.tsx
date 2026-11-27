'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, Doc, fmtDate } from '@/components/admin/api';
import { PageHead, StatusPill, toast } from '@/components/admin/Shell';
import { analyzeSeo } from '@/lib/seo';

export default function BlogList() {
  const [docs, setDocs] = useState<Doc[] | null>(null);
  useEffect(() => { api.list('posts').then((d) => setDocs(d.sort((a, b) => (b.data.date || '').localeCompare(a.data.date || '')))).catch((e) => toast(e.message, 'error')); }, []);
  return (
    <>
      <PageHead title="Blog & SEO" sub="Write or paste an article, and the editor scores it against Google’s ranking basics as you type. The AI assistant can draft, correct and optimise posts for you.">
        <Link href="/admin/blog/new" className="btn btn-ink !min-h-[42px] text-sm">Write a post</Link>
      </PageHead>
      <div className="px-5 lg:px-10 pb-16">
        {!docs ? <p className="text-muted">Loading…</p> : (
          <ul className="bg-white rounded-2xl border border-line divide-y divide-line overflow-hidden">
            {docs.map((d) => {
              const s = analyzeSeo({ title: d.data.title, seoTitle: d.data.seoTitle, seoDescription: d.data.seoDescription, slug: d.slug, keyword: d.data.keyword || '', content: d.data.body || '', excerpt: d.data.excerpt, cover: d.data.cover }).score;
              return (
                <li key={d.id}>
                  <Link href={`/admin/blog/${d.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50">
                    <span className={`size-11 shrink-0 rounded-full grid place-items-center text-[13px] font-bold ${s >= 75 ? 'bg-emerald-50 text-emerald-700' : s >= 50 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red'}`} title="SEO score">{s}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold truncate">{d.data.title || 'Untitled'}</p>
                      <p className="text-[13px] text-muted truncate">{d.data.keyword ? `“${d.data.keyword}” · ` : ''}{d.status === 'scheduled' ? `goes live ${fmtDate(d.scheduled_at)}` : d.data.date}</p>
                    </div>
                    <StatusPill status={d.status} at={d.scheduled_at} />
                  </Link>
                </li>
              );
            })}
            {docs.length === 0 && <li className="p-10 text-center text-muted">No posts yet.</li>}
          </ul>
        )}
      </div>
    </>
  );
}
