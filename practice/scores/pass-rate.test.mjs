import test from 'node:test';
import assert from 'node:assert/strict';

// Calculate class pass percentage across all subjects
export function passRate(rows, pass = 40) {
  if (!rows.length) return null;
  const passed = rows.filter(row => row.length && row.every(m => m >= pass));
  return passed.length * 100 / rows.length;
}

test('Calculate class pass percentage across all subjects', () => {
  assert.deepEqual(passRate([[40, 40], [99, 39]]), 50);
  assert.deepEqual(passRate([]), null);
});
