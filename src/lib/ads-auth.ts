import crypto from 'crypto';
import { cookies } from 'next/headers';

const SESSION_COOKIE_NAME = 'vlb_ads_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24;
const SESSION_LABEL = 'vlb-ads-session-v1';

function getAdminPassword(): string | null {
  const value = process.env.ADMIN_ADS_PASSWORD;
  return value && value.trim() ? value : null;
}

function signingKey(password: string): Buffer {
  return crypto.createHmac('sha256', password).update(SESSION_LABEL).digest();
}

function safeEqual(a: Buffer, b: Buffer): boolean {
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isAdsPasswordConfigured(): boolean {
  return getAdminPassword() !== null;
}

export function verifyAdsPassword(input: string): boolean {
  const password = getAdminPassword();
  if (!password) return false;
  return safeEqual(Buffer.from(input, 'utf8'), Buffer.from(password, 'utf8'));
}

export function signSessionValue(expiryMs: number, password: string): string {
  const payload = String(expiryMs);
  const hmac = crypto.createHmac('sha256', signingKey(password)).update(payload).digest('hex');
  return `${payload}:${hmac}`;
}

export function verifySessionValue(
  value: string,
  password: string,
  now: number = Date.now()
): boolean {
  const [expiryStr, hmac] = value.split(':');
  if (!expiryStr || !hmac) return false;

  const expiry = Number.parseInt(expiryStr, 10);
  if (!Number.isFinite(expiry) || now > expiry) return false;

  const expected = crypto
    .createHmac('sha256', signingKey(password))
    .update(expiryStr)
    .digest('hex');

  return safeEqual(Buffer.from(hmac, 'utf8'), Buffer.from(expected, 'utf8'));
}

export async function createAdsSession(): Promise<void> {
  const password = getAdminPassword();
  if (!password) throw new Error('ADMIN_ADS_PASSWORD is not configured.');

  const expiryMs = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, signSessionValue(expiryMs, password), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function verifyAdsSession(): Promise<boolean> {
  const password = getAdminPassword();
  if (!password) return false;

  const cookieStore = await cookies();
  const value = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!value) return false;

  try {
    return verifySessionValue(value, password);
  } catch {
    return false;
  }
}

export async function clearAdsSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });
}

export class SlidingWindowRateLimiter {
  private attempts = new Map<string, number[]>();

  isAllowed(key: string, windowMs: number, maxRequests: number): boolean {
    const now = Date.now();
    const valid = (this.attempts.get(key) ?? []).filter((time) => now - time < windowMs);

    if (valid.length >= maxRequests) {
      this.attempts.set(key, valid);
      return false;
    }

    valid.push(now);
    this.attempts.set(key, valid);
    return true;
  }
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') ?? 'unknown';
}

export const LOGIN_RATE_LIMIT = {
  windowMs: 60_000,
  max: Math.max(
    1,
    Number.parseInt(process.env.ADMIN_ADS_MAX_LOGIN_PER_MINUTE || '5', 10) || 5
  ),
};

export const loginRateLimiter = new SlidingWindowRateLimiter();
