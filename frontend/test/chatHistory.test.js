import assert from 'node:assert/strict';
import { test } from 'node:test';
import { recoverHistory } from '../src/chatHistory.js';

test('initial history retains the cursor for loading older messages', async () => {
  const messages = [{ id: 2 }, { id: 3 }];
  assert.deepEqual(await recoverHistory(async () => ({ messages, next: 2 }), null),
    { messages, next: 2, latestId: 3 });
});

test('reconnection spans multiple pages and stops at known history', async () => {
  const cursors = [];
  const history = Array.from({ length: 210 }, (_, index) => ({ id: index + 1 }));
  const result = await recoverHistory(async before => {
    cursors.push(before);
    const eligible = history.filter(message => before === null || message.id < before);
    const messages = eligible.slice(-50);
    return { messages, next: eligible.length > 50 ? messages[0].id : null };
  }, 109);
  assert.deepEqual(cursors, [null, 161, 111]);
  assert.equal(result.latestId, 210);
  assert.deepEqual(result.messages.map(message => message.id).sort((a, b) => a - b),
    history.slice(108).map(message => message.id));
});
