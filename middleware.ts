import { NextRequest, NextResponse } from 'next/server';
import { COOKIE, verifySession } from '@/lib/auth';
import { checkLegacy, GONE_HTML } from '@/lib/legacy';

export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  // ── Dashboard protection ──
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    if (pathname === '/admin/login' || pathname === '/api/admin/login') return NextResponse.next();
    const ok = await verifySession(req.cookies.get(COOKIE)?.value);
    if (ok) return NextResponse.next();
    if (pathname.startsWith('/api/')) return NextResponse.json({ error: 'Sign in again' }, { status: 401 });
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    url.search = `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }
  if (pathname.startsWith('/api/')) return NextResponse.next();

  // ── Old WordPress / hacked URLs: answer 410 Gone so Google drops them ──
  const verdict = checkLegacy(pathname, searchParams);
  if (verdict.gone) {
    return new NextResponse(GONE_HTML, {
      status: 410,
      headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'public, max-age=86400', 'x-gone-reason': verdict.reason || '' },
    });
  }

  return NextResponse.next();
}

export const config = {
  // everything except Next.js internals and our own static images/fonts
  matcher: ['/((?!_next/|uploads/|logo\\.png|logo-sm\\.png|mark\\.png|icon\\.png|apple-icon\\.png|favicon\\.ico|opengraph-image).*)'],
};
