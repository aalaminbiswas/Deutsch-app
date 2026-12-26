// The big test at the end of a cheat sheet: parsing, checking and the result. No DOM here, so it can be tested in Node.
import { store } from './store.js';
import { norm, shuffle } from './game/exercises.js';
import { TESTS } from '../data/cheats/index.js';

export const PASS = 0.9; // share of right answers needed

// '{বাংলা~English}' follows the language of the explanations.
export const inLang = (text, lang) => text.replace(/\{([^~{}]*)~([^{}]*)\}/g, (_, bn, en) => (lang === 'bn' ? bn : en));

// 'question | answer' has to be written, 'question | right | wrong | wrong' is chosen.
export function parseTest(groups) {
  return groups.flatMap(([bn, en, list]) => list.map((line) => {
    const [text, right, ...wrong] = line.split(' | ').map((s) => s.trim());
    return { text, why: { bn, en }, ...(wrong.length ? { options: [right, ...wrong], answers: [right] } : { answers: right.split(' // ') }) };
  }));
}
const cache = {};
export const testOf = (id) => (cache[id] ||= parseTest(TESTS[id] || []));

// Endings are what is tested here, so there is no mercy for typos. Capital letters and ae/oe/ue/ss do not matter.
export const isRight = (q, given) => (q.options ? given === q.answers[0] : q.answers.some((a) => norm(a) === norm(given || '')));
export const solved = (q, answer = q.answers[0]) => (q.text.includes('___') ? q.text.replace('___', answer) : `${q.text} ${answer}`);

// ---------- a run: { n, order: [question], given: [answer] }, kept on the phone until it is finished ----------
const KEY = (id) => `draft:cheat:${id}`;
const start = (id, order) => ({ n: testOf(id).length, order: shuffle(order), given: [] });
export function loadRun(id) {
  try { const run = JSON.parse(localStorage.getItem(KEY(id))); return run?.n === testOf(id).length && run.given.length ? run : null; } catch { return null; }
}
export const newRun = (id) => start(id, testOf(id).map((_, i) => i));
export const wrongOf = (id) => (store.get().cheats[id]?.wrong || []).filter((i) => testOf(id)[i]);
export const practiceRun = (id) => ({ ...start(id, wrongOf(id)), practice: true });
export function answer(id, run, given) {
  const q = testOf(id)[run.order[run.given.length]];
  run.given.push(given);
  if (!run.practice) localStorage.setItem(KEY(id), JSON.stringify(run));
  return isRight(q, given);
}
export const missed = (id, run) => run.order.filter((qi, k) => k < run.given.length && !isRight(testOf(id)[qi], run.given[k]));

// Saves a finished run. Practice only shortens the list of mistakes; a sheet once passed stays passed.
export function finish(id, run) {
  const wrong = missed(id, run); const of = run.order.length; const right = of - wrong.length;
  if (run.practice) { store.saveCheat(id, { wrong }); return { right, of, wrong, practice: true }; }
  localStorage.removeItem(KEY(id));
  const pct = Math.floor((right / of) * 100); const passed = right / of >= PASS;
  const prev = store.get().cheats[id];
  store.saveCheat(id, { best: Math.max(prev?.best || 0, pct), last: pct, tries: (prev?.tries || 0) + 1, passedAt: prev?.passedAt || (passed ? Date.now() : 0), wrong });
  return { right, of, wrong, pct, passed };
}
export const hasPassed = (id) => !!store.get().cheats[id]?.passedAt;
