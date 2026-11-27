import Link from 'next/link';
import Image from 'next/image';
import HeroVisual from '@/components/HeroVisual';
import Reels from '@/components/Reels';
import GenieMark from '@/components/GenieMark';
import Faq, { faqJsonLd } from '@/components/Faq';
import EngineLoop from '@/components/EngineLoop';
import { getHome, getSettings, getPosts, safeList, md, pageMeta, JsonLd, postDate } from '@/lib/site';

export const revalidate = 60;

export async function generateMetadata() {
  const h = await getHome();
  return pageMeta({ title: h.seoTitle, description: h.seoDescription, path: '/' });
}

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const capabilities = ['AI business audits', 'AI sales assistants', 'Workflow automation', 'CRM systems', 'WhatsApp automation', 'LMS for coaches', 'Personal branding', 'Video production', 'Meta ads', 'Websites for MSMEs'];

export default async function Home() {
  const [h, s, services, reels, cases, testimonials, faqs, posts] = await Promise.all([
    getHome(), getSettings(), safeList<any>('services'), safeList<any>('reels'), safeList<any>('cases'), safeList<any>('testimonials'), safeList<any>('faqs'), getPosts(),
  ]);
  const flagship = services.filter((d) => d.data.tier === 'Flagship');
  const growth = services.filter((d) => d.data.tier === 'Growth');
  const essentials = services.filter((d) => d.data.tier === 'Essentials');
  const homeFaqs = faqs.filter((f) => f.data.page !== 'consultation').map((f) => f.data);

  const sections: Record<string, React.ReactNode> = {
    thesis: (
      <section key="thesis" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-24 items-start">
          <h2 className="h2 max-w-[14ch]">{h.thesisTitle}</h2>
          <div className="prose" dangerouslySetInnerHTML={{ __html: md(h.thesisBody) }} />
        </div>
      </section>
    ),

    method: (
      <section key="method" className="section bg-white border-y border-line">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] items-end">
            <h2 className="h2">{h.methodTitle}</h2>
            <p className="lede">{h.methodIntro}</p>
          </div>
          <ol className="mt-16 grid gap-px bg-line border border-line rounded-2xl overflow-hidden sm:grid-cols-2 lg:grid-cols-5">
            {h.methodSteps.map((st, i) => (
              <li key={st.title} className="bg-white p-7 lg:p-8 flex flex-col">
                <span className="font-serif text-gold text-2xl">{roman[i]}</span>
                <h3 className="h3 mt-8">{st.title}</h3>
                <p className="mt-3 text-[15px] text-muted leading-relaxed">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    ),

    services: (
      <section key="services" className="section">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] items-end">
            <h2 className="h2">{h.servicesTitle}</h2>
            <p className="lede">{h.servicesIntro}</p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {flagship.map((d) => (
              <Link key={d.id} href={`/services/${d.slug}`} className="group relative rounded-[28px] bg-white p-8 lg:p-11 border border-line hover:border-gold transition-colors overflow-hidden">
                <div className="absolute inset-x-0 top-0 goldline" />
                <p className="text-sm text-gold font-semibold">Flagship engagement</p>
                <h3 className="font-serif text-[2rem] lg:text-[2.5rem] leading-[1.08] mt-5 max-w-[16ch]">{d.data.title}</h3>
                <p className="mt-4 text-lg">{d.data.tagline}</p>
                <ul className="mt-8 grid gap-2.5 text-[15px] text-muted">
                  {d.data.features.slice(0, 4).map((f: string) => (
                    <li key={f} className="flex gap-3"><span className="mt-[9px] size-1.5 rounded-full bg-gold shrink-0" />{f}</li>
                  ))}
                </ul>
                <p className="mt-10 font-semibold group-hover:text-gold transition-colors">View the engagement</p>
              </Link>
            ))}
          </div>

          <div className="mt-14">
            <p className="font-semibold mb-2">Growth services</p>
            <ul className="border-t border-line">
              {growth.map((d) => (
                <li key={d.id} className="border-b border-line">
                  <Link href={`/services/${d.slug}`} className="group grid gap-2 md:grid-cols-[1.1fr_1.4fr_auto] md:items-center py-7">
                    <span className="font-serif text-2xl lg:text-[1.75rem] leading-tight group-hover:text-blue transition-colors">{d.data.title}</span>
                    <span className="text-muted">{d.data.tagline}</span>
                    <span className="text-sm font-semibold md:text-right">View service</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {essentials.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
              <span className="font-semibold">For MSMEs:</span>
              {essentials.map((d) => <Link key={d.id} href={`/services/${d.slug}`} className="link">{d.data.title}</Link>)}
              <Link href="/services/crm-whatsapp-automation" className="link">WhatsApp automation</Link>
            </div>
          )}
        </div>
      </section>
    ),

    engine: (
      <section key="engine" className="section bg-ink text-white overflow-hidden">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1fr] items-center">
          <div>
            <h2 className="h2 max-w-[15ch]">{h.engineTitle}</h2>
            <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-[36em]">{h.engineBody}</p>
            <Link href="/services/meta-ads-creative-production" className="btn btn-ghost-light mt-10">How we run Meta ads</Link>
          </div>
          <EngineLoop steps={h.engineSteps} />
        </div>
      </section>
    ),

    reels: (
      <section key="reels" className="section">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] items-end mb-12">
            <h2 className="h2">{h.reelsTitle}</h2>
            <div>
              <p className="lede">{h.reelsIntro}</p>
              {s.instagram && <a href={s.instagram} target="_blank" rel="noopener noreferrer" className="link inline-block mt-4 font-semibold">Follow @{s.instagramHandle || 'genie.magnet'}</a>}
            </div>
          </div>
          <Reels handle={s.instagramHandle} profileUrl={s.instagram} pinned={reels.map((r) => r.data.url).filter(Boolean)} />
        </div>
      </section>
    ),

    results:
      cases.length + testimonials.length > 0 ? (
        <section key="results" className="section bg-white border-y border-line">
          <div className="wrap">
            <h2 className="h2">Results our clients talk about</h2>
            {cases.length > 0 && (
              <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {cases.slice(0, 3).map((c) => (
                  <article key={c.id} className="rounded-2xl border border-line p-7">
                    <p className="text-sm text-muted">{c.data.client}{c.data.industry ? `, ${c.data.industry}` : ''}</p>
                    <h3 className="h3 mt-3">{c.data.title}</h3>
                    <ul className="mt-5 grid gap-2 text-[15px]">{(c.data.results || []).map((r: string) => <li key={r} className="flex gap-3"><span className="mt-[9px] size-1.5 rounded-full bg-gold shrink-0" />{r}</li>)}</ul>
                  </article>
                ))}
              </div>
            )}
            {testimonials.length > 0 && (
              <div className="mt-14 grid gap-10 lg:grid-cols-2">
                {testimonials.slice(0, 4).map((t) => (
                  <figure key={t.id}>
                    <blockquote className="font-serif text-2xl leading-snug">“{t.data.quote}”</blockquote>
                    <figcaption className="mt-4 text-sm"><span className="font-semibold">{t.data.name}</span> <span className="text-muted">{t.data.role}</span></figcaption>
                  </figure>
                ))}
              </div>
            )}
            <Link href="/work" className="btn btn-line mt-12">See more work</Link>
          </div>
        </section>
      ) : null,

    msme: (
      <section key="msme" className="section" style={{ background: 'var(--blue-soft)' }}>
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1fr] items-center">
          <h2 className="h2 max-w-[14ch]">{h.msmeTitle}</h2>
          <div>
            <p className="text-lg leading-relaxed">{h.msmeBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services/website-development-msme" className="btn btn-ink">Websites for small businesses</Link>
              <Link href="/services/crm-whatsapp-automation" className="btn btn-line">WhatsApp & CRM</Link>
            </div>
          </div>
        </div>
      </section>
    ),

    founder: (
      <section key="founder" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] items-center">
          <div className="relative aspect-[4/5] rounded-[28px] overflow-hidden bg-white border border-line">
            {s.founderPhoto ? (
              <Image src={s.founderPhoto} alt={s.founder} fill className="object-cover" sizes="(min-width:1024px) 40vw, 100vw" />
            ) : (
              <div className="absolute inset-0 grid place-items-center" style={{ background: 'radial-gradient(circle at 50% 45%, var(--blue-soft), white 70%)' }}><GenieMark size={240} /></div>
            )}
            <div className="absolute inset-x-0 bottom-0 goldline" />
          </div>
          <div>
            <h2 className="h2">{h.founderTitle}</h2>
            <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: md(h.founderBody) }} />
            <Link href="/about" className="link inline-block mt-8 font-semibold">More about Geniemagnet</Link>
          </div>
        </div>
      </section>
    ),

    consult: (
      <section key="consult" className="relative bg-ink text-white overflow-hidden">
        <div className="absolute inset-x-0 top-0 goldline" />
        <GenieMark size={520} light className="absolute -left-24 -bottom-24 opacity-[0.04] pointer-events-none" />
        <div className="wrap section grid gap-12 lg:grid-cols-[1.3fr_1fr] items-center">
          <div>
            <h2 className="h2 max-w-[16ch]">{h.consultHeadline}</h2>
            <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-[36em]">{h.consultBody}</p>
          </div>
          <div className="rounded-[24px] border border-white/15 p-8 lg:p-10 bg-white/[.03]">
            <p className="font-serif text-2xl">{s.consultTitle}</p>
            <p className="mt-2 text-white/60">{s.consultDuration}</p>
            <div className="mt-8 flex items-baseline gap-4 flex-wrap">
              <span className="font-serif text-5xl text-[color:var(--gold-soft)]">{s.consultFeeINR}</span>
              {s.consultFeeUSD && <span className="text-white/60">or {s.consultFeeUSD} outside India</span>}
            </div>
            {s.consultCredit && <p className="mt-4 text-sm text-white/60">{s.consultCredit}</p>}
            <Link href="/consultation" className="btn btn-gold w-full mt-8">Apply for the session</Link>
          </div>
        </div>
      </section>
    ),

    faq:
      homeFaqs.length > 0 ? (
        <section key="faq" className="section">
          <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="h2">Questions founders ask us</h2>
            <Faq items={homeFaqs} />
          </div>
          <JsonLd data={faqJsonLd(homeFaqs)} />
        </section>
      ) : null,

    journal:
      posts.length > 0 ? (
        <section key="journal" className="section bg-white border-t border-line">
          <div className="wrap">
            <div className="flex items-end justify-between gap-6 flex-wrap">
              <h2 className="h2">Insights</h2>
              <Link href="/blog" className="link font-semibold">All articles</Link>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {posts.slice(0, 3).map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group block border-t border-ink pt-6">
                  <time className="text-sm text-muted" dateTime={postDate(p)}>{new Date(postDate(p)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                  <h3 className="h3 mt-3 group-hover:text-blue transition-colors">{p.data.title}</h3>
                  <p className="mt-3 text-[15px] text-muted">{p.data.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null,
  };

  return (
    <>
      {/* ───── Hero ───── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(60% 70% at 78% 38%, color-mix(in oklab, var(--blue) 12%, transparent), transparent 70%), radial-gradient(40% 50% at 70% 80%, color-mix(in oklab, var(--gold) 10%, transparent), transparent 70%)' }} />
        <div className="wrap grid lg:grid-cols-[1.15fr_1fr] items-center min-h-[calc(100svh-110px)] py-10 lg:py-0">
          <div className="order-2 lg:order-1 relative z-10">
            <h1 className="rise display text-[clamp(2.5rem,5.6vw,4.8rem)] max-w-[15ch]">{h.heroTitle}</h1>
            <p className="rise lede mt-7" style={{ animationDelay: '.15s' }}>{h.heroSubtitle}</p>
            <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: '.3s' }}>
              <Link href={h.heroPrimaryHref} className="btn btn-gold">{h.heroPrimaryCta}</Link>
              <Link href={h.heroSecondaryHref} className="btn btn-line">{h.heroSecondaryCta}</Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative h-[340px] sm:h-[440px] lg:h-[680px] -mx-5 lg:mx-0 lg:-mr-16">
            <HeroVisual gold={s.colorGold} blue={s.colorBlue} results={h.heroResults || []} />
          </div>
        </div>
        <div className="wrap pb-10">
          <ul className="rise flex flex-wrap gap-y-3 text-[15px] text-muted" style={{ animationDelay: '.45s' }}>
            {h.proofPoints.map((p, i) => (
              <li key={p} className={`pr-6 mr-6 ${i < h.proofPoints.length - 1 ? 'border-r border-[color:var(--gold)]/40' : ''}`}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───── Capability marquee ───── */}
      <div className="border-y border-line bg-white overflow-hidden py-6" aria-label="Capabilities">
        <div className="marquee">
          {[...capabilities, ...capabilities].map((c, i) => (
            <span key={i} className="font-serif italic text-2xl lg:text-3xl px-8 whitespace-nowrap flex items-center gap-16">
              {c}<span className="size-1.5 rounded-full bg-gold" aria-hidden />
            </span>
          ))}
        </div>
      </div>

      {h.sectionOrder.map((k) => sections[k.trim()] ?? null)}
    </>
  );
}
