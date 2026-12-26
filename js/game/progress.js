// What is unlocked, stars, XP, and which words enter the review schedule.
import { store } from '../store.js';
import { addCard, review } from '../srs.js';
import { UNITS, unitsOf } from './units.js';
import { grammarCards } from './grammar.js';

const game = () => store.get().game;
const key = (unit, step) => `${unit.id}/${step.key}`;

export const PASS = 0.8;
export const stepResult = (unit, step) => game().steps[key(unit, step)];
export const unitPassed = (unit) => !!game().steps[`${unit.id}/boss`];

// Each level can be started directly; inside a level the challenge opens the next unit.
export function unitOpen(unit) {
  const list = unitsOf(unit.lvl);
  return unit.n === 1 || unitPassed(unit) || unitPassed(list[unit.n - 2]);
}
export function stepState(unit, step) {
  if (stepResult(unit, step)) return 'done';
  if (!unitOpen(unit)) return 'locked';
  if (step.kind === 'boss' || unitPassed(unit)) return 'open'; // the challenge may be tried early to skip ahead
  const i = unit.steps.indexOf(step);
  return i === 0 || stepResult(unit, unit.steps[i - 1]) ? 'open' : 'locked';
}
export function currentStep(lvl) {
  const unit = unitsOf(lvl).find((u) => !unitPassed(u));
  if (!unit) return null;
  return { unit, step: unit.steps.find((s) => !stepResult(unit, s)) };
}

export const xpToday = () => game().days[store.today()] || 0;
export const gameLevel = () => game().level || [...store.get().daily.levels].sort()[0] || 'a2';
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
