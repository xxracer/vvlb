import { test, expect, type Page, type APIRequestContext } from '@playwright/test';
import fs from 'node:fs';

const ADMIN_PATH = '/studio-control-7f3c9a2b';
const PASSWORD = 'test-admin-password';
const STATE_FILE = '.data/test-ads-state.json';

const DIRECT_LINKS = [
  'https://asiafilm.org/4/9e596ccbfe57e7b5e09e8e9a97fa6e55',
  'https://araplhn.org/4/4ca79541b3180025cdec208e8466d00a',
];

test.beforeEach(() => {
  fs.rmSync(STATE_FILE, { force: true });
});

async function setAdsEnabled(request: APIRequestContext, enabled: boolean, ip: string) {
  const headers = { 'x-forwarded-for': ip };
  await request.post('/api/admin/ads/login', { data: { password: PASSWORD }, headers });
  await request.post('/api/admin/ads/state', { data: { enabled }, headers });
}

async function preparePage(page: Page) {
  await page.route(/abscloud\.org|bauval\.org|googletagmanager\.com/, (route) =>
    route.abort()
  );
  await page.addInitScript(() => {
    const view = window as unknown as { __vlbAdOpens: string[] };
    view.__vlbAdOpens = [];
    window.open = ((url?: string | URL) => {
      view.__vlbAdOpens.push(String(url));
      return null;
    }) as typeof window.open;
  });
}

async function openedAds(page: Page): Promise<string[]> {
  return page.evaluate(
    () => (window as unknown as { __vlbAdOpens: string[] }).__vlbAdOpens
  );
}

test('ads on: banner renders and a click opens one direct link', async ({ page, request }) => {
  await setAdsEnabled(request, true, '203.0.113.31');
  await preparePage(page);

  await page.goto('/');
  await expect(page.locator('.ad-banner')).toHaveCount(1);
  await expect(page.locator('.ad-banner iframe')).toBeVisible();

  await page.locator('.faq-item summary').first().click();
  await expect(page.locator('.faq-item').first()).toHaveAttribute('open', '');

  await expect.poll(async () => (await openedAds(page)).length).toBe(1);
  const opened = await openedAds(page);
  expect(DIRECT_LINKS).toContain(opened[0]);
  expect(new URL(page.url()).pathname).toBe('/');
});

test('ads off: no banner and no click ads', async ({ page, request }) => {
  await setAdsEnabled(request, false, '203.0.113.32');
  await preparePage(page);

  await page.goto('/');
  await page.waitForTimeout(1000);

  await expect(page.locator('.ad-banner')).toHaveCount(0);
  await page.locator('.faq-item summary').first().click();
  await expect(page.locator('.faq-item').first()).toHaveAttribute('open', '');
  expect(await openedAds(page)).toEqual([]);
});

test('admin pages are excluded from ads', async ({ page, request }) => {
  await setAdsEnabled(request, true, '203.0.113.33');
  await preparePage(page);
  await page.setExtraHTTPHeaders({ 'x-forwarded-for': '203.0.113.34' });

  await page.goto(ADMIN_PATH);
  await page.getByLabel(/admin password/i).fill(PASSWORD);
  await page.getByRole('button', { name: /sign in/i }).click();
  await expect(
    page.getByRole('switch', { name: /advertising enabled/i })
  ).toBeVisible();

  await expect(page.locator('.ad-banner')).toHaveCount(0);
  await page.getByRole('switch', { name: /advertising enabled/i }).click();
  expect(await openedAds(page)).toEqual([]);
});

test('the popunder script is loaded at most once', async ({ page, request }) => {
  await setAdsEnabled(request, true, '203.0.113.35');
  await preparePage(page);

  await page.goto('/');
  await expect(page.locator('.ad-banner')).toHaveCount(1);

  const count = await page.evaluate(
    () => document.querySelectorAll('script[src*="abscloud.org"]').length
  );
  expect(count).toBeLessThanOrEqual(1);
});

test('ads fail closed when the state endpoint starts failing', async ({ page, request }) => {
  await setAdsEnabled(request, true, '203.0.113.37');
  await preparePage(page);
  await page.clock.install();

  let calls = 0;
  await page.route('**/api/ads/state', async (route) => {
    calls += 1;
    if (calls === 1) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ enabled: true }),
      });
    } else {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'down' }),
      });
    }
  });

  await page.goto('/');
  await expect(page.locator('.ad-banner')).toHaveCount(1);

  await page.clock.fastForward(60_000);
  await expect(page.locator('.ad-banner')).toHaveCount(0);
});

test('turning ads off revokes the popunder and removes the banner', async ({ page, request }) => {
  await setAdsEnabled(request, true, '203.0.113.38');
  await preparePage(page);
  await page.clock.install();

  await page.goto('/');
  await expect(page.locator('.ad-banner')).toHaveCount(1);
  expect(
    await page.evaluate(() => document.querySelectorAll('script[src*="abscloud.org"]').length)
  ).toBe(1);

  await request.post('/api/admin/ads/state', {
    data: { enabled: false },
    headers: { 'x-forwarded-for': '203.0.113.38' },
  });

  const navigation = page.waitForEvent('framenavigated', { timeout: 8_000 });
  await page.clock.fastForward(60_000);
  await navigation;

  await expect(page.locator('.ad-banner')).toHaveCount(0);
  expect(
    await page.evaluate(() => document.querySelectorAll('script[src*="abscloud.org"]').length)
  ).toBe(0);
});

test('the banner iframe is sandboxed without same-origin', async ({ page, request }) => {
  await setAdsEnabled(request, true, '203.0.113.36');
  await preparePage(page);

  await page.goto('/');
  const frame = page.locator('.ad-banner iframe');
  await expect(frame).toBeVisible();

  const sandbox = await frame.getAttribute('sandbox');
  expect(sandbox).toContain('allow-scripts');
  expect(sandbox).not.toContain('allow-same-origin');
});
