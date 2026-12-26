import test from 'node:test';
import assert from 'node:assert/strict';

// Compute median marks without changing subject order
export function median(marks) {
  if (!marks.length) return null;
  const sorted = [...marks].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

test('Compute median marks without changing subject order', () => {
  assert.deepEqual(median([100, 8, 60]), 60);
  assert.deepEqual(median([50, 60]), 55);
  assert.deepEqual(median([]), null);
});
