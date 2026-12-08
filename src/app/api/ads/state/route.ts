import { NextResponse } from 'next/server';
import { getAdsState } from '@/lib/ads-store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const state = await getAdsState();
  return NextResponse.json(
    { enabled: state.enabled },
    { headers: { 'Cache-Control': 'no-store, max-age=0, must-revalidate' } }
  );
}
