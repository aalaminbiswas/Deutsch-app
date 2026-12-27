// What is unlocked, stars, XP, and which words enter the review schedule.
import { store } from '../store.js';
import { addCard, review } from '../srs.js';
import { UNITS, unitsOf } from './units.js';
import { grammarCards } from './grammar.js';
import { allPaused } from './paused.js';
import { onlyLevel } from '../my-level.js';

const game = () => store.get().game;
const key = (unit, step) => `${unit.id}/${step.key}`;

export const PASS = 0.8;
export const stepResult = (unit, step) => game().steps[key(unit, step)];
export const unitPassed = (unit) => !!game().steps[`${unit.id}/boss`];

// By default every unit can be started in any order, and the steps inside it open one after the other.
// With the setting off, the challenge of a unit opens the next one. A unit that was started stays open.
export const allUnitsOpen = () => store.get().settings.openUnits;
export function unitOpen(unit) {
  const list = unitsOf(unit.lvl);
  return allUnitsOpen() || unit.place === 0 || unitPassed(list[unit.place - 1]) || unit.steps.some((s) => stepResult(unit, s));
}
export function stepState(unit, step) {
  if (stepResult(unit, step)) return 'done';
  if (step.kind === 'live') return 'open'; // also listed at #/talks, where they can be played in any order
  if (!unitOpen(unit)) return 'locked';
  if (unitPassed(unit)) return 'open';
  if (step.kind === 'boss' && !allUnitsOpen()) return 'open'; // the challenge may be tried early to open the next unit
  // Nobody can listen and speak aloud everywhere, so the challenge does not wait for these steps.
  const before = unit.steps.slice(0, unit.steps.indexOf(step)).filter((s) => !['hear', 'say', 'live'].includes(s.kind)).at(-1);
  return !before || stepResult(unit, before) ? 'open' : 'locked';
}
// Where to go on: the unit played last (also if the lesson is not finished yet), or the next one after it that is not finished yet.
export function currentStep(lvl) {
  const units = unitsOf(lvl);
  const paused = allPaused();
  const playedAt = (u) => Math.max(0, ...u.steps.map((s) => Math.max(stepResult(u, s)?.at || 0, paused[key(u, s)]?.at || 0)));
  const last = units.reduce((a, b) => (playedAt(b) > playedAt(a) ? b : a));
  const open = units.filter((u) => !unitPassed(u) && unitOpen(u));
  const unit = open.find((u) => u.place >= last.place) || open[0];
  if (!unit) return null;
  return { unit, step: unit.steps.find((s) => !stepResult(unit, s)) };
}

export const xpToday = () => game().days[store.today()] || 0;
export const gameLevel = () => onlyLevel || game().level || [...store.get().daily.levels].sort()[0] || 'a2';
export function setGameLevel(l) { game().level = l; store.save(); }

export function starsFor(mistakes) { return mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1; }

function addXp(n) {
  const g = game();
  g.xp += n;
  g.days[store.today()] = xpToday() + n;
}
function learnWords(words) {
  const { daily } = store.get();
  words.forEach((w) => {
    daily.learned[w.id] = daily.learned[w.id] || store.today();
    if (addCard(w.card)) review(w.card, 2); // first review tomorrow
  });
}
const learnGrammar = (topic) => grammarCards(topic.id).forEach((id) => { if (addCard(id)) review(id, 2); });
// Topics finished before written practice existed join the review too. Runs at every start.
export function catchUpGrammar() {
  let added = false;
  UNITS.forEach((u) => u.steps.filter((s) => s.kind === 'grammar' && stepResult(u, s)).forEach((s) => {
    grammarCards(s.topic.id).forEach((id) => { added = addCard(id) || added; });
  }));
  if (added) store.save();
}
// Returns the XP earned.
export function finishStep(unit, step, { stars, firstTry }) {
  const g = game();
  const id = key(unit, step);
  const xp = 5 + firstTry + (step.kind === 'boss' ? 20 : 0);
  g.steps[id] = { stars: Math.max(stars, g.steps[id]?.stars || 0), at: Date.now() };
  if (step.words) learnWords(step.words);
  if (step.topic) learnGrammar(step.topic);
  if (step.kind === 'boss') { learnWords(unit.words); unit.topics.forEach(learnGrammar); }
  addXp(xp);
  store.touch(); store.save();
  return xp;
}
export function finishReview(firstTry) {
  addXp(firstTry);
  store.touch(); store.save();
  return firstTry;
}
