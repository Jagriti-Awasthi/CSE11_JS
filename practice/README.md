# Student result analysis

These standalone exercises extend the concepts in the [student calculator](../index.html). They run independently of the browser page.

Start with [mark validation](scores/invalid-indices.test.mjs). Use numeric marks from 0 to 100, with one entry per subject. Named subject reports accept objects such as `{OS: 70, DSA: 80}`.

The default pass mark is 40 per subject. The calculator uses a separate grade scale with F below 50. A mark of 45 therefore meets the pass threshold and falls into the F grade band. For weighted results, supply one nonnegative credit weight per subject.

For example, a student with 70 and 80 needs 90 on a third equally weighted subject to average 80. See [required mark](scores/required-mark.test.mjs) for the calculation and impossible targets.

## Run from the repository root

Use Node.js 22 or later. No packages are required.

```sh
node --test "practice/**/*.test.mjs"
node --test practice/scores/invalid-indices.test.mjs
```

## Topics

- [Scores](#scores) (14)

### Scores

- [Identify invalid marks before calculating results](scores/invalid-indices.test.mjs)
- [Calculate a credit-weighted average](scores/weighted-mean.test.mjs)
- [Compute median marks without changing subject order](scores/median.test.mjs)
- [Find all tied highest scoring subjects](scores/top-subjects.test.mjs)
- [Report mark deficits by subject against a pass threshold](scores/deficits.test.mjs)
- [Calculate the population standard deviation of marks](scores/spread.test.mjs)
- [Assign competition ranks with ties](scores/ranks.test.mjs)
- [Estimate the required whole mark on a final subject](scores/required-mark.test.mjs)
- [Compare scores for subjects shared by two terms](scores/term-changes.test.mjs)
- [Build a grade histogram using calculator thresholds](scores/grade-counts.test.mjs)
- [Calculate class pass percentage across all subjects](scores/pass-rate.test.mjs)
- [Summarise subject averages across uneven class records](scores/subject-means.test.mjs)
- [Find the longest streak of passing scores](scores/pass-streak.test.mjs)
- [Track rolling averages over consecutive assessments](scores/rolling-mean.test.mjs)
