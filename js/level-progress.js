// How much of a level is finished. Everything that can be finished counts once:
// each step on the path, each library topic (worked through), its big test (passed), and each practice exam (a complete run, and a pass).
import { store } from './store.js';
import { t, lang } from './i18n.js';
import { bar } from './ui.js';
import { LEVELS, SECTIONS } from '../data/levels.js';
import { unitsOf } from './game/units.js';
import { stepResult, unitPassed } from './game/progress.js';
import { hasPassed } from './big-test.js';
import { scoreExam, passed as examPassed } from './exam-score.js';

export const itemsOf = (lv, sec) => (sec === 'exam' ? lv.data.exams : lv.data[sec]) || [];

// Only complete runs of a practice exam count, not single parts of it.
const fullRuns = (ex) => (store.get().exams[ex.id] || []).filter((r) => r.sections?.length === scoreExam(ex, {}).length);
export const isPassed = (sec, item) => (sec === 'exam' ? fullRuns(item).some((r) => examPassed(item, r.sections)) : hasPassed(item.id));

// A grammar topic or word theme that was learned on the path need not be opened in the library again.
function learnedOnPath(lv, sec, item) {
  if (sec === 'vocab') { const unit = unitsOf(lv.id).find((u) => u.id === item.id); return unit ? unitPassed(unit) : !!store.get().game.steps[`${item.id}/boss`]; } // the unit of a locked level is not loaded
  return sec === 'grammar' && unitsOf(lv.id).some((u) => u.steps.some((s) => s.kind === 'grammar' && s.topic === item && stepResult(u, s)));
}
export function isFinished(lv, sec, item) {
  if (isPassed(sec, item)) return true;
  if (sec === 'exam') return fullRuns(item).length > 0;
  return store.isDone(item.id) || !!store.get().quiz[item.id] || learnedOnPath(lv, sec, item);
}

const sum = (list) => ({ done: list.filter(Boolean).length, of: list.length });
const add = (...parts) => {
  const done = parts.reduce((n, p) => n + p.done, 0); const of = parts.reduce((n, p) => n + p.of, 0);
  return { done, of, pct: of ? (done / of) * 100 : 0 };
};
export function sectionProgress(lv, sec) {
  const items = itemsOf(lv, sec);
  const finished = sum(items.map((i) => isFinished(lv, sec, i))); const passed = sum(items.map((i) => isPassed(sec, i)));
  return { ...add(finished, passed), finished, passed };
}
export function levelProgress(lv) {
  const topics = SECTIONS.map((s) => s.id).filter((sec) => sec !== 'exam');
  const each = (test) => add(sum(topics.flatMap((sec) => itemsOf(lv, sec).map((i) => test(sec, i)))));
  const parts = {
    path: add(sum(unitsOf(lv.id).flatMap((u) => u.steps.map((s) => !!stepResult(u, s))))),
    topics: each((sec, i) => isFinished(lv, sec, i)),
    tests: each(isPassed),
    exams: sectionProgress(lv, 'exam'),
  };
  return { ...add(...Object.values(parts)), parts };
}

// One decimal place, so that every finished step moves the number.
export const percent = (pct) => (pct >= 100 ? 100 : Math.min(99.9, Math.round(pct * 10) / 10)).toLocaleString(lang() === 'bn' ? 'bn' : 'en');

// Shown wherever something was just finished.
export function levelLine(lvl) {
  const lv = LEVELS.find((l) => l.id === lvl); if (!lv) return '';
  const p = levelProgress(lv);
  return `<div class="level-line lv-${lvl}"><div class="level-total"><b>${lv.name}: ${percent(p.pct)}% ${t('complete')}</b><span>${p.done}/${p.of}</span></div>${bar(p.pct, `lvl-${lvl}`)}</div>`;
}
