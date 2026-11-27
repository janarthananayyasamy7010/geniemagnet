import { getPosts, SITE_URL, postDate } from '@/lib/site';

export const revalidate = 3600;
const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]!));

export async function GET() {
  const posts = await getPosts();
  const items = posts.map((p) => `<item><title>${esc(p.data.title)}</title><link>${SITE_URL}/blog/${p.slug}</link><guid>${SITE_URL}/blog/${p.slug}</guid><pubDate>${new Date(postDate(p)).toUTCString()}</pubDate><description>${esc(p.data.excerpt || '')}</description></item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Geniemagnet Insights</title><link>${SITE_URL}/blog</link><description>AI consulting, automation and growth for founder-led businesses.</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
}
