import test from 'node:test';
import assert from 'node:assert/strict';

// Calculate a credit-weighted average
export function weightedMean(marks, credits) {
  if (marks.length !== credits.length || credits.some(c => !Number.isFinite(c) || c < 0)) return null;
  const total = credits.reduce((a, b) => a + b, 0);
  return total ? marks.reduce((sum, m, i) => sum + m * credits[i], 0) / total : null;
}

test('Calculate a credit-weighted average', () => {
  assert.deepEqual(weightedMean([60, 80], [1, 3]), 75);
  assert.deepEqual(weightedMean([70], [0]), null);
  assert.deepEqual(weightedMean([60], []), null);
});
