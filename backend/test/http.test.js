import assert from 'node:assert/strict';
import { test } from 'node:test';
import { id } from '../src/http.js';

test('IDs accept PostgreSQL positive integers and decimal strings', () => {
  assert.equal(id.parse(2147483647), 2147483647);
  assert.equal(id.parse('001'), 1);
  for (const value of [true, null, [1], '0x1', '1e0', ' 1 ', 0, 1.5, '2147483648']) {
    assert.equal(id.safeParse(value).success, false);
  }
});
