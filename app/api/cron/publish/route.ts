import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { listDocs, saveDoc } from '@/lib/store';
import { publishSocial } from '@/lib/meta';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

/** Publishes due social posts. Call from Vercel Cron or any external cron (e.g. cron-job.org every 15 min). */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = req.headers.get('authorization');
  const key = new URL(req.url).searchParams.get('key');
  if (!secret || (auth !== `Bearer ${secret}` && key !== secret)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const due = (await listDocs('social')).filter((d) => d.status === 'scheduled' && d.scheduled_at && new Date(d.scheduled_at) <= new Date() && d.data.autoPublish);
  const results = [];
  for (const d of due.slice(0, 5)) {
    const r = await publishSocial(d.data);
    await saveDoc({ ...d, status: r.ok ? 'published' : 'scheduled', data: { ...d.data, log: [...(d.data.log || []), ...r.log], autoPublish: r.ok ? d.data.autoPublish : false } });
    results.push({ slug: d.slug, ...r });
  }
  revalidatePath('/', 'layout'); // scheduled blog posts become visible
  return NextResponse.json({ checked: due.length, results });
}
