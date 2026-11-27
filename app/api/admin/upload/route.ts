import { NextResponse } from 'next/server';
import { uploadFile } from '@/lib/store';

export async function POST(req: Request) {
  const f = (await req.formData()).get('file');
  if (!(f instanceof File)) return NextResponse.json({ error: 'No file' }, { status: 400 });
  if (f.size > 50 * 1024 * 1024) return NextResponse.json({ error: 'Files must be under 50 MB.' }, { status: 400 });
  try {
    return NextResponse.json({ url: await uploadFile(f) });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
