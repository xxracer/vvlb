import { test, expect, type Page } from '@playwright/test';
import fs from 'node:fs';

const ADMIN_PATH = '/studio-control-7f3c9a2b';
const PASSWORD = 'test-admin-password';
const STATE_FILE = '.data/test-ads-state.json';

test.beforeEach(() => {
  fs.rmSync(STATE_FILE, { force: true });
});

async function login(page: Page, ip: string) {
  await page.setExtraHTTPHeaders({ 'x-forwarded-for': ip });
  await page.goto(ADMIN_PATH);
  await page.getByLabel(/admin password/i).fill(PASSWORD);
  await page.getByRole('button', { name: /sign in/i }).click();
  await expect(
    page.getByRole('switch', { name: /advertising enabled/i })
  ).toBeVisible();
}

test('login rejects a wrong password then accepts the right one', async ({ page }) => {
  await page.setExtraHTTPHeaders({ 'x-forwarded-for': '203.0.113.21' });
  await page.goto(ADMIN_PATH);

  await expect(page.getByLabel(/admin password/i)).toBeVisible();
  await page.getByLabel(/admin password/i).fill('wrong-password');
  await page.getByRole('button', { name: /sign in/i }).click();
  await expect(
    page.getByRole('alert').filter({ hasText: /invalid password/i })
  ).toBeVisible();

  await page.getByLabel(/admin password/i).fill(PASSWORD);
  await page.getByRole('button', { name: /sign in/i }).click();
  await expect(
    page.getByRole('switch', { name: /advertising enabled/i })
  ).toBeVisible();
});

test('the switch persists the state', async ({ page }) => {
  await login(page, '203.0.113.22');

  const toggle = page.getByRole('switch', { name: /advertising enabled/i });
  await expect(toggle).toHaveAttribute('aria-checked', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-checked', 'true');

  const res = await page.request.get('/api/ads/state');
  expect(await res.json()).toEqual({ enabled: true });
});

test('the website switch persists independently', async ({ page }) => {
  await login(page, '203.0.113.25');

  const siteSwitch = page.getByRole('switch', { name: /website enabled/i });
  await expect(siteSwitch).toHaveAttribute('aria-checked', 'true');
  await siteSwitch.click();
  await expect(siteSwitch).toHaveAttribute('aria-checked', 'false');

  const off = await page.request.get('/api/admin/site/state');
  expect((await off.json()).enabled).toBe(false);

  await siteSwitch.click();
  await expect(siteSwitch).toHaveAttribute('aria-checked', 'true');
});

test('logout returns to the login form', async ({ page }) => {
  await login(page, '203.0.113.23');

  await page.getByRole('button', { name: /log out/i }).click();
  await expect(page.getByLabel(/admin password/i)).toBeVisible();
});

test('the admin route is not linked from the home page', async ({ page }) => {
  await page.goto('/');

  const hrefs = await page
    .locator('a[href]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')));

  expect(hrefs.some((href) => href?.includes('/studio-control'))).toBe(false);
});

test('the admin page shows no ads even when they are enabled', async ({ page, request }) => {
  await page.addInitScript(() => {
    (window as unknown as { __vlbAdOpens: string[] }).__vlbAdOpens = [];
    window.open = ((url?: string | URL) => {
      (window as unknown as { __vlbAdOpens: string[] }).__vlbAdOpens.push(String(url));
      return null;
    }) as typeof window.open;
  });

  const headers = { 'x-forwarded-for': '203.0.113.30' };
  await request.post('/api/admin/ads/login', { data: { password: PASSWORD }, headers });
  await request.post('/api/admin/ads/state', { data: { enabled: true }, headers });

  await login(page, '203.0.113.24');

  await expect(page.locator('.ad-banner')).toHaveCount(0);

  await page.getByRole('button', { name: /log out/i }).click();
  expect(
    await page.evaluate(
      () => (window as unknown as { __vlbAdOpens: string[] }).__vlbAdOpens.length
    )
  ).toBe(0);
});
