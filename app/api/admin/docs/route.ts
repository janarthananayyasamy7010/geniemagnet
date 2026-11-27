import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { listDocs, saveDoc, deleteDoc, getById, usingSupabase } from '@/lib/store';
import { metaStatus } from '@/lib/metaConfig';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const u = new URL(req.url);
  const c = u.searchParams.get('collection');
  const id = u.searchParams.get('id');
  try {
    if (id) return NextResponse.json(await getById(id));
    if (c === '__status') return NextResponse.json({ usingSupabase, meta: await metaStatus(), ai: Boolean(process.env.ANTHROPIC_API_KEY) });
    if (!c || c === 'system') return NextResponse.json({ error: 'collection required' }, { status: 400 });
    return NextResponse.json(await listDocs(c));
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const items = Array.isArray(body) ? body : [body];
    const out = [];
    for (const it of items) out.push(await saveDoc({ ...it, data: { ...(it.data || {}), userEdited: true } }));
    revalidatePath('/', 'layout');
    return NextResponse.json(Array.isArray(body) ? out : out[0]);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
  try {
    await deleteDoc(id);
    revalidatePath('/', 'layout');
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
