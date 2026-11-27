import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import InstagramEmbeds from '@/components/InstagramEmbed';
import { safeList, getSettings, pageMeta } from '@/lib/site';

export const revalidate = 60;
export const metadata = pageMeta({ title: 'Our Work — Case Studies, Creatives & Results | Geniemagnet', description: 'Case studies, client results and video creatives from Geniemagnet’s AI consulting, Meta ads and personal branding work.', path: '/work' });

export default async function Work() {
  const [cases, reels, testimonials, s] = await Promise.all([safeList<any>('cases'), safeList<any>('reels'), safeList<any>('testimonials'), getSettings()]);
  const empty = !cases.length && !reels.length && !testimonials.length;
  return (
    <>
      <PageHero title="Work that moved the numbers." intro="Selected engagements, creatives and words from the founders we work with." />
      {cases.length > 0 && (
        <section className="wrap section grid gap-8">
          {cases.map((c) => (
            <article key={c.id} className="grid gap-8 lg:grid-cols-[1fr_1.2fr] rounded-[28px] bg-white border border-line p-7 lg:p-10">
              {c.data.image ? <div className="relative aspect-[4/3] rounded-2xl overflow-hidden"><Image src={c.data.image} alt={c.data.title} fill className="object-cover" sizes="50vw" /></div> : null}
              <div className={c.data.image ? '' : 'lg:col-span-2'}>
                <p className="text-sm text-muted">{c.data.client}{c.data.industry ? `, ${c.data.industry}` : ''}</p>
                <h2 className="h3 mt-3">{c.data.title}</h2>
                {c.data.challenge && <p className="mt-5"><strong>Challenge.</strong> <span className="text-muted">{c.data.challenge}</span></p>}
                {c.data.solution && <p className="mt-3"><strong>What we did.</strong> <span className="text-muted">{c.data.solution}</span></p>}
                <ul className="mt-6 grid gap-2">{(c.data.results || []).map((r: string) => <li key={r} className="flex gap-3"><span className="mt-[9px] size-1.5 rounded-full bg-gold shrink-0" />{r}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>
      )}
      {reels.length > 0 && (
        <section className="wrap section">
          <h2 className="h2 mb-10">Creatives from our camera</h2>
          <InstagramEmbeds urls={reels.map((r) => r.data.url)} />
        </section>
      )}
      {testimonials.length > 0 && (
        <section className="wrap section grid gap-12 lg:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.id}><blockquote className="font-serif text-2xl leading-snug">“{t.data.quote}”</blockquote><figcaption className="mt-4 text-sm"><span className="font-semibold">{t.data.name}</span> <span className="text-muted">{t.data.role}</span></figcaption></figure>
          ))}
        </section>
      )}
      {empty && (
        <section className="wrap section max-w-[60ch]">
          <p className="text-lg">Case studies are being written up with our clients’ permission. In the meantime, see our latest creatives{s.instagram ? <> on <a href={s.instagram} className="link" target="_blank" rel="noopener noreferrer">Instagram</a></> : null}, or <Link href="/contact" className="link">ask us</Link> for references in your industry.</p>
        </section>
      )}
      <CtaBand />
    </>
  );
}
