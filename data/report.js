// "Progress report" (#/report): what the learner can do after finishing A2, B1 and B2.
// RULE: every change that adds content or a feature updates this report in the same pull request:
//   1. the percentages and gaps of the levels it touches (data/report/), 2. `updated` here, with date and time:
//   TZ=Europe/Berlin date +%FT%H:%M   There is no list of changes in the report: the learner does not want one.
// Counts of units, words, tasks … come from the content by themselves. The percentages are estimates by hand.
// tests/report.test.mjs fails when the content has moved away from `basis`, so that the report is not forgotten.
//   3. `plan` (data/report/plan.js): compare again, from both sides (teacher, software team), take out what is done,
//      set the order of the next work, and ask the learner before starting it.
// In each level:
//   exam        how much of the exam syllabus is covered: grammar, words and kinds of tasks
//   life        everyday communication: the average of `situations`
//   usable      how much the learner can use without help
//   marks       likely marks in the exam; situations: how many of 100 such situations go well
//   now, goal   the app as it is today, and with everything that is 'doing' or 'planned' in `gaps`
//   vocabulary  words of the exam lists that were compared with the app; leave it out if nobody has compared them
// Ranges are [from, to] in percent. Texts are [Bengali, English].
import a2 from './report/a2.js';
import b1 from './report/b1.js';
import b2 from './report/b2.js';
import plan from './report/plan.js';

export default {
  updated: '2026-12-27T01:45', // Berlin time
  plan, // what the app has and lacks, what comes next, what could go
  levels: { a2, b1, b2 },
};
