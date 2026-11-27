import { NextResponse } from 'next/server';

const SCOPES = ['pages_show_list', 'pages_read_engagement', 'pages_manage_posts', 'instagram_basic', 'instagram_content_publish', 'business_management'];

/** Starts "Connect with Facebook" — sends the user to Meta's login and permission screen. */
export async function GET(req: Request) {
  const appId = process.env.META_APP_ID;
  const origin = new URL(req.url).origin;
  if (!appId || !process.env.META_APP_SECRET) return NextResponse.redirect(`${origin}/admin/connect?error=${encodeURIComponent('Add META_APP_ID and META_APP_SECRET first (see the steps on this page).')}`);
  const state = crypto.randomUUID();
  const v = process.env.META_GRAPH_VERSION || 'v23.0';
  const url = new URL(`https://www.facebook.com/${v}/dialog/oauth`);
  url.searchParams.set('client_id', appId);
  url.searchParams.set('redirect_uri', `${origin}/api/admin/meta/callback`);
  url.searchParams.set('scope', SCOPES.join(','));
  url.searchParams.set('state', state);
  url.searchParams.set('response_type', 'code');
  const res = NextResponse.redirect(url.toString());
  res.cookies.set('gm_meta_state', state, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 600 });
  return res;
}
