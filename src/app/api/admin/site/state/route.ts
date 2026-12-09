import { NextResponse } from 'next/server';
import { verifyAdsSession } from '@/lib/ads-auth';
import { getSiteStateResult, setSiteState } from '@/lib/ads-store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store, max-age=0, must-revalidate' };

export async function GET() {
  if (!(await verifyAdsSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE });
  }

  const result = await getSiteStateResult();
  if (!result.available) {
    return NextResponse.json(
      { error: 'Site state unavailable' },
      { status: 503, headers: NO_STORE }
    );
  }

  return NextResponse.json(result.state, { headers: NO_STORE });
}

export async function POST(request: Request) {
  if (!(await verifyAdsSession())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400, headers: NO_STORE });
  }

  if (
    typeof body !== 'object' ||
    body === null ||
    typeof (body as { enabled?: unknown }).enabled !== 'boolean'
  ) {
    return NextResponse.json(
      { error: 'enabled must be a boolean' },
      { status: 400, headers: NO_STORE }
    );
  }

  try {
    const state = await setSiteState((body as { enabled: boolean }).enabled);
    return NextResponse.json(state, { headers: NO_STORE });
  } catch (error) {
    console.error('site-state: failed to update', error);
    return NextResponse.json(
      { error: 'Unable to update site state' },
      { status: 500, headers: NO_STORE }
    );
  }
}
