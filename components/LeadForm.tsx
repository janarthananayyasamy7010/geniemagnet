'use client';
import { useState } from 'react';

export default function LeadForm({ source = 'contact', compact = false, cta = 'Send enquiry' }: { source?: string; compact?: boolean; cta?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [err, setErr] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await fetch('/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...body, source }) });
    if (r.ok) setState('done');
    else { setErr((await r.json().catch(() => ({}))).error || 'Could not send. Please try WhatsApp or email.'); setState('error'); }
  }
  if (state === 'done')
    return (
      <div className="rounded-2xl border border-line bg-white p-8">
        <p className="h3">Thank you — we have your details.</p>
        <p className="mt-3 text-muted">A consultant reviews every application personally. Expect a reply within one working day.</p>
      </div>
    );
  return (
    <form onSubmit={submit} className="grid gap-4">
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="field"><label htmlFor="lf-name">Name</label><input id="lf-name" name="name" required className="input" autoComplete="name" /></div>
        <div className="field"><label htmlFor="lf-email">Email</label><input id="lf-email" name="email" type="email" required className="input" autoComplete="email" /></div>
        <div className="field"><label htmlFor="lf-phone">Phone / WhatsApp</label><input id="lf-phone" name="phone" className="input" autoComplete="tel" /></div>
        <div className="field"><label htmlFor="lf-co">Company or brand</label><input id="lf-co" name="company" className="input" autoComplete="organization" /></div>
      </div>
      {!compact && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="field"><label htmlFor="lf-country">Country</label><input id="lf-country" name="country" className="input" autoComplete="country-name" /></div>
          <div className="field">
            <label htmlFor="lf-rev">Annual revenue</label>
            <select id="lf-rev" name="revenue" className="input">
              <option value="">Select</option>
              <option>Under ₹50 lakh / $60k</option>
              <option>₹50 lakh – ₹2 Cr / $60k–250k</option>
              <option>₹2 Cr – ₹10 Cr / $250k–1.2M</option>
              <option>Above ₹10 Cr / $1.2M+</option>
            </select>
          </div>
        </div>
      )}
      <div className="field"><label htmlFor="lf-msg">What would you like to change in your business?</label><textarea id="lf-msg" name="message" className="input" rows={4} /></div>
      {state === 'error' && <p className="text-red text-sm" role="alert">{err}</p>}
      <button className="btn btn-ink justify-self-start" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : cta}</button>
    </form>
  );
}
