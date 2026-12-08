import { test, expect } from '@playwright/test';

test('Google Analytics never loads on the admin route', async ({ page }) => {
  await page.route('**/googletagmanager.com/**', (route) => route.abort());

  await page.goto('/studio-control-7f3c9a2b');
  await page.waitForTimeout(2000);
  expect(await page.locator('script[src*="googletagmanager"]').count()).toBe(0);

  await page.goto('/');
  await expect
    .poll(() => page.locator('script[src*="googletagmanager"]').count())
    .toBe(1);
});
