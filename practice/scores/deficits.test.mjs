import test from 'node:test';
import assert from 'node:assert/strict';

// Report mark deficits by subject against a pass threshold
export function deficits(scores, pass = 40) {
  return Object.fromEntries(Object.entries(scores)
    .filter(([, m]) => m < pass)
    .map(([subject, m]) => [subject, pass - m]));
}

test('Report mark deficits by subject against a pass threshold', () => {
  assert.deepEqual(deficits({OS: 40, DSA: 35}), {DSA: 5});
  assert.deepEqual(deficits({OS: 42}, 50), {OS: 8});
});
