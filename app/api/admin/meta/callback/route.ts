import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectWithToken, GRAPH } from '@/lib/metaConfig';
import { getSettings } from '@/lib/site';

export async function GET(req: NextRequest) {
  const u = new URL(req.url);
  const back = (q: string) => NextResponse.redirect(`${u.origin}/admin/connect?${q}`);
  if (u.searchParams.get('error')) return back(`error=${encodeURIComponent(u.searchParams.get('error_description') || 'Connection was cancelled.')}`);
  const code = u.searchParams.get('code');
  if (!code || u.searchParams.get('state') !== req.cookies.get('gm_meta_state')?.value) return back(`error=${encodeURIComponent('The connection expired. Please click Connect again.')}`);
  try {
    const r = await fetch(`${GRAPH}/oauth/access_token?client_id=${process.env.META_APP_ID}&client_secret=${process.env.META_APP_SECRET}&redirect_uri=${encodeURIComponent(`${u.origin}/api/admin/meta/callback`)}&code=${code}`).then((r) => r.json());
    if (!r.access_token) throw new Error(r.error?.message || 'Meta did not return an access token.');
    const s = await getSettings();
    const done = await connectWithToken(r.access_token, s.instagramHandle);
    revalidatePath('/', 'layout');
    const res = back(`connected=${encodeURIComponent(done.igUsername || '')}`);
    res.cookies.delete('gm_meta_state');
    return res;
  } catch (e: any) {
    return back(`error=${encodeURIComponent(e.message)}`);
  }
}
