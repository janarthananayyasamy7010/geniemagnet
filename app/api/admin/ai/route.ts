import { NextResponse } from 'next/server';

export const maxDuration = 60;

const BRAND = `You write for Geniemagnet, an AI consulting and growth firm from Erode, India (founded 2018 by Janarthanan A.).
Services: AI consulting & business automation (flagship), authority marketing & personal branding for coaches, consultants, CEOs and founders, Meta ads powered by in-house video production, LMS for coaches, CRM & WhatsApp automation, websites for MSMEs.
Voice: confident, elite, plain English, short sentences, no hype, no emojis in articles. Serves India and international clients.
Internal links available: /services/ai-consulting, /services/authority-marketing-personal-branding, /services/meta-ads-creative-production, /services/lms-for-coaches, /services/crm-whatsapp-automation, /services/website-development-msme, /consultation, /contact.`;

async function claude(system: string, user: string, maxTokens = 4000) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error('Add ANTHROPIC_API_KEY in your hosting environment variables to use the AI assistant.');
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: process.env.AI_MODEL || 'claude-sonnet-5-5', max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error?.message || 'AI request failed');
  return j.content?.map((c: any) => c.text || '').join('') as string;
}

function json(text: string) {
  const m = text.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
  if (!m) throw new Error('The AI reply could not be read. Try again.');
  return JSON.parse(m[0]);
}

export async function POST(req: Request) {
  const b = await req.json();
  try {
    if (b.action === 'seo') {
      const out = await claude(
        BRAND + '\nYou are a senior SEO editor. Reply with JSON only.',
        `Improve this blog post for Google ranking and readability while keeping the author's meaning and voice.
Focus keyword: "${b.keyword || '(none — propose one)'}"
Current title: ${b.title}
Current meta description: ${b.seoDescription || ''}
Failing checks: ${(b.failing || []).join('; ')}

POST (markdown):
${b.content}

Return JSON: {"keyword": string, "seoTitle": string (≤60 chars, keyword near start), "seoDescription": string (140–158 chars, includes keyword and a benefit), "slug": string, "excerpt": string (≤200 chars), "suggestions": string[] (5–8 specific, actionable edits), "content": string (the full corrected markdown: fix grammar and spelling, keyword in first paragraph and one H2, H2 sections, short paragraphs, 2+ internal links, add an FAQ section with 3 questions at the end if missing)}`,
        8000
      );
      return NextResponse.json(json(out));
    }
    if (b.action === 'draft') {
      const out = await claude(
        BRAND + '\nYou are an expert content strategist. Reply with JSON only.',
        `Write an SEO blog post from these instructions:\n${b.instructions}\nFocus keyword: ${b.keyword || 'choose the best one'}\nLength: 1,200–1,600 words, markdown with ## headings, short paragraphs, practical steps, 2–3 internal links, FAQ section at the end.\nReturn JSON: {"title", "keyword", "seoTitle", "seoDescription", "slug", "excerpt", "content"}`,
        8000
      );
      return NextResponse.json(json(out));
    }
    if (b.action === 'social') {
      const out = await claude(
        BRAND + '\nYou are a social media strategist for Instagram, Facebook and LinkedIn. Reply with JSON only.',
        `Create ${Math.min(Number(b.count) || 10, 30)} social posts. Brief: ${b.brief || 'mix of AI consulting, personal branding, Meta ads, systems and MSME content'}.
Return a JSON array of {"title": hook (≤60 chars), "pillar": one of ai|brand|ads|sys|msme, "format": one of Reel|Carousel|Single image|Story|Text post, "platforms": array from [Instagram, Facebook, LinkedIn, YouTube], "caption": 40–120 words with line breaks and a call to action, "hashtags": 4–6 hashtags as one string, "notes": shooting or design notes}`,
        8000
      );
      return NextResponse.json(json(out));
    }
    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
