import fs from 'node:fs';

export default function globalTeardown() {
  fs.rmSync('.data/test-ads-state.json', { force: true });
}
