'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';

function Login() {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const next = useSearchParams().get('next') || '/admin';
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr('');
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: pw }) });
    if (r.ok) location.href = next.startsWith('/admin') ? next : '/admin';
    else { setErr((await r.json()).error); setBusy(false); }
  }
  return (
    <main className="min-h-screen grid place-items-center p-6">
      <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-3xl p-8 shadow-[0_30px_60px_-30px_rgba(11,27,46,.35)] border border-line">
        <Image src="/logo-sm.png" alt="Geniemagnet" width={150} height={64} className="h-12 w-auto" />
        <h1 className="font-serif text-3xl mt-8">Dashboard</h1>
        <p className="text-sm text-muted mt-2">Sign in to edit the website, blog and social calendar.</p>
        <label htmlFor="pw" className="block text-sm font-semibold mt-8 mb-2">Password</label>
        <input id="pw" type="password" autoFocus value={pw} onChange={(e) => setPw(e.target.value)} className="input" autoComplete="current-password" />
        {err && <p className="text-red text-sm mt-3" role="alert">{err}</p>}
        <button className="btn btn-ink w-full mt-6" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </main>
  );
}
export default function Page() { return <Suspense><Login /></Suspense>; }
