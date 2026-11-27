import { NextResponse } from 'next/server';
import { getById, saveDoc } from '@/lib/store';
import { publishSocial } from '@/lib/meta';

export const maxDuration = 60;

export async function POST(req: Request) {
  const { id } = await req.json();
  const d = await getById(id);
  if (!d) return NextResponse.json({ error: 'Post not found' }, { status: 404 });
  const r = await publishSocial(d.data);
  const saved = await saveDoc({ ...d, data: { ...d.data, log: [...(d.data.log || []), ...r.log] }, status: r.ok ? 'published' : d.status });
  return NextResponse.json({ ...r, doc: saved });
}
