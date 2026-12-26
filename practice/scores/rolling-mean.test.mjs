import test from 'node:test';
import assert from 'node:assert/strict';

// Track rolling averages over consecutive assessments
export function rollingMean(marks, width) {
  if (!Number.isInteger(width) || width < 1) return [];
  const result = [];
  let sum = 0;
  for (const [i, m] of marks.entries()) {
    sum += m;
    if (i >= width) sum -= marks[i - width];
    if (i + 1 >= width) result.push(sum / width);
  }
  return result;
}

test('Track rolling averages over consecutive assessments', () => {
  assert.deepEqual(rollingMean([50, 70, 90], 2), [60, 80]);
  assert.deepEqual(rollingMean([80], 2), []);
  assert.deepEqual(rollingMean([20], 0), []);
});
