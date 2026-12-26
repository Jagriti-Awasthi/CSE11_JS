import test from 'node:test';
import assert from 'node:assert/strict';

// Build a grade histogram using calculator thresholds
export function gradeCounts(marks) {
  const bins = {'A+': 0, A: 0, B: 0, C: 0, D: 0, F: 0};
  for (const m of marks) {
    const i = [90, 80, 70, 60, 50, 0].findIndex(min => m >= min);
    bins[['A+', 'A', 'B', 'C', 'D', 'F'][i]]++;
  }
  return bins;
}

test('Build a grade histogram using calculator thresholds', () => {
  assert.deepEqual(gradeCounts([90, 80, 70, 60, 50, 49]), {'A+': 1, A: 1, B: 1, C: 1, D: 1, F: 1});
  assert.deepEqual(gradeCounts([]), {'A+': 0, A: 0, B: 0, C: 0, D: 0, F: 0});
});
