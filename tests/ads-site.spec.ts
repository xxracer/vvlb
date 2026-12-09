import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const PASSWORD = 'test-admin-password';
const STATE_FILE = '.data/test-ads-state.json';

test.beforeEach(() => {
  fs.rmSync(STATE_FILE, { force: true });
});

test('site state endpoints require a session', async ({ request }) => {
  expect((await request.get('/api/admin/site/state')).status()).toBe(401);
  expect(
    (await request.post('/api/admin/site/state', { data: { enabled: false } })).status()
  ).toBe(401);
});

test('site state persists independently from ads', async ({ request }) => {
  const headers = { 'x-forwarded-for': '203.0.113.80' };
  const login = await request.post('/api/admin/ads/login', {
    data: { password: PASSWORD },
    headers,
  });
  expect(login.status()).toBe(200);

  const off = await request.post('/api/admin/site/state', {
    data: { enabled: false },
    headers,
  });
  expect(off.status()).toBe(200);
  const offBody = await off.json();
  expect(offBody.enabled).toBe(false);
  expect(typeof offBody.updatedAt).toBe('string');

  const read = await request.get('/api/admin/site/state');
  expect(await read.json()).toMatchObject({ enabled: false });

  const ads = await request.get('/api/ads/state');
  expect(await ads.json()).toEqual({ enabled: false });

  const on = await request.post('/api/admin/site/state', {
    data: { enabled: true },
    headers,
  });
  expect(on.status()).toBe(200);
  expect((await on.json()).enabled).toBe(true);
});

test('disabling the site redirects public pages but keeps the panel reachable', async ({ request }) => {
  const headers = { 'x-forwarded-for': '203.0.113.81' };
  const login = await request.post('/api/admin/ads/login', {
    data: { password: PASSWORD },
    headers,
  });
  expect(login.status()).toBe(200);

  const off = await request.post('/api/admin/site/state', {
    data: { enabled: false },
    headers,
  });
  expect(off.status()).toBe(200);

  const root = await request.get('/', { maxRedirects: 0 });
  expect([307, 308]).toContain(root.status());
  expect(root.headers()['location']).toContain('vivalabeautywax.glossgenius.com');

  const missing = await request.get('/no-existe', { maxRedirects: 0 });
  expect([307, 308]).toContain(missing.status());

  const admin = await request.get('/studio-control-7f3c9a2b');
  expect(admin.status()).toBe(200);

  const on = await request.post('/api/admin/site/state', {
    data: { enabled: true },
    headers,
  });
  expect(on.status()).toBe(200);
  expect((await request.get('/', { maxRedirects: 0 })).status()).toBe(200);
});

test('the website switch in the panel redirects the public site', async ({ page }) => {
  await page.setExtraHTTPHeaders({ 'x-forwarded-for': '203.0.113.82' });
  await page.goto('/studio-control-7f3c9a2b');
  await page.getByLabel(/admin password/i).fill(PASSWORD);
  await page.getByRole('button', { name: /sign in/i }).click();

  const siteSwitch = page.getByRole('switch', { name: /website enabled/i });
  await expect(siteSwitch).toHaveAttribute('aria-checked', 'true');

  await siteSwitch.click();
  await expect(siteSwitch).toHaveAttribute('aria-checked', 'false');
  const off = await page.request.get('/', { maxRedirects: 0 });
  expect([307, 308]).toContain(off.status());

  await siteSwitch.click();
  await expect(siteSwitch).toHaveAttribute('aria-checked', 'true');
  const on = await page.request.get('/', { maxRedirects: 0 });
  expect(on.status()).toBe(200);
});
