'use client';
import { useState } from 'react';

const Q: { name: string; label: string; options: string[] }[] = [
  { name: 'profession', label: 'What best describes you?', options: ['Doctor / clinic or hospital founder', 'Coach / trainer', 'Consultant / CA / lawyer', 'Founder / CEO', 'Real-estate or business leader', 'Educator', 'Other'] },
  { name: 'experience', label: 'How long have you been in practice or business?', options: ['Less than 3 years', '3–10 years', 'More than 10 years'] },
  { name: 'language', label: 'Which language should your content be in?', options: ['Tamil', 'English', 'Both'] },
  { name: 'shoot', label: 'Can you give one shoot day every month?', options: ['Yes', 'Not sure yet', 'No'] },
  { name: 'camera', label: 'How comfortable are you on camera?', options: ['Very comfortable', 'Comfortable with guidance', 'Not comfortable'] },
  { name: 'commit', label: 'Are you ready to commit for six months?', options: ['Yes, fully', 'I would like to discuss', 'No'] },
  { name: 'investment', label: 'What are you prepared to invest in your personal brand over six months?', options: ['Under ₹2 lakh', '₹2–5 lakh', '₹5–10 lakh', 'Above ₹10 lakh'] },
];

export default function BrandingApplication() {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [fit, setFit] = useState(false);
  const [err, setErr] = useState('');
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Record<string, string>>({});
  const total = Q.length + 1;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const f = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await fetch('/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...f, answers: a, source: 'branding' }) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { setFit(!!j.fit); setState('done'); }
    else { setErr(j.error || 'Could not send. Please WhatsApp or email us.'); setState('error'); }
  }

  if (state === 'done')
    return (
      <div className="rounded-[28px] bg-white border border-line p-8 lg:p-10">
        <p className="h3">{fit ? 'Thank you — you look like a strong fit.' : 'Thank you for applying.'}</p>
        <p className="mt-3 text-muted">{fit ? 'Our team will reach you on WhatsApp within one working day to schedule a fit call.' : 'We review every application personally and will get back to you by email within a few working days.'}</p>
      </div>
    );

  const q = Q[step];
  return (
    <form onSubmit={submit} className="rounded-[28px] bg-white border border-line p-6 lg:p-10">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>Step {Math.min(step + 1, total)} of {total}</span>
        {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="font-semibold text-ink">Back</button>}
      </div>
      <div className="mt-3 h-1.5 rounded-full bg-mist overflow-hidden"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%`, background: 'linear-gradient(90deg, var(--blue), var(--gold))' }} /></div>

      {q ? (
        <fieldset key={q.name} className="mt-8 method-card">
          <legend className="font-serif text-2xl lg:text-3xl">{q.label}</legend>
          <div className="mt-6 grid gap-3">
            {q.options.map((o) => (
              <button type="button" key={o} onClick={() => { setA({ ...a, [q.name]: o }); setStep(step + 1); }}
                className={`text-left rounded-2xl border px-5 py-4 font-semibold transition-colors ${a[q.name] === o ? 'border-blue bg-mist' : 'border-line hover:border-ink/40'}`}>
                {o}
              </button>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="mt-8 grid gap-4 method-card">
          <p className="font-serif text-2xl lg:text-3xl">Last step — how do we reach you?</p>
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="field"><label htmlFor="ba-name">Full name</label><input id="ba-name" name="name" required className="input" autoComplete="name" /></div>
            <div className="field"><label htmlFor="ba-email">Email</label><input id="ba-email" name="email" type="email" required className="input" autoComplete="email" /></div>
            <div className="field"><label htmlFor="ba-phone">WhatsApp number</label><input id="ba-phone" name="phone" required className="input" autoComplete="tel" /></div>
            <div className="field"><label htmlFor="ba-city">City & country</label><input id="ba-city" name="country" className="input" placeholder="Chennai, India" /></div>
          </div>
          <div className="field"><label htmlFor="ba-co">Practice, company or brand</label><input id="ba-co" name="company" className="input" /></div>
          <div className="field"><label htmlFor="ba-link">Instagram or LinkedIn link</label><input id="ba-link" name="website" className="input" placeholder="https://instagram.com/…" /></div>
          <div className="field"><label htmlFor="ba-msg">What do you want to be known for?</label><textarea id="ba-msg" name="message" className="input" rows={3} /></div>
          {state === 'error' && <p className="text-red text-sm" role="alert">{err}</p>}
          <button className="btn btn-gold justify-self-start" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Submit application'}</button>
        </div>
      )}
    </form>
  );
}
