import test from 'node:test';
import assert from 'node:assert/strict';
import { checkData } from '../scripts/check-data.mjs';

test('approved data, asset bytes and archive structure agree', async () => {
  assert.deepEqual(await checkData(), { worlds: 8, records: 29, plates: 9, auxiliary: 10 });
});
