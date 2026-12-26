import test from 'node:test';
import assert from 'node:assert/strict';

// Calculate the population standard deviation of marks
export function spread(marks) {
  if (!marks.length) return null;
  const mean = marks.reduce((a, b) => a + b, 0) / marks.length;
  const squares = marks.map(m => (m - mean) ** 2);
  return Math.sqrt(squares.reduce((a, b) => a + b, 0) / marks.length);
}

test('Calculate the population standard deviation of marks', () => {
  assert.deepEqual(spread([50, 70]), 10);
  assert.deepEqual(spread([90]), 0);
  assert.deepEqual(spread([]), null);
});
