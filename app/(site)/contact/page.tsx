import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import { getSettings, pageMeta } from '@/lib/site';

export const revalidate = 60;
export const metadata = pageMeta({ title: 'Contact Geniemagnet — Erode, India | AI Consulting & Digital Marketing', description: 'Contact Geniemagnet for AI consulting, automation, personal branding, Meta ads and websites. Office in Erode, Tamil Nadu. Serving clients worldwide.', path: '/contact' });

export default async function Contact() {
  const s = await getSettings();
  const wa = s.whatsapp?.replace(/\D/g, '');
  return (
    <>
      <PageHero kicker="Contact" title="Tell us what you want to *change.*" intro="For AI consulting and high-ticket engagements, the fastest route is the AI Audit Session. For everything else, write to us here." />
      <div className="wrap py-16 lg:py-24 grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">
        <LeadForm source="contact" />
        <aside className="grid gap-8 self-start text-[15px]">
          <div>
            <p className="font-semibold">Office</p>
            <address className="not-italic mt-2 text-muted leading-relaxed">{s.brandName}<br />{s.addressLine}<br />{s.city}, {s.region} {s.postalCode}<br />{s.country}</address>
            {s.mapsUrl && <a className="link inline-block mt-2" href={s.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>}
          </div>
          <div>
            <p className="font-semibold">Direct</p>
            <div className="mt-2 grid gap-1 text-muted">
              {s.email && <a className="link" href={`mailto:${s.email}`}>{s.email}</a>}
              {s.phone && <a className="link" href={`tel:${s.phone.replace(/\s/g, '')}`}>{s.phone}</a>}
              {wa && <a className="link" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
            </div>
          </div>
          {s.hours && <div><p className="font-semibold">Hours</p><p className="mt-2 text-muted">{s.hours}</p></div>}
        </aside>
      </div>
    </>
  );
}
