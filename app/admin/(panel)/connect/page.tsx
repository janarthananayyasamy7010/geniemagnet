'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PageHead, toast } from '@/components/admin/Shell';
import { inputCls } from '@/components/admin/Fields';
import { fmtDate } from '@/components/admin/api';

type St = { instagram: boolean; facebook: boolean; igUsername?: string; pageName?: string; source?: string; connectedAt?: string; oauthReady: boolean };

function Connect() {
  const q = useSearchParams();
  const [st, setSt] = useState<St | null>(null);
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [origin, setOrigin] = useState('https://geniemagnet.com');
  useEffect(() => setOrigin(location.origin), []);
  const load = () => fetch('/api/admin/meta', { cache: 'no-store' }).then((r) => r.json()).then(setSt);
  useEffect(() => {
    load();
    if (q.get('connected') !== null) toast(`Connected${q.get('connected') ? ' @' + q.get('connected') : ''}`);
    if (q.get('error')) toast(q.get('error')!, 'error');
  }, [q]);
  async function manual() {
    setBusy(true);
    const r = await fetch('/api/admin/meta', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token }) });
    const j = await r.json();
    if (r.ok) { toast(`Connected @${j.igUsername}`); setToken(''); load(); } else toast(j.error, 'error');
    setBusy(false);
  }
  async function disconnect() {
    if (!confirm('Disconnect Instagram and Facebook? Reels will stop loading and auto-posting will pause.')) return;
    await fetch('/api/admin/meta', { method: 'DELETE' }); toast('Disconnected'); load();
  }
  const connected = st?.instagram;
  return (
    <>
      <PageHead title="Connect Instagram" sub="One connection powers two things: your latest @genie_magnet reels on the website, and automatic posting from the social calendar to Instagram and Facebook." />
      <div className="px-5 lg:px-10 pb-20 grid gap-6 max-w-3xl">
        <section className="bg-white rounded-2xl border border-line p-6 lg:p-8">
          {!st ? <p className="text-muted">Checking…</p> : connected ? (
            <div className="flex flex-wrap items-center gap-5">
              <span className="size-12 rounded-full grid place-items-center text-white text-xl" style={{ background: 'linear-gradient(45deg,#f9ce34,#ee2a7b,#6228d7)' }} aria-hidden>✓</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-lg">Connected to @{st.igUsername || 'Instagram'}</p>
                <p className="text-sm text-muted">{st.pageName ? `Facebook Page: ${st.pageName}. ` : ''}{st.source === 'env' ? 'Set through hosting environment variables.' : st.connectedAt ? `Connected ${fmtDate(st.connectedAt)}.` : ''}</p>
              </div>
              {st.source !== 'env' && <button onClick={disconnect} className="btn btn-line !min-h-[42px] text-sm">Disconnect</button>}
            </div>
          ) : (
            <div className="grid gap-4">
              <p className="font-semibold text-lg">Not connected yet</p>
              <p className="text-sm text-muted">Until you connect, the website shows a button that opens your Instagram page.</p>
              <a href="/api/admin/meta/connect" className={`btn w-fit ${st.oauthReady ? '' : 'pointer-events-none opacity-50'}`} style={{ background: '#1877F2', color: 'white' }} aria-disabled={!st.oauthReady}>
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z" /></svg>
                Connect with Facebook
              </a>
              {!st.oauthReady && <p className="text-[13px] text-amber-700">This button turns on after the one-time setup below.</p>}
            </div>
          )}
        </section>

        {!connected && (
          <>
            <section className="bg-white rounded-2xl border border-line p-6 lg:p-8">
              <h2 className="font-semibold">One-time setup for the Connect button</h2>
              <ol className="mt-4 grid gap-3 text-[14px] list-decimal pl-5">
                <li>In the Instagram app: <b>Settings → Account type → Switch to Professional (Business)</b>, and link @genie_magnet to your Facebook Page.</li>
                <li>Go to <a className="text-blue underline" href="https://developers.facebook.com/apps" target="_blank" rel="noopener noreferrer">developers.facebook.com/apps</a> → <b>Create app</b> → type <b>Business</b>.</li>
                <li>Add the products <b>Facebook Login for Business</b> and <b>Instagram Graph API</b>.</li>
                <li>In Facebook Login → Settings, add this redirect URL: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-[12px] break-all">{origin}/api/admin/meta/callback</code></li>
                <li>From <b>App settings → Basic</b>, copy the <b>App ID</b> and <b>App secret</b> into Vercel as <code className="bg-slate-100 px-1 rounded">META_APP_ID</code> and <code className="bg-slate-100 px-1 rounded">META_APP_SECRET</code>, then redeploy.</li>
                <li>Come back here and click <b>Connect with Facebook</b>.</li>
              </ol>
              <p className="text-[13px] text-muted mt-4">As the app owner you can connect your own accounts straight away — no Meta app review is needed for that.</p>
            </section>

            <section className="bg-white rounded-2xl border border-line p-6 lg:p-8">
              <h2 className="font-semibold">Or paste an access token</h2>
              <p className="text-sm text-muted mt-1">Generate one in Meta’s <a className="text-blue underline" href="https://developers.facebook.com/tools/explorer/" target="_blank" rel="noopener noreferrer">Graph API Explorer</a> with the permissions instagram_basic, instagram_content_publish, pages_show_list, pages_read_engagement and pages_manage_posts.</p>
              <textarea value={token} onChange={(e) => setToken(e.target.value)} rows={3} className={inputCls + ' mt-4 font-mono text-[12px]'} placeholder="EAAG…" aria-label="Access token" />
              <button onClick={manual} disabled={busy || !token.trim()} className="btn btn-ink !min-h-[42px] text-sm mt-3">{busy ? 'Connecting…' : 'Connect with token'}</button>
            </section>
          </>
        )}
      </div>
    </>
  );
}
export default function Page() { return <Suspense><Connect /></Suspense>; }
