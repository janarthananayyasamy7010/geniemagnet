import { SignJWT, jwtVerify } from 'jose';

export const COOKIE = 'gm_admin';
const secret = () =>
  new TextEncoder().encode(process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || 'dev-only-secret-change-me-please-32chars');

export function adminPassword(): string | null {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  return process.env.NODE_ENV === 'production' ? null : 'geniemagnet';
}

export async function createSession() {
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('14d')
    .sign(secret());
}

export async function verifySession(token?: string | null) {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.role === 'admin';
  } catch {
    return false;
  }
}
