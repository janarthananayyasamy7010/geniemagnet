import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { metaStatus, connectWithToken, disconnectMeta } from '@/lib/metaConfig';
import { getSettings } from '@/lib/site';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({ ...(await metaStatus()), oauthReady: Boolean(process.env.META_APP_ID && process.env.META_APP_SECRET) });
}

/** Manual connection: paste an access token from Graph API Explorer. */
export async function POST(req: Request) {
  const { token } = await req.json().catch(() => ({}));
  if (!token) return NextResponse.json({ error: 'Paste an access token first.' }, { status: 400 });
  try {
    const s = await getSettings();
    const r = await connectWithToken(token, s.instagramHandle);
    revalidatePath('/', 'layout');
    return NextResponse.json(r);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}

export async function DELETE() {
  await disconnectMeta();
  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true });
}
