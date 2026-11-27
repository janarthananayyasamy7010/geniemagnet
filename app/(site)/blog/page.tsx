import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { getPosts, pageMeta, postDate } from '@/lib/site';

export const revalidate = 60;
export const metadata = pageMeta({ title: 'Insights on AI Consulting, Automation & Growth | Geniemagnet', description: 'Practical articles on AI for business, automation, personal branding, Meta ads, WhatsApp and LMS — for coaches, consultants and founders.', path: '/blog' });

const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function Blog() {
  const posts = await getPosts();
  const [lead, ...rest] = posts;
  return (
    <>
      <PageHero kicker="Insights" title="Ideas for founders who want *freedom.*" intro="How founder-led businesses use AI, systems and creative to grow — written from inside our client work." />
      <div className="wrap py-16 lg:py-20">
        {lead && (
          <Link href={`/blog/${lead.slug}`} className="group grid gap-6 lg:grid-cols-[1.2fr_1fr] items-end pb-16 border-b border-line">
            <h2 className="h1 !text-[clamp(2.2rem,4.4vw,3.8rem)] group-hover:text-blue transition-colors">{lead.data.title}</h2>
            <div>
              <time className="text-sm text-muted" dateTime={postDate(lead)}>{fmt(postDate(lead))}</time>
              <p className="lede mt-3">{lead.data.excerpt}</p>
            </div>
          </Link>
        )}
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3 mt-16">
          {rest.map((p) => (
            <Link key={p.id} href={`/blog/${p.slug}`} className="group block border-t border-ink pt-6">
              <time className="text-sm text-muted" dateTime={postDate(p)}>{fmt(postDate(p))}</time>
              <h3 className="h3 mt-3 group-hover:text-blue transition-colors">{p.data.title}</h3>
              <p className="mt-3 text-[15px] text-muted">{p.data.excerpt}</p>
            </Link>
          ))}
        </div>
        {!posts.length && <p className="text-muted">The first articles are on their way.</p>}
      </div>
    </>
  );
}
