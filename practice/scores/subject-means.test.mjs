import test from 'node:test';
import assert from 'node:assert/strict';

// Summarise subject averages across uneven class records
export function subjectMeans(rows) {
  const stats = new Map();
  for (const row of rows) {
    for (const [key, value] of Object.entries(row)) {
      const [sum, n] = stats.get(key) ?? [0, 0];
      stats.set(key, [sum + value, n + 1]);
    }
  }
  return Object.fromEntries([...stats].map(([k, [s, n]]) => [k, s / n]));
}

test('Summarise subject averages across uneven class records', () => {
  assert.deepEqual(subjectMeans([{A: 0, B: 70}, {A: 60}]), {A: 30, B: 70});
  assert.deepEqual(subjectMeans([]), {});
});
