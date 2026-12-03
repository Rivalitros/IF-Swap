import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createAuthBudget } from '../src/services/authBudget.js';

test('authentication budgets limit account and source, and expire', async () => {
  let now = 0;
  const run = createAuthBudget({ now: () => now, perIp: 1, perEmail: 1 });
  const work = () => 'ok';
  assert.equal(await run('ip1', 'account1', work), 'ok');
  await assert.rejects(run('ip1', 'account2', work), { status: 429 });
  await assert.rejects(run('ip2', 'account1', work), { status: 429 });
  now = 60_000;
  assert.equal(await run('ip1', 'account1', work), 'ok');
});

test('authentication releases capacity after an error and bounds stored keys', async () => {
  const run = createAuthBudget({ now: () => 0, maxConcurrent: 1, maxKeys: 2 });
  const pending = Promise.withResolvers();
  const first = run('ip', 'account', () => pending.promise);
  await assert.rejects(run('ip', 'account', () => 'unexpected'), { status: 429 });
  pending.reject(new Error('failed'));
  await assert.rejects(first, /failed/);
  assert.equal(await run('ip', 'account', () => 'ok'), 'ok');
  await assert.rejects(run('new ip', 'account', () => 'unexpected'), { status: 429 });
});
