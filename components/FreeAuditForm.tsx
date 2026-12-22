'use client';
import { useState } from 'react';

export default function FreeAuditForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [err, setErr] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    setErr('');
    const f = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const params = new URLSearchParams(window.location.search);
    const utm = ['utm_source', 'utm_medium', 'utm_campaign']
      .map((k) => (params.get(k) ? `${k}=${params.get(k)}` : ''))
      .filter(Boolean)
      .join(' ');
    const handle = (f.instagram || '').trim().replace(/^@/, '');
    const body = {
      name: f.name,
      email: f.email,
      phone: f.phone,
      company: f.niche,
      website: handle ? `https://instagram.com/${handle}` : '',
      revenue: f.revenue,
      message: `Free brand audit request. Biggest bottleneck: ${f.bottleneck || ''}${utm ? `\nSource: ${utm}` : ''}`,
      source: 'free-brand-audit',
      company_website: f.company_website,
    };
    try {
      const r = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (r.ok) setState('done');
      else {
        setErr((await r.json().catch(() => ({}))).error || 'Could not send. Please try WhatsApp instead.');
        setState('error');
      }
    } catch {
      setErr('Could not send. Please try WhatsApp instead.');
      setState('error');
    }
  }

  if (state === 'done')
    return (
      <div className="rounded-2xl border border-line bg-white p-8">
        <p className="h3">Request received — thank you.</p>
        <p className="mt-3 text-muted">
          We will review your Instagram profile and reply on WhatsApp within two working days with your audit
          findings and the first fixes we recommend. Please keep an eye on WhatsApp from our team.
        </p>
      </div>
    );

  return (
    <form onSubmit={submit} className="grid gap-4">
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="field">
          <label htmlFor="fa-name">Your name *</label>
          <input id="fa-name" name="name" required className="input" autoComplete="name" placeholder="Your full name" />
        </div>
        <div className="field">
          <label htmlFor="fa-phone">WhatsApp number *</label>
          <input id="fa-phone" name="phone" required className="input" autoComplete="tel" inputMode="tel" placeholder="+91 …" />
        </div>
        <div className="field">
          <label htmlFor="fa-email">Email *</label>
          <input id="fa-email" name="email" type="email" required className="input" autoComplete="email" placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="fa-ig">Instagram handle *</label>
          <input id="fa-ig" name="instagram" required className="input" placeholder="@yourhandle" />
        </div>
        <div className="field">
          <label htmlFor="fa-niche">What do you coach? *</label>
          <input id="fa-niche" name="niche" required className="input" placeholder="e.g. business, fitness, spoken English" />
        </div>
        <div className="field">
          <label htmlFor="fa-rev">Monthly revenue *</label>
          <select id="fa-rev" name="revenue" required className="input" defaultValue="">
            <option value="" disabled>Select a range</option>
            <option>Pre-revenue</option>
            <option>Under ₹1 lakh / month</option>
            <option>₹1–5 lakh / month</option>
            <option>₹5–10 lakh / month</option>
            <option>Above ₹10 lakh / month</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="fa-bottleneck">What is your biggest enquiry bottleneck right now? *</label>
        <textarea
          id="fa-bottleneck"
          name="bottleneck"
          required
          className="input"
          rows={4}
          placeholder="e.g. Views are coming, but nobody DMs. Or: enquiries come, but they don't convert."
        />
      </div>
      {state === 'error' && <p className="text-red text-sm" role="alert">{err}</p>}
      <button className="btn btn-gold justify-self-start" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Get my free brand audit'}
      </button>
      <p className="text-sm text-muted">
        Free, no payment and no obligation. We reply on WhatsApp within two working days. Your details are used
        only to prepare and send your audit.
      </p>
    </form>
  );
}
