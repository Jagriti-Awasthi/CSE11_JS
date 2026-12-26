import test from 'node:test';
import assert from 'node:assert/strict';

// Compare scores for subjects shared by two terms
export function termChanges(before, after) {
  return Object.fromEntries(Object.entries(after)
    .filter(([key]) => Object.hasOwn(before, key))
    .map(([key, mark]) => [key, mark - before[key]]));
}

test('Compare scores for subjects shared by two terms', () => {
  assert.deepEqual(termChanges({OS: 70}, {OS: 80, DSA: 50}), {OS: 10});
  assert.deepEqual(termChanges({A: 70}, {B: 20}), {});
});
