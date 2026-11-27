import { NextResponse } from 'next/server';
import { adminPassword, createSession, COOKIE } from '@/lib/auth';
import { timingSafeEqual } from 'crypto';

export async function POST(req: Request) {
  const { password } = await req.json().catch(() => ({}));
  const real = adminPassword();
  if (!real) return NextResponse.json({ error: 'Set ADMIN_PASSWORD in your hosting environment variables first.' }, { status: 500 });
  const a = Buffer.from(String(password || '')), b = Buffer.from(real);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: 'That password is not correct.' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await createSession(), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 14 });
  return res;
}
