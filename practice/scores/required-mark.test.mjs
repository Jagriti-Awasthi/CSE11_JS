import test from 'node:test';
import assert from 'node:assert/strict';

// Estimate the required whole mark on a final subject
export function requiredMark(previous, target) {
  const needed = Math.ceil(target * (previous.length + 1) - previous.reduce((a, b) => a + b, 0));
  return needed > 100 ? null : Math.max(0, needed);
}

test('Estimate the required whole mark on a final subject', () => {
  assert.deepEqual(requiredMark([70, 80], 80), 90);
  assert.deepEqual(requiredMark([30], 90), null);
  assert.deepEqual(requiredMark([100], 40), 0);
});
