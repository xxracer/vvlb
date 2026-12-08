import { NextResponse } from 'next/server';
import {
  createAdsSession,
  getClientIp,
  isAdsPasswordConfigured,
  LOGIN_RATE_LIMIT,
  loginRateLimiter,
  verifyAdsPassword,
} from '@/lib/ads-auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  if (!isAdsPasswordConfigured()) {
    return NextResponse.json(
      { error: 'Admin password is not configured' },
      { status: 500 }
    );
  }

  const ip = getClientIp(request);
  if (!loginRateLimiter.isAllowed(ip, LOGIN_RATE_LIMIT.windowMs, LOGIN_RATE_LIMIT.max)) {
    return NextResponse.json({ error: 'Too many attempts' }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  const password =
    typeof body === 'object' && body !== null && typeof (body as { password?: unknown }).password === 'string'
      ? (body as { password: string }).password
      : '';

  if (!verifyAdsPassword(password)) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  await createAdsSession();
  return NextResponse.json({ ok: true });
}
