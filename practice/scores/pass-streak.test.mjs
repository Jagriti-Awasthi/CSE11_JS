import test from 'node:test';
import assert from 'node:assert/strict';

// Find the longest streak of passing scores
export function passStreak(marks, pass = 40) {
  let best = 0, current = 0;
  for (const m of marks) {
    current = m >= pass ? current + 1 : 0;
    best = Math.max(current, best);
  }
  return best;
}

test('Find the longest streak of passing scores', () => {
  assert.deepEqual(passStreak([50, 30, 40, 60]), 2);
  assert.deepEqual(passStreak([39, 20]), 0);
});
