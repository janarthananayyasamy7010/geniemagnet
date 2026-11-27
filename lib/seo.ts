// Shared (client + server) on-page SEO analyser — Yoast-style checks.
export type Check = { id: string; label: string; status: 'good' | 'ok' | 'bad'; tip: string; weight: number };
export type SeoInput = {
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  slug: string;
  keyword: string;
  content: string; // markdown
  excerpt?: string;
  cover?: string;
  siteHost?: string;
};

const strip = (md: string) =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const norm = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();

function countOccurrences(text: string, phrase: string) {
  if (!phrase) return 0;
  const t = ` ${norm(text)} `;
  const p = ` ${norm(phrase)} `;
  let n = 0, i = 0;
  while ((i = t.indexOf(p, i)) !== -1) { n++; i += p.length - 1; }
  return n;
}

function syllables(word: string) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (w.length <= 3) return 1;
  const m = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, '').match(/[aeiouy]{1,2}/g);
  return Math.max(1, m ? m.length : 1);
}

export function readability(text: string) {
  const sentences = text.split(/[.!?]+\s/).filter((s) => s.trim().split(/\s+/).length > 2);
  const words = text.split(/\s+/).filter(Boolean);
  if (!words.length || !sentences.length) return { flesch: 0, avgSentence: 0, longSentencesPct: 0 };
  const syl = words.reduce((a, w) => a + syllables(w), 0);
  const avgSentence = words.length / sentences.length;
  const flesch = 206.835 - 1.015 * avgSentence - 84.6 * (syl / words.length);
  const longSentencesPct = (sentences.filter((s) => s.split(/\s+/).length > 20).length / sentences.length) * 100;
  return { flesch: Math.round(flesch), avgSentence: Math.round(avgSentence * 10) / 10, longSentencesPct: Math.round(longSentencesPct) };
}

export function analyzeSeo(i: SeoInput) {
  const kw = i.keyword.trim();
  const title = (i.seoTitle || i.title || '').trim();
  const desc = (i.seoDescription || i.excerpt || '').trim();
  const text = strip(i.content);
  const words = text.split(/\s+/).filter(Boolean);
  const wc = words.length;
  const first = strip(i.content.split(/\n\s*\n/).find((p) => p.trim() && !p.trim().startsWith('#')) || '');
  const headings = [...i.content.matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => m[1]);
  const links = [...i.content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]).filter((u) => !u.startsWith('#'));
  const internal = links.filter((u) => u.startsWith('/') || (i.siteHost && u.includes(i.siteHost)));
  const external = links.filter((u) => /^https?:\/\//.test(u) && !(i.siteHost && u.includes(i.siteHost)));
  const images = [...i.content.matchAll(/!\[([^\]]*)\]\([^)]+\)/g)];
  const imagesNoAlt = images.filter((m) => !m[1].trim()).length;
  const kwCount = countOccurrences(text, kw);
  const kwWords = kw ? kw.split(/\s+/).length : 1;
  const density = wc ? ((kwCount * kwWords) / wc) * 100 : 0;
  const read = readability(text);
  const longParas = i.content.split(/\n\s*\n/).filter((p) => !p.trim().startsWith('#') && p.split(/\s+/).length > 150).length;

  const c: Check[] = [];
  const add = (id: string, label: string, status: Check['status'], tip: string, weight = 1) => c.push({ id, label, status, tip, weight });

  add('kw', 'Focus keyword is set', kw ? 'good' : 'bad', kw ? `Optimising for “${kw}”.` : 'Add the main phrase people type into Google to find this post.', 2);
  if (kw) {
    const inTitle = norm(title).includes(norm(kw));
    const startsTitle = norm(title).startsWith(norm(kw));
    add('kwTitle', 'Keyword in SEO title', inTitle ? 'good' : 'bad', inTitle ? (startsTitle ? 'Keyword leads the title. Great.' : 'Present. Moving it closer to the start can help.') : 'Put the focus keyword in the SEO title, ideally near the start.', 2);
    add('kwDesc', 'Keyword in meta description', norm(desc).includes(norm(kw)) ? 'good' : 'bad', 'Google bolds matching words in the snippet, which lifts clicks.', 1);
    const slugOk = norm(i.slug.replace(/-/g, ' ')).includes(norm(kw).split(' ').slice(0, 3).join(' '));
    add('kwSlug', 'Keyword in URL', slugOk ? 'good' : 'ok', slugOk ? 'URL contains the keyword.' : 'Use the keyword in the slug, e.g. /blog/' + norm(kw).replace(/\s/g, '-'), 1);
    add('kwIntro', 'Keyword in first paragraph', norm(first).includes(norm(kw)) ? 'good' : 'bad', 'Mention the keyword in the opening paragraph so readers and Google know the topic immediately.', 2);
    const inH = headings.some((h) => norm(h).includes(norm(kw)) || norm(kw).split(' ').filter((w) => w.length > 3).every((w) => norm(h).includes(w)));
    add('kwHead', 'Keyword in a subheading', inH ? 'good' : 'ok', 'Use the keyword (or a close variant) in at least one H2/H3.', 1);
    const dStatus = density >= 0.5 && density <= 2.5 ? 'good' : density > 2.5 ? 'bad' : 'ok';
    add('density', `Keyword density ${density.toFixed(1)}% (${kwCount}×)`, dStatus, dStatus === 'good' ? 'Natural keyword usage.' : density > 2.5 ? 'Looks like keyword stuffing. Use synonyms instead.' : 'Use the keyword a few more times naturally (aim 0.5–2.5%).', 1);
  }
  const tl = title.length;
  add('titleLen', `SEO title length ${tl} chars`, tl >= 35 && tl <= 60 ? 'good' : tl > 0 && tl <= 70 ? 'ok' : 'bad', 'Aim for 35–60 characters so the whole title shows in Google.', 1);
  const dl = desc.length;
  add('descLen', `Meta description ${dl} chars`, dl >= 120 && dl <= 160 ? 'good' : dl >= 70 && dl <= 175 ? 'ok' : 'bad', 'Aim for 120–160 characters with a clear benefit and call to action.', 1);
  add('length', `${wc} words`, wc >= 1200 ? 'good' : wc >= 700 ? 'ok' : 'bad', wc >= 1200 ? 'In-depth content tends to rank better.' : 'Ranking articles usually run 1,000–2,000 words. Add examples, steps or FAQs.', 2);
  add('headings', `${headings.length} subheadings`, headings.length >= 3 ? 'good' : headings.length >= 1 ? 'ok' : 'bad', 'Break the article into scannable H2 sections every 200–300 words.', 1);
  add('internal', `${internal.length} internal links`, internal.length >= 2 ? 'good' : internal.length === 1 ? 'ok' : 'bad', 'Link to your service pages and related posts, e.g. [AI consulting](/services/ai-consulting).', 1);
  add('external', `${external.length} outbound links`, external.length >= 1 ? 'good' : 'ok', 'Cite one or two trustworthy external sources to support your claims.', 0.5);
  add('images', images.length ? `${images.length} images, ${imagesNoAlt} without alt text` : 'No images in content', images.length && !imagesNoAlt ? 'good' : images.length ? 'bad' : 'ok', 'Add at least one image with descriptive alt text: ![alt text](url).', 0.5);
  add('cover', 'Featured image', i.cover ? 'good' : 'ok', 'A cover image is used for social shares and Google Discover.', 0.5);
  add('flesch', `Readability score ${read.flesch}`, read.flesch >= 55 ? 'good' : read.flesch >= 40 ? 'ok' : 'bad', 'Shorter sentences and simpler words make the article easier to read. Aim for 55+.', 1);
  add('sentences', `${read.longSentencesPct}% long sentences`, read.longSentencesPct <= 25 ? 'good' : read.longSentencesPct <= 35 ? 'ok' : 'bad', 'Keep sentences over 20 words below 25% of the text.', 0.5);
  add('paras', longParas ? `${longParas} very long paragraphs` : 'Paragraph length', longParas ? 'ok' : 'good', 'Split paragraphs over 150 words — most readers are on mobile.', 0.5);

  const total = c.reduce((a, x) => a + x.weight, 0);
  const got = c.reduce((a, x) => a + x.weight * (x.status === 'good' ? 1 : x.status === 'ok' ? 0.5 : 0), 0);
  const score = Math.round((got / total) * 100);
  return { score, checks: c, wordCount: wc, readability: read, density };
}

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
