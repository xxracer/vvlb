import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  globalTeardown: './tests/global-teardown.ts',
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  use: { baseURL: 'http://127.0.0.1:9010', trace: 'retain-on-failure' },
  webServer: {
    command: 'npx next dev --turbopack -p 9010',
    url: 'http://127.0.0.1:9010',
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      ADMIN_ADS_PASSWORD: 'test-admin-password',
      ADS_STATE_FILE: '.data/test-ads-state.json',
      DATABASE_URL: '',
      POSTGRES_URL: 'postgres://test:test@127.0.0.1:1/test',
      NEON_DATABASE_URL: '',
      ADS_DISABLE_DB: '1',
      NEXT_PUBLIC_GOOGLE_ANALYTICS_ID: 'G-TEST123',
    },
  },
});
