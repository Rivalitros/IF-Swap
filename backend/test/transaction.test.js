import assert from 'node:assert/strict';
import { test } from 'node:test';
import { transaction } from '../src/db.js';

test('a failed rollback discards the client without replacing the original error', async t => {
  t.mock.method(console, 'error', () => {});
  const original = new Error('write failed');
  const rollback = new Error('connection lost');
  const queries = [];
  const releases = [];
  const client = {
    async query(sql) {
      queries.push(sql);
      if (sql === 'ROLLBACK') throw rollback;
    },
    release(error) { releases.push(error); },
  };
  await assert.rejects(transaction({ connect: async () => client }, async () => { throw original; }),
    error => error === original);
  assert.deepEqual(queries, ['BEGIN', 'ROLLBACK']);
  assert.deepEqual(releases, [rollback]);
});
