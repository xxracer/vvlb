import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const ADMIN_PATH = '/studio-control-7f3c9a2b';
const PASSWORD = 'test-admin-password';
const STATE_FILE = '.data/test-ads-state.json';

test.beforeEach(() => {
  fs.rmSync(STATE_FILE, { force: true });
});

test('public state defaults to off', async ({ request }) => {
  const res = await request.get('/api/ads/state');
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ enabled: false });
});

test('login rejects a wrong password', async ({ request }) => {
  const res = await request.post('/api/admin/ads/login', {
    data: { password: 'wrong-password' },
    headers: { 'x-forwarded-for': '203.0.113.11' },
  });
  expect(res.status()).toBe(401);
});

test('login and toggle persist the state', async ({ request }) => {
  const headers = { 'x-forwarded-for': '203.0.113.12' };

  const login = await request.post('/api/admin/ads/login', {
    data: { password: PASSWORD },
    headers,
  });
  expect(login.status()).toBe(200);

  const on = await request.post('/api/admin/ads/state', {
    data: { enabled: true },
    headers,
  });
  expect(on.status()).toBe(200);
  expect((await on.json()).enabled).toBe(true);

  expect(await (await request.get('/api/ads/state')).json()).toEqual({ enabled: true });

  const off = await request.post('/api/admin/ads/state', {
    data: { enabled: false },
    headers,
  });
  expect(off.status()).toBe(200);
  expect(await (await request.get('/api/ads/state')).json()).toEqual({ enabled: false });
});

test('admin state endpoints require a session', async ({ request }) => {
  expect((await request.get('/api/admin/ads/state')).status()).toBe(401);
  expect(
    (await request.post('/api/admin/ads/state', { data: { enabled: true } })).status()
  ).toBe(401);
});

test('login is rate limited after five failures', async ({ request }) => {
  const headers = { 'x-forwarded-for': '203.0.113.9' };

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const res = await request.post('/api/admin/ads/login', {
      data: { password: 'wrong-password' },
      headers,
    });
    expect(res.status()).toBe(401);
  }

  const limited = await request.post('/api/admin/ads/login', {
    data: { password: PASSWORD },
    headers,
  });
  expect(limited.status()).toBe(429);
});

test('a tampered session cookie is rejected', async ({ request }) => {
  const res = await request.get('/api/admin/ads/state', {
    headers: { cookie: 'vlb_ads_session=9999999999999:deadbeef' },
  });
  expect(res.status()).toBe(401);
});

test('the admin route is noindex', async ({ request }) => {
  const res = await request.get(ADMIN_PATH);
  expect(res.headers()['x-robots-tag']).toContain('noindex');
});
