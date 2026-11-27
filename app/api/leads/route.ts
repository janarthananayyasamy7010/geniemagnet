import { NextResponse } from 'next/server';
import { saveDoc } from '@/lib/store';

const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'local';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: 'Too many submissions. Please wait a minute.' }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const b = await req.json().catch(() => ({}));
  if (b.company_website) return NextResponse.json({ ok: true }); // honeypot
  const clean = (v: unknown, n = 300) => String(v ?? '').trim().slice(0, n);
  const data = {
    name: clean(b.name, 120), email: clean(b.email, 160), phone: clean(b.phone, 40), company: clean(b.company, 160),
    country: clean(b.country, 80), revenue: clean(b.revenue, 80), message: clean(b.message, 4000), source: clean(b.source, 40),
    website: clean(b.website, 300),
    stage: 'New', notes: '',
  } as Record<string, any>;
  // personal-branding applications: keep answers and score fit
  if (b.answers && typeof b.answers === 'object') {
    const ans: Record<string, string> = {};
    for (const [k, v] of Object.entries(b.answers).slice(0, 12)) ans[clean(k, 40)] = clean(v, 120);
    let score = 0;
    if (/5–10|Above ₹10/.test(ans.investment || '')) score += 3; else if (/2–5/.test(ans.investment || '')) score += 1;
    if (ans.shoot === 'Yes') score += 2;
    if (/comfortable/i.test(ans.camera || '') && !/^Not/.test(ans.camera || '')) score += 1;
    if (/^Yes/.test(ans.commit || '')) score += 2;
    if (/3–10|More than 10/.test(ans.experience || '')) score += 1;
    data.answers = ans;
    data.fitScore = score;
    data.stage = score >= 7 ? 'Qualified' : 'New';
  }
  if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email)) return NextResponse.json({ error: 'Please add your name and a valid email.' }, { status: 400 });
  try {
    await saveDoc({ collection: 'leads', slug: `lead-${now}-${Math.random().toString(36).slice(2, 6)}`, data, status: 'published' });
  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: 'Could not save your enquiry. Please email us instead.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true, fit: (data.fitScore || 0) >= 7 });
}
