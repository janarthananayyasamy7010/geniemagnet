import 'server-only';
import { safeList, getPosts } from './site';

export type Hit = { href: string; title: string; text: string; type: string; score?: number };

const STATIC: (Hit & { words: string })[] = [
  { href: '/consultation', title: 'AI Audit Session', text: 'Paid 90-minute AI strategy consultation with a written action plan.', type: 'Book', words: 'book audit consultation consult session call meeting appointment fee price strategy ai audit apply' },
  { href: '/personal-branding-application', title: 'Apply for personal branding', text: 'Application for the 6-month authority & personal branding programme.', type: 'Apply', words: 'apply application personal branding authority programme join shoot reels influencer brand myself' },
  { href: '/services', title: 'All services', text: 'AI consulting, personal branding, video ads, LMS, CRM, WhatsApp, websites.', type: 'Page', words: 'services offer what do you do solutions packages' },
  { href: '/pricing', title: 'Pricing', text: 'How we price consulting, programmes and projects.', type: 'Page', words: 'pricing price cost fees rates charges how much package quote' },
  { href: '/about', title: 'About Geniemagnet', text: 'Founded in Erode in 2018 by Janarthanan A.', type: 'Page', words: 'about company founder janarthanan story team who erode history' },
  { href: '/work', title: 'Our work', text: 'Case studies, client results and reels.', type: 'Page', words: 'work portfolio case studies results clients reels videos examples testimonials reviews' },
  { href: '/contact', title: 'Contact', text: 'Phone, email, WhatsApp and office address in Erode.', type: 'Page', words: 'contact phone number email address location office whatsapp call reach map directions' },
  { href: '/blog', title: 'Insights', text: 'Articles on AI, branding, ads and automation.', type: 'Page', words: 'blog articles insights news guides tips learn' },
  { href: '/cancellation-and-refund-policy', title: 'Cancellation & Refund Policy', text: 'Our cancellation and refund terms.', type: 'Policy', words: 'refund cancel cancellation money back return policy' },
  { href: '/privacy-policy', title: 'Privacy Policy', text: 'How we handle your data.', type: 'Policy', words: 'privacy data policy cookies gdpr' },
  { href: '/terms-and-conditions', title: 'Terms & Conditions', text: 'Terms of use and service.', type: 'Policy', words: 'terms conditions tos legal agreement' },
  { href: '/shipping-and-delivery-policy', title: 'Shipping & Delivery Policy', text: 'How services are delivered.', type: 'Policy', words: 'shipping delivery timeline when' },
];

const SYN: Record<string, string> = {
  fb: 'facebook', insta: 'instagram', ig: 'instagram', meta: 'facebook', ad: 'ads', advertising: 'ads', advertisement: 'ads', marketing: 'marketing',
  branding: 'branding', brand: 'branding', influencer: 'branding', videos: 'video',
  automation: 'automation', automate: 'automation', chatbot: 'whatsapp', bot: 'whatsapp', crm: 'crm', lms: 'lms', course: 'lms', courses: 'lms',
  website: 'website', site: 'website', web: 'website', seo: 'website', ai: 'ai', consultant: 'consulting', consultancy: 'consulting',
  tamil: 'tamil', தமிழ்: 'tamil', chennai: 'chennai', kovai: 'coimbatore', cbe: 'coimbatore', madurai: 'madurai', tn: 'tamil nadu',
  price: 'pricing', cost: 'pricing', fees: 'pricing', refund: 'refund', cancel: 'cancellation',
};

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const tokens = (q: string) => norm(q).split(' ').filter((t) => t.length > 1 && !['the', 'and', 'for', 'in', 'of', 'to', 'a', 'my', 'me', 'how', 'what', 'is', 'with', 'agency', 'company', 'best', 'near', 'us', 'page', 'html', 'index', 'www', 'com'].includes(t)).map((t) => SYN[t] || t);

let cache: { at: number; docs: (Hit & { words: string })[] } | null = null;
async function index() {
  if (cache && Date.now() - cache.at < 60_000) return cache.docs;
  const [services, pages, posts] = await Promise.all([safeList<any>('services'), safeList<any>('pages'), getPosts()]);
  const docs = [
    ...STATIC,
    ...services.map((d) => ({ href: `/services/${d.slug}`, title: d.data.title, text: d.data.tagline || d.data.summary || '', type: 'Service', words: [d.slug, d.data.title, d.data.tagline, d.data.keyword, d.data.summary, (d.data.features || []).join(' ')].join(' ') })),
    ...pages.map((d) => ({ href: `/${d.slug}`, title: String(d.data.title || '').replace(/\*/g, ''), text: d.data.intro || '', type: d.data.kind === 'legal' ? 'Policy' : 'Page', words: [d.slug, d.data.title, d.data.keyword, d.data.intro].join(' ') })),
    ...posts.map((d) => ({ href: `/blog/${d.slug}`, title: d.data.title, text: d.data.excerpt || '', type: 'Article', words: [d.slug, d.data.title, d.data.keyword, d.data.excerpt, (d.data.tags || []).join(' ')].join(' ') })),
  ];
  cache = { at: Date.now(), docs };
  return docs;
}

export async function search(q: string, limit = 8): Promise<Hit[]> {
  const ts = tokens(q);
  if (!ts.length) return [];
  const docs = await index();
  return docs
    .map((d) => {
      const w = norm(d.words.replace(/-/g, ' '));
      const title = norm(d.title);
      let score = 0, titleHit = false;
      for (const t of ts) {
        if (title.includes(t)) { score += 3; titleHit = true; }
        else if (w.includes(t)) score += 2;
        else if (t.length > 4 && w.includes(t.slice(0, -1))) score += 1; // plural / partial
      }
      if (ts.every((t) => w.includes(t) || title.includes(t))) score += 2;
      if (d.type === 'Policy' && !ts.some((t) => ['refund', 'cancellation', 'privacy', 'terms', 'shipping', 'delivery', 'policy', 'legal'].includes(t))) score -= 2;
      if (titleHit && d.type === 'Service') score += 1;
      return { href: d.href, title: d.title, text: d.text, type: d.type, score };
    })
    .filter((d) => d.score > 0)
    .sort((a, b) => b.score! - a.score!)
    .slice(0, limit);
}

/** Old or mistyped URLs go to the closest real page. Returns null when nothing is a confident match
 *  (those get a helpful "page removed" screen with a 404, which is what Google needs to drop dead URLs). */
export async function bestRoute(path: string): Promise<string | null> {
  let q = path;
  try { q = decodeURIComponent(path); } catch { /* keep raw */ }
  q = q.replace(/[\/_\-.]+/g, ' ').replace(/\b(html?|php|aspx?)\b/g, '');
  const hits = await search(q, 3);
  const words = tokens(q).length;
  if (hits[0] && hits[0].score! >= Math.max(3, Math.ceil(words * 1.5))) return hits[0].href;
  return null;
}
