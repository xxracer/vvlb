import test from 'node:test';
import assert from 'node:assert/strict';

process.env.DATABASE_URL = 'postgres://test:test@127.0.0.1:1/test';
process.env.POSTGRES_URL = '';
process.env.NEON_DATABASE_URL = '';
process.env.ADS_DISABLE_DB = '0';
delete process.env.ADS_STATE_FILE;

const { getAdsStateResult } = await import('../src/lib/ads-store.ts');

test('an unreachable database reports unavailable and fails closed', async () => {
  const startedAt = Date.now();
  const result = await getAdsStateResult();

  assert.equal(result.available, false);
  assert.equal(result.state.enabled, false);
  assert.equal(result.state.updatedAt, null);
  assert.ok(Date.now() - startedAt < 20_000, 'database read should be bounded by the timeout');
});
