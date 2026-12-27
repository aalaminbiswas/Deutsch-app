// The big test at the end of a cheat sheet or a library topic: parsing, checking and the result. No DOM here, so it can be tested in Node.
// A question: { text, answers: [right, also right], why, options?, task?, hint?, meaning?, say?, done?, check? }
//   text may have a gap ___; secret = its words show no meaning yet; say = is played on a tap; done = shown after the answer; heard = its recording, if that has another text; check = own way of comparing
import { store } from './store.js';
import { norm, shuffle } from './game/exercises.js';
import { TESTS } from '../data/cheats/index.js';
import { libraryTest } from './library-tests.js';

export const PASS = 0.9; // share of right answers needed

// '{বাংলা~English}' follows the language of the explanations.
export const inLang = (text, lang) => text.replace(/\{([^~{}]*)~([^{}]*)\}/g, (_, bn, en) => (lang === 'bn' ? bn : en));

// 'question | right | wrong | wrong' is chosen (all of the cheat sheets), 'question | answer' has to be written.
export function parseTest(groups) {
  return groups.flatMap(([bn, en, list]) => list.map((line) => {
    const [text, right, ...wrong] = line.split(' | ').map((s) => s.trim());
    return { text, why: { bn, en }, ...(wrong.length ? { options: [right, ...wrong], answers: [right] } : { answers: right.split(' // ') }) };
  }));
}
const cache = new Map();
// The seed changes the wrong options from one try to the next, never the order of the questions.
export function testOf(id, seed = 0) {
  const key = TESTS[id] ? id : `${id}/${seed}`;
  if (!cache.has(key)) cache.set(key, TESTS[id] ? parseTest(TESTS[id]) : libraryTest(id, seed));
  return cache.get(key);
}

// Endings are what is tested here, so there is no mercy for typos. Capital letters and ae/oe/ue/ss do not matter.
export const isRight = (q, given) => {
  // An answer that is not among the options was written before the question got them (an unfinished test on the phone).
  if (q.options?.includes(given)) return given === q.answers[0];
  return q.check ? q.check(given || '') : q.answers.some((a) => norm(a) === norm(given || ''));
};
export function solved(q, answer = q.answers[0]) {
  if (q.done && answer === q.answers[0]) return q.done;
  if (!q.text.includes('___')) return `${q.text} ${answer}`;
  const parts = answer.split(' … '); // two gaps: rufe … an
  return q.text.split('___').reduce((out, piece, i) => out + (parts[i - 1] ?? '') + piece);
}

// ---------- a run: { n, seed, order: [question], given: [answer], helped: [places] }, kept on the phone until it is finished ----------
const KEY = (id) => `draft:cheat:${id}`; // the name is from the time when only cheat sheets had a test
const result = (id) => store.get().tests[id];
const start = (id, order) => ({ n: testOf(id).length, seed: result(id)?.tries || 0, order: shuffle(order), given: [] });
export function loadRun(id) {
  try { const run = JSON.parse(localStorage.getItem(KEY(id))); return run?.n === testOf(id).length && run.given.length ? run : null; } catch { return null; }
}
export const newRun = (id) => start(id, testOf(id).map((_, i) => i));
export const wrongOf = (id) => (result(id)?.n === testOf(id).length ? result(id).wrong : []);
export const practiceRun = (id) => ({ ...start(id, wrongOf(id)), practice: true });
// An answer found with the help button is shown as right, but stays among the mistakes: the test is about what is known.
export function answer(id, run, given, helped = false) {
  const k = run.given.length; const q = testOf(id, run.seed)[run.order[k]];
  run.given.push(given);
  if (helped) run.helped = [...(run.helped || []), k];
  if (!run.practice) localStorage.setItem(KEY(id), JSON.stringify(run));
  return isRight(q, given);
}
export const missed = (id, run) => run.order.filter((qi, k) => k < run.given.length && (run.helped?.includes(k) || !isRight(testOf(id, run.seed)[qi], run.given[k])));

// Saves a finished run. Practice only shortens the list of mistakes; a topic once passed stays passed.
export function finish(id, run) {
  const wrong = missed(id, run); const of = run.order.length; const right = of - wrong.length;
  if (run.practice) { store.saveTest(id, { wrong }); return { right, of, wrong, practice: true }; }
  localStorage.removeItem(KEY(id));
  return { right, of, wrong, ...score(id, right, of, { wrong, n: run.n }) };
}
export function score(id, right, of, extra = {}) {
  const pct = Math.floor((right / of) * 100); const passed = right / of >= PASS; const prev = result(id);
  store.saveTest(id, { best: Math.max(prev?.best || 0, pct), last: pct, tries: (prev?.tries || 0) + 1, passedAt: prev?.passedAt || (passed ? Date.now() : 0), ...extra });
  return { pct, passed };
}
export const hasPassed = (id) => !!result(id)?.passedAt;
