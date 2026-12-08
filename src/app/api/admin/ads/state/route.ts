import { NextResponse } from 'next/server';
import { verifyAdsSession } from '@/lib/ads-auth';
import { getAdsStateResult, setAdsState } from '@/lib/ads-store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await verifyAdsSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const result = await getAdsStateResult();
  if (!result.available) {
    return NextResponse.json(
      { error: 'Ad state unavailable' },
      {
        status: 503,
        headers: { 'Cache-Control': 'no-store, max-age=0, must-revalidate' },
      }
    );
  }

  return NextResponse.json(result.state, {
    headers: { 'Cache-Control': 'no-store, max-age=0, must-revalidate' },
  });
}

export async function POST(request: Request) {
  if (!(await verifyAdsSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null || typeof (body as { enabled?: unknown }).enabled !== 'boolean') {
    return NextResponse.json({ error: 'enabled must be a boolean' }, { status: 400 });
  }

  try {
    const state = await setAdsState((body as { enabled: boolean }).enabled);
    return NextResponse.json(state, {
      headers: { 'Cache-Control': 'no-store, max-age=0, must-revalidate' },
    });
  } catch (error) {
    console.error('ads-state: failed to update', error);
    return NextResponse.json({ error: 'Unable to update ad state' }, { status: 500 });
  }
}
