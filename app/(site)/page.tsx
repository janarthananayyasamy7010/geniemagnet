import Link from 'next/link';
import Image from 'next/image';
import HeroVisual from '@/components/HeroVisual';
import Reels from '@/components/Reels';
import GenieMark from '@/components/GenieMark';
import Rich from '@/components/Rich';
import CountUp from '@/components/CountUp';
import Icon from '@/components/Icon';
import CtaBand from '@/components/CtaBand';
import Faq, { faqJsonLd } from '@/components/Faq';
import EngineLoop from '@/components/EngineLoop';
import SplitTitle from '@/components/SplitTitle';
import WordsReveal from '@/components/WordsReveal';
import BigMarquee from '@/components/BigMarquee';
import MethodScroll from '@/components/MethodScroll';
import HowItWorks from '@/components/HowItWorks';
import SiteSearch from '@/components/SiteSearch';
import { getHome, getSettings, getPosts, safeList, md, pageMeta, JsonLd, postDate, fillDeep } from '@/lib/site';

export const revalidate = 60;

export async function generateMetadata() {
  const h = await getHome();
  return pageMeta({ title: h.seoTitle, description: h.seoDescription, path: '/' });
}

const serviceIcon: Record<string, string> = {
  'ai-consulting': 'brain', 'authority-marketing-personal-branding': 'crown', 'meta-ads-creative-production': 'play',
  'lms-for-coaches': 'book', 'crm-whatsapp-automation': 'chat', 'website-development-msme': 'store',
};
const fmt = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

function Head({ title, intro, center }: { title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`grid gap-5 ${center ? 'text-center justify-items-center' : 'lg:grid-cols-[1.1fr_1fr] lg:items-end'} mb-12 lg:mb-16`}>
      <h2 data-reveal className={`h2 ${center ? 'max-w-[20ch]' : 'max-w-[16ch]'}`}><Rich text={title} /></h2>
      {intro && <p data-reveal style={{ ['--i' as any]: 1 }} className={`lede ${center ? 'mx-auto' : ''}`}>{intro}</p>}
    </div>
  );
}

export default async function Home() {
  const [h, s, services, reels, cases, testimonials, faqs, posts, logos] = await Promise.all([
    getHome(), getSettings(), safeList<any>('services'), safeList<any>('reels'), safeList<any>('cases'), safeList<any>('testimonials'), safeList<any>('faqs'), getPosts(), safeList<any>('logos'),
  ]);
  const svc = (slug: string) => fillDeep(services.find((x) => x.slug === slug)?.data, s);
  const core = [
    { key: 'ai', slug: 'ai-consulting', label: 'AI consulting', href: '/services/ai-consulting', cta: 'Book the AI audit' },
    { key: 'brand', slug: 'authority-marketing-personal-branding', label: 'Authority marketing', href: '/personal-branding-application', cta: 'Apply for the programme' },
    { key: 'ads', slug: 'meta-ads-creative-production', label: 'Video ads', href: '/services/meta-ads-creative-production', cta: 'See how we run ads' },
  ].map((c) => ({ ...c, d: svc(c.slug) })).filter((c) => c.d?.steps?.length).map((c) => ({ key: c.key, label: c.label, title: c.d.title, summary: c.d.summary, href: c.href, cta: c.cta, steps: c.d.steps }));
  const homeFaqs = faqs.filter((f) => f.data.page !== 'consultation').map((f) => f.data);
  const milestones = (h.milestones || []).filter((m) => m.value);
  let order = h.sectionOrder.map((k) => k.trim());
  const v3 = ['search', 'howitworks', 'tamil', 'tools'];
  if (!v3.some((k) => order.includes(k))) {
    order = [...order];
    order.unshift('search');
    const at = (k: string, after: string) => { const i = order.indexOf(after); order.splice(i < 0 ? order.length : i + 1, 0, k); };
    at('howitworks', 'pillars'); at('tamil', 'method'); at('tools', 'difference');
  }
  if (!order.includes('statement') && !order.includes('bigmarquee')) {
    order = [...order];
    order.splice(Math.max(0, order.indexOf('pillars')), 0, 'statement');
    const di = order.indexOf('difference');
    order.splice(di < 0 ? order.length : di, 0, 'bigmarquee');
  }

  const sections: Record<string, React.ReactNode> = {
    logos: logos.length ? (
      <section key="logos" className="py-12 border-b border-line overflow-hidden">
        <p className="text-center text-sm font-semibold text-muted mb-8">{h.logosTitle}</p>
        <div className="marquee items-center">
          {[...logos, ...logos, ...logos].map((l, i) => (
            <span key={i} className="px-10 shrink-0 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {l.data.image ? <img src={l.data.image} alt={l.data.name} className="h-10 w-auto object-contain" /> : <span className="font-serif text-xl">{l.data.name}</span>}
            </span>
          ))}
        </div>
      </section>
    ) : null,

    pillars: (
      <section key="pillars" className="section">
        <div className="wrap">
          <Head title={h.pillarsTitle} center />
          <div className="grid gap-5 md:grid-cols-3" data-stagger="scale">
            {h.pillars.map((p, i) => (
              <Link key={p.title} data-tilt href={p.href || '/services'} className={`group relative rounded-[28px] p-8 lg:p-10 overflow-hidden ${i === 0 ? 'night on-dark' : 'bg-mist'}`}>
                {i === 0 && <div className="absolute inset-0 night-glow opacity-80" />}
                <div className="relative">
                  <span className={`size-14 rounded-2xl grid place-items-center ${i === 0 ? 'bg-white/10 text-[color:var(--gold)]' : 'bg-white text-blue'}`}><Icon name={p.icon} className="size-7" /></span>
                  <h3 className="h3 mt-8">{p.title}</h3>
                  <p className={`mt-3 leading-relaxed ${i === 0 ? 'text-white/70' : 'text-muted'}`}>{p.text}</p>
                  <span className={`mt-8 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider ${i === 0 ? 'text-[color:var(--gold)]' : 'text-blue'}`}>Learn more <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    ),

    search: (
      <section key="search" className="relative z-20 -mt-px bg-mist py-12 lg:py-16">
        <div className="wrap grid gap-6 lg:grid-cols-[0.8fr_1.2fr] items-center">
          <h2 data-reveal className="h2 !text-[clamp(1.6rem,3vw,2.4rem)]"><Rich text={h.searchTitle} /></h2>
          <div data-reveal><SiteSearch /></div>
        </div>
      </section>
    ),

    howitworks: core.length ? (
      <section key="howitworks" className="section bg-mist">
        <div className="wrap">
          <Head title={h.howTitle} intro={h.howIntro} center />
          <HowItWorks items={core} />
        </div>
      </section>
    ) : null,

    tamil: (
      <section key="tamil" className="relative overflow-hidden section" style={{ background: 'linear-gradient(135deg, color-mix(in oklab, var(--gold) 14%, white), white 55%, var(--mist))' }}>
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div>
            <p data-reveal className="font-[family-name:var(--italic)] italic text-2xl lg:text-3xl text-gold" lang="ta">{h.tamilLine}</p>
            <h2 data-reveal className="h2 mt-4"><Rich text={h.tamilTitle} /></h2>
            <p data-reveal className="lede mt-6">{h.tamilBody}</p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <Link href="/personal-branding-in-tamil" data-magnetic className="btn btn-ink" lang="ta">தமிழில் படிக்க</Link>
              <Link href="/tamil-personal-branding-worldwide" className="btn btn-line">Tamil professionals abroad</Link>
            </div>
          </div>
          <div data-reveal="scale" className="relative aspect-square max-w-[460px] w-full mx-auto">
            <div className="absolute inset-0 rounded-full border border-[color:var(--gold)]/40" />
            <div className="absolute inset-[12%] rounded-full border border-dashed border-blue/30 orbit" />
            <div className="absolute inset-[26%] rounded-full night grid place-items-center shadow-[0_30px_80px_-30px_var(--blue)]">
              <span className="display text-[clamp(3rem,7vw,5.5rem)] text-white" lang="ta">த</span>
            </div>
            {(h.tamilPlaces || []).slice(0, 8).map((p, i, arr) => {
              const a = (i / arr.length) * Math.PI * 2 - Math.PI / 2;
              return <span key={p} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white border border-line px-3 py-1.5 text-[12px] font-bold shadow-sm floaty" style={{ left: `${50 + Math.cos(a) * 44}%`, top: `${50 + Math.sin(a) * 44}%`, animationDelay: `${i * 0.4}s` }}>{p}</span>;
            })}
          </div>
        </div>
        <div className="mt-16 border-y border-[color:var(--gold)]/30 py-4 overflow-hidden" aria-hidden>
          <div className="marquee">
            {[0, 1].flatMap((k) => (h.tamilPlaces || []).map((p) => <span key={k + p} className="font-serif text-xl px-8 whitespace-nowrap flex items-center gap-16">{p}<span className="size-1.5 rounded-full bg-gold" /></span>))}
          </div>
        </div>
      </section>
    ),

    tools: s.platformName || s.financeName ? (
      <section key="tools" className="section">
        <div className="wrap">
          <Head title={h.toolsTitle} intro={h.toolsIntro} />
          <div className="grid gap-5 md:grid-cols-2" data-stagger="scale">
            {s.platformName && (
              <a href={s.platformUrl || '#'} target="_blank" rel="noopener" data-tilt className="relative rounded-[28px] night on-dark p-8 lg:p-10 overflow-hidden">
                <div className="absolute inset-0 night-glow" />
                <div className="relative">
                  <span className="text-[11px] font-extrabold uppercase tracking-[.14em] text-[color:var(--gold)]">What we build on</span>
                  <p className="display text-4xl mt-4">{s.platformName}</p>
                  <p className="mt-4 text-white/70 text-lg">Our own platform for LMS, CRM, WhatsApp and workflow automation — courses, leads, follow-ups and reports in one login.</p>
                  <ul className="mt-6 flex flex-wrap gap-2 text-[13px]">{['LMS', 'CRM', 'WhatsApp automation', 'AI assistants', 'Dashboards'].map((t) => <li key={t} className="rounded-full border border-white/20 px-3 py-1">{t}</li>)}</ul>
                </div>
              </a>
            )}
            {s.financeName && (
              <a href={s.financeUrl || '#'} target="_blank" rel="noopener" data-tilt className="relative rounded-[28px] bg-white border border-line p-8 lg:p-10 overflow-hidden">
                <span className="text-[11px] font-extrabold uppercase tracking-[.14em] text-gold">We recommend</span>
                <p className="display text-4xl mt-4">{s.financeName}</p>
                <p className="mt-4 text-muted text-lg">For founders who want the same clarity on their personal finances that we bring to their business.</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-blue">Visit {s.financeName} <Icon name="arrow" className="size-4" /></span>
              </a>
            )}
          </div>
        </div>
      </section>
    ) : null,

    method: <MethodScroll key="method" title={<Rich text={h.methodTitle} />} intro={h.methodIntro} steps={h.methodSteps} />,

    statement: h.statementText ? (
      <section key="statement" className="section">
        <div className="wrap">
          <WordsReveal text={h.statementText} className="display text-[clamp(1.9rem,4.4vw,3.9rem)] leading-[1.08] max-w-[22ch]" />
        </div>
      </section>
    ) : null,

    bigmarquee: (h.bigMarqueeRows || []).length ? <BigMarquee key="bigmarquee" rows={h.bigMarqueeRows.map((r) => r.split(',').map((w) => w.trim()).filter(Boolean))} /> : null,

    services: (
      <section key="services" className="section">
        <div className="wrap">
          <Head title={h.servicesTitle} intro={h.servicesIntro} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-stagger>
            {services.map((d) => {
              const flag = d.data.tier === 'Flagship';
              return (
                <Link key={d.id} data-tilt href={`/services/${d.slug}`} className={`group rounded-[24px] bg-white p-7 lg:p-8 border ${flag ? 'border-[color:var(--gold)]/60' : 'border-line'} flex flex-col`}>
                  <div className="flex items-start justify-between gap-4">
                    <span className="size-12 rounded-xl grid place-items-center bg-mist text-blue"><Icon name={serviceIcon[d.slug] || 'bolt'} /></span>
                    <span className={`text-[11px] font-extrabold uppercase tracking-[.14em] ${flag ? 'text-gold' : 'text-muted'}`}>{d.data.tier}</span>
                  </div>
                  <h3 className="h3 mt-7">{d.data.title}</h3>
                  <p className="mt-3 text-[15px] text-muted leading-relaxed flex-1">{d.data.tagline}</p>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-ink group-hover:text-blue">Learn more <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    ),

    milestones: milestones.length ? (
      <section key="milestones" className="section bg-mist">
        <div className="wrap">
          <Head title={h.milestonesTitle} center />
          <div className={`grid gap-5 sm:grid-cols-2 ${milestones.length >= 3 ? 'lg:grid-cols-3' : ''}`} data-stagger="scale">
            {milestones.map((m) => (
              <div key={m.label} className="rounded-[24px] bg-white p-8 lg:p-10 text-center">
                <p className="display text-[clamp(3rem,6vw,4.6rem)] text-blue"><CountUp value={m.value} /></p>
                <p className="mt-3 text-muted">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    ) : null,

    engine: (
      <section key="engine" className="night on-dark relative overflow-hidden section">
        <div className="absolute inset-0 night-glow" />
        <div className="relative wrap">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] items-center">
            <div>
              <h2 data-reveal className="h2 max-w-[15ch]"><Rich text={h.engineTitle} /></h2>
              <p data-reveal className="mt-6 text-white/70 text-lg leading-relaxed max-w-[36em]">{h.engineBody}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/services/meta-ads-creative-production" data-magnetic className="btn btn-gold">How we run Meta ads</Link>
                {s.instagram && <a href={s.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light">Follow @{s.instagramHandle}</a>}
              </div>
            </div>
            <div data-reveal="scale"><EngineLoop steps={h.engineSteps} /></div>
          </div>
          <div className="mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <h3 data-reveal className="h2 !text-[clamp(1.8rem,3.4vw,2.6rem)]"><Rich text={h.reelsTitle} /></h3>
              <p className="text-white/60 max-w-md">{h.reelsIntro}</p>
            </div>
            <div data-reveal><Reels handle={s.instagramHandle} profileUrl={s.instagram} pinned={reels.map((r) => r.data.url).filter(Boolean)} /></div>
          </div>
        </div>
      </section>
    ),

    difference: (
      <section key="difference" className="section">
        <div className="wrap">
          <Head title={h.differenceTitle} center />
          <div className="grid gap-px bg-line rounded-[28px] overflow-hidden border border-line sm:grid-cols-2 lg:grid-cols-3" data-stagger>
            {h.differences.map((d) => (
              <div key={d.title} className="group bg-white p-8 lg:p-10 hover:bg-mist transition-colors">
                <span className="inline-grid size-14 place-items-center rounded-2xl bg-[color:var(--gold)]/10 text-gold transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"><Icon name={d.icon} className="size-7" /></span>
                <h3 className="h3 mt-6">{d.title}</h3>
                <p className="mt-3 text-muted leading-relaxed">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    ),

    results: cases.length + testimonials.length ? (
      <section key="results" className="section bg-mist">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <h2 className="h2 max-w-[14ch]"><Rich text={h.testimonialsTitle} /></h2>
            {s.googleRating && (
              <a href={s.googleReviewsUrl || s.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-full bg-white px-5 py-3 border border-line">
                <span className="flex text-gold">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" className="size-4 fill-current" />)}</span>
                <span className="font-extrabold">{s.googleRating}</span><span className="text-sm text-muted">on Google</span>
              </a>
            )}
          </div>
          {testimonials.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-stagger>
              {testimonials.slice(0, 6).map((t) => (
                <figure key={t.id} className="rounded-[24px] bg-white p-8 flex flex-col">
                  <span className="font-[family-name:var(--italic)] text-6xl leading-none text-gold">“</span>
                  <blockquote className="text-lg leading-relaxed flex-1">{t.data.quote}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {t.data.photo ? <img src={t.data.photo} alt="" className="size-11 rounded-full object-cover" /> : <span className="size-11 rounded-full bg-mist grid place-items-center font-bold text-blue">{t.data.name?.[0]}</span>}
                    <span><span className="block font-bold">{t.data.name}</span><span className="block text-sm text-muted">{t.data.role}</span></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
          {cases.length > 0 && (
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {cases.slice(0, 3).map((c) => (
                <Link key={c.id} href="/work" className="card-lift rounded-[24px] bg-white overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {c.data.image && <img src={c.data.image} alt="" className="aspect-[16/10] w-full object-cover" />}
                  <div className="p-7">
                    <p className="text-sm text-muted">{c.data.client}{c.data.industry ? `, ${c.data.industry}` : ''}</p>
                    <h3 className="h3 mt-2">{c.data.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    ) : null,

    msme: (
      <section key="msme" className="section bg-mist">
        <div className="wrap grid gap-8 lg:grid-cols-2 items-center">
          <h2 className="h2 max-w-[14ch]"><Rich text={h.msmeTitle} /></h2>
          <div>
            <p className="text-lg leading-relaxed">{h.msmeBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services/website-development-msme" className="btn btn-ink">Websites for MSMEs</Link>
              <Link href="/services/crm-whatsapp-automation" className="btn btn-line">WhatsApp & CRM</Link>
            </div>
          </div>
        </div>
      </section>
    ),

    founder: (
      <section key="founder" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-center">
          <div data-reveal="left" className="relative aspect-[4/5] rounded-[32px] overflow-hidden night">
            {s.founderPhoto ? (
              <Image src={s.founderPhoto} alt={s.founder} fill className="object-cover" sizes="(min-width:1024px) 40vw, 100vw" />
            ) : (
              <>
                <div className="absolute inset-0 night-glow" />
                <div className="absolute inset-0 grid place-items-center"><GenieMark size={260} className="floaty drop-shadow-[0_30px_60px_rgba(3,159,255,.5)]" /></div>
              </>
            )}
            <div className="absolute left-5 bottom-5 rounded-full bg-white/90 backdrop-blur px-4 py-2 text-sm font-bold text-ink">{s.founder}, Founder</div>
          </div>
          <div data-reveal="right">
            <p className="kicker">Meet the founder</p>
            <h2 className="h2 mt-5 !text-[clamp(1.9rem,3.6vw,3rem)]"><Rich text={h.founderTitle} /></h2>
            <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: md(h.founderBody) }} />
            <Link href="/about" className="btn btn-line mt-10">Read our story</Link>
          </div>
        </div>
      </section>
    ),

    consult: (
      <section key="consult" className="night on-dark relative overflow-hidden">
        <div className="absolute inset-0 night-glow" />
        <div className="absolute inset-x-0 top-0 goldline" />
        <div className="relative wrap section grid gap-12 lg:grid-cols-[1.3fr_1fr] items-center">
          <div>
            <h2 data-reveal className="h2 max-w-[16ch]"><Rich text={h.consultHeadline} /></h2>
            <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-[36em]">{h.consultBody}</p>
          </div>
          <div data-reveal="scale" className="rounded-[28px] p-[1.5px]" style={{ background: 'linear-gradient(135deg, var(--gold), transparent 45%, color-mix(in oklab, var(--gold) 60%, transparent))' }}>
            <div className="rounded-[27px] bg-night p-8 lg:p-10">
              <p className="font-serif text-2xl">{s.consultTitle}</p>
              <p className="mt-2 text-white/60">{s.consultDuration}</p>
              <div className="mt-8 flex items-baseline gap-4 flex-wrap">
                <span className="display text-6xl shimmer-text">{s.consultFeeINR}</span>
                {s.consultFeeUSD && <span className="text-white/60">or {s.consultFeeUSD} outside India</span>}
              </div>
              {s.consultCredit && <p className="mt-4 text-sm text-white/60">{s.consultCredit}</p>}
              <Link href="/consultation" data-magnetic className="btn btn-gold w-full mt-8">Book your session</Link>
            </div>
          </div>
        </div>
      </section>
    ),

    faq: homeFaqs.length ? (
      <section key="faq" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="h2"><Rich text={h.faqTitle} /></h2>
            <p className="mt-5 text-muted">Still unsure? <Link href="/contact" className="link font-semibold">Talk to our team</Link>.</p>
          </div>
          <div data-reveal><Faq items={homeFaqs} /></div>
        </div>
        <JsonLd data={faqJsonLd(homeFaqs)} />
      </section>
    ) : null,

    journal: posts.length ? (
      <section key="journal" className="section bg-mist">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-12">
            <h2 className="h2"><Rich text={h.journalTitle} /></h2>
            <Link href="/blog" className="btn btn-line">All articles</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3" data-stagger>
            {posts.slice(0, 3).map((p) => (
              <Link key={p.id} data-tilt href={`/blog/${p.slug}`} className="group rounded-[24px] bg-white overflow-hidden flex flex-col">
                <div className="relative aspect-[16/10] night overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {p.data.cover ? <img src={p.data.cover} alt="" className="absolute inset-0 size-full object-cover" /> : <><div className="absolute inset-0 night-glow" /><GenieMark size={90} className="absolute right-5 bottom-4 opacity-60" /><span className="absolute left-6 top-6 text-[11px] font-extrabold uppercase tracking-[.14em] text-[color:var(--gold)]">{(p.data.tags || [])[0] || 'Insight'}</span></>}
                </div>
                <div className="p-7 flex-1 flex flex-col">
                  <time className="text-sm text-muted" dateTime={postDate(p)}>{fmt(postDate(p))}</time>
                  <h3 className="h3 mt-2 group-hover:text-blue transition-colors">{p.data.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    ) : null,

    finalcta: <CtaBand key="finalcta" title={h.finalCtaTitle} text={h.finalCtaBody} />,
  };

  return (
    <>
      {/* ───── Hero ───── */}
      <section className="night on-dark relative overflow-hidden">
        <div data-parallax="0.25" className="absolute inset-0 night-glow" />
        <div className="absolute inset-0 grid-lines" />
        <div className="relative wrap grid lg:grid-cols-[1.1fr_1fr] items-center lg:min-h-[calc(100svh-150px)] pt-4 pb-10 lg:py-0">
          <div className="order-2 lg:order-1 relative z-10">
            {h.heroKicker && <p className="rise kicker">{h.heroKicker}</p>}
            <h1 className="display mt-6 text-[clamp(2.6rem,6.4vw,5.6rem)] max-w-[13ch]"><SplitTitle text={h.heroTitle} delay={0.15} /></h1>
            <p className="rise lede mt-7" style={{ animationDelay: '.18s' }}>{h.heroSubtitle}</p>
            <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: '.3s' }}>
              <Link href={h.heroPrimaryHref} data-magnetic className="btn btn-gold">{h.heroPrimaryCta}</Link>
              <Link href={h.heroSecondaryHref} data-magnetic className="btn btn-ghost-light">{h.heroSecondaryCta}</Link>
            </div>
            {h.proofPoints?.length > 0 && (
              <p className="rise mt-10 text-sm text-white/55" style={{ animationDelay: '.42s' }}>
                Working with founders in <span className="text-white/85 font-semibold">{h.proofPoints.join(', ')}</span>
              </p>
            )}
          </div>
          <div data-fadeout className="order-1 lg:order-2 relative h-[360px] sm:h-[460px] lg:h-[700px] -mx-5 lg:mx-0 lg:-mr-16 will-change-transform">
            <HeroVisual gold={s.colorGold} blue={s.colorBlue} results={h.heroResults || []} />
          </div>
        </div>
        {h.stats?.length > 0 && (
          <div className="relative wrap pb-14 lg:pb-16">
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-[24px] overflow-hidden bg-white/10 border border-white/10" data-stagger>
              {h.stats.map((st) => (
                <div key={st.label} className="bg-night/80 backdrop-blur px-6 py-7 lg:px-8">
                  <dt className="sr-only">{st.label}</dt>
                  <dd className="display text-[clamp(2rem,3.6vw,3rem)] text-white"><CountUp value={st.value} /></dd>
                  <dd className="mt-1 text-sm text-white/55">{st.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </section>

      {/* ───── Capability marquee ───── */}
      <div className="bg-[color:var(--gold)] text-night overflow-hidden py-4" aria-label="Capabilities">
        <div className="marquee">
          {[0, 1].flatMap((k) => ['AI audits', 'AI sales assistants', 'Workflow automation', 'CRM systems', 'WhatsApp automation', 'LMS for coaches', 'Personal branding', 'Video production', 'Meta ads', 'Websites for MSMEs'].map((c) => (
            <span key={k + c} className="font-serif text-lg lg:text-xl px-7 whitespace-nowrap flex items-center gap-14 uppercase tracking-wide">
              {c}<GenieMark size={22} className="opacity-80" />
            </span>
          )))}
        </div>
      </div>

      {order.map((k) => sections[k] ?? null)}
    </>
  );
}
