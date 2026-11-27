import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Analytics from '@/components/Analytics';
import WhatsAppButton from '@/components/WhatsAppButton';
import Motion from '@/components/Motion';
import { getSettings, orgJsonLd, JsonLd, safeList } from '@/lib/site';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [s, services] = await Promise.all([getSettings(), safeList<any>('services')]);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn-ink">Skip to content</a>
      <Motion />
      <Header announcement={s.announcement} announcementLink={s.announcementLink} />
      <main id="main">{children}</main>
      <Footer s={s} services={services.map((d) => ({ slug: d.slug, title: d.data.title }))} />
      <WhatsAppButton number={s.whatsapp} />
      <Analytics ga4={s.ga4} pixel={s.metaPixel} />
      <JsonLd data={orgJsonLd(s)} />
    </>
  );
}
