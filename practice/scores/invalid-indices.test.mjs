import test from 'node:test';
import assert from 'node:assert/strict';

// Identify invalid marks before calculating results
export function invalidIndices(marks) {
  return marks.flatMap((m, i) => Number.isFinite(m) && m >= 0 && m <= 100 ? [] : [i]);
}

test('Identify invalid marks before calculating results', () => {
  assert.deepEqual(invalidIndices([0, 100, 60.5]), []);
  assert.deepEqual(invalidIndices([NaN, 102, -1, '']), [0, 1, 2, 3]);
});
