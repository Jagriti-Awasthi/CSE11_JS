import test from 'node:test';
import assert from 'node:assert/strict';

// Assign competition ranks with ties
export function ranks(marks) {
  const sorted = [...marks].sort((a, b) => b - a);
  const rank = new Map();
  sorted.forEach((m, i) => { if (!rank.has(m)) rank.set(m, i + 1); });
  return marks.map(m => rank.get(m));
}

test('Assign competition ranks with ties', () => {
  assert.deepEqual(ranks([80, 90, 90, 70]), [3, 1, 1, 4]);
  assert.deepEqual(ranks([]), []);
});
