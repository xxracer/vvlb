import test from 'node:test';
import assert from 'node:assert/strict';

process.env.DATABASE_URL = 'postgres://test:test@127.0.0.1:1/test';
process.env.POSTGRES_URL = '';
process.env.NEON_DATABASE_URL = '';
process.env.ADS_DISABLE_DB = '0';
delete process.env.ADS_STATE_FILE;

const { getAdsStateResult, getSiteStateResult, siteStateFromRow } = await import(
  '../src/lib/ads-store.ts'
);

test('an unreachable database reports unavailable and fails closed', async () => {
  const startedAt = Date.now();
  const result = await getAdsStateResult();

  assert.equal(result.available, false);
  assert.equal(result.state.enabled, false);
  assert.equal(result.state.updatedAt, null);
  assert.ok(Date.now() - startedAt < 20_000, 'database read should be bounded by the timeout');
});

test('a missing site row fails open and reports unavailable', () => {
  const result = siteStateFromRow(undefined);

  assert.equal(result.available, false);
  assert.equal(result.state.enabled, true);
});

test('site state fails open when the database is unreachable', async () => {
  const result = await getSiteStateResult();

  assert.equal(result.available, false);
  assert.equal(result.state.enabled, true);
});

test('the site state read is bounded by a short timeout', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (_url, options) =>
    new Promise((_resolve, reject) => {
      const signal = options?.signal;
      if (signal) {
        signal.addEventListener('abort', () => reject(new Error('aborted')), {
          once: true,
        });
      }
    });

  try {
    const startedAt = Date.now();
    const result = await getSiteStateResult();
    const elapsed = Date.now() - startedAt;

    assert.equal(result.available, false);
    assert.equal(result.state.enabled, true);
    assert.ok(elapsed < 4000, `site read took ${elapsed}ms`);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
