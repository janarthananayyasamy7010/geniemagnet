import { NextResponse } from 'next/server';
import { search } from '@/lib/search';

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get('q') || '').slice(0, 120);
  return NextResponse.json(await search(q));
}
