import { NextResponse } from 'next/server';
import { clearAdsSession } from '@/lib/ads-auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST() {
  await clearAdsSession();
  return NextResponse.json({ ok: true });
}
