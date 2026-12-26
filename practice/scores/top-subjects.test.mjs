import test from 'node:test';
import assert from 'node:assert/strict';

// Find all tied highest scoring subjects
export function topSubjects(scores) {
  const entries = Object.entries(scores);
  const best = Math.max(...Object.values(scores));
  return entries.filter(([, m]) => m === best).map(([name]) => name);
}

test('Find all tied highest scoring subjects', () => {
  assert.deepEqual(topSubjects({OS: 90, DSA: 90, Maths: 80}), ['OS', 'DSA']);
  assert.deepEqual(topSubjects({}), []);
});
