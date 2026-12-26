// The plan for today: review and mistakes first, then the next lesson, then a listening or speaking task.
// state.plan: { day, minutes, level, items: [{ kind, min, done?, unit?, step?, sec?, id? }] }
//   kind 'review' | 'mistakes' | 'lesson' (unit, step) | 'task' (unit + step of a scene, or sec + id from the library)
// The plan is made once a day, so that finished work stays visible with a tick instead of being replaced.
import { store } from '../store.js';
import { dueIds } from '../srs.js';
import { level } from '../../data/levels.js';
import { unitById, unitsOf } from './units.js';
import { openMistakes } from './mistakes.js';
import { gameLevel, currentStep, stepResult, stepState, unitPassed } from './progress.js';

export const PLAN_MINUTES = [15, 30, 45, 60];
const SLACK = 3; // minutes a plan may be too long
const TASK_MIN = 8;
const STEP_MIN = { story: 10, listen: 7, hear: 8, say: 7, live: 9 };
const stepMin = (step) => STEP_MIN[step.kind] || 6;
const between = (n, lo, hi) => Math.max(lo, Math.min(hi, Math.ceil(n)));

const midnight = () => new Date().setHours(0, 0, 0, 0);
const today = (at) => (at || 0) >= midnight();
const stepOf = (item) => { const unit = unitById(item.unit); return { unit, step: unit?.steps.find((s) => s.key === item.step) }; };

// ---------- what can be planned ----------
// Lessons from the unit the learner is in, then from the ones after it.
function lessons(lvl) {
  const here = currentStep(lvl);
  if (!here) return [];
  return unitsOf(lvl).filter((u) => !unitPassed(u) && u.place >= here.unit.place).flatMap((unit) => unit.steps.filter((s) => !stepResult(unit, s)).map((step) => ({ kind: 'lesson', unit: unit.id, step: step.key, min: stepMin(step) })));
}
const lessonsToday = (lvl) => unitsOf(lvl).flatMap((unit) => unit.steps.filter((s) => today(stepResult(unit, s)?.at)).map((step) => ({ kind: 'lesson', unit: unit.id, step: step.key, min: stepMin(step), done: true })));
const libraryAt = (id) => { const s = store.get(); return Math.max(s.quiz[id]?.at || 0, s.done[id]?.at || 0, s.selfcheck[id]?.at || 0, s.tests[id]?.at || 0); };
// Tasks never done come first, then the ones done longest ago. Scenes from finished units come back this way.
function tasks(lvl, skill) {
  const { data } = level(lvl);
  const own = skill === 'listen' ? data.listening.map((x) => ['listening', x.id]) : data.writing.filter((w) => w.type === 'speak').map((w) => ['writing', w.id]);
  const modes = skill === 'listen' ? ['listen', 'phone'] : ['read'];
  const scenes = unitsOf(lvl).flatMap((unit) => unit.steps.filter((s) => modes.includes(s.kind) && stepResult(unit, s)).map((s) => ({ unit: unit.id, step: s.key, at: stepResult(unit, s).at })));
  // Listening and speaking steps of finished units: the ones never done, then all of them again from time to time.
  const kinds = skill === 'listen' ? ['hear'] : ['say', 'live'];
  const talks = unitsOf(lvl).flatMap((unit) => unit.steps.filter((s) => kinds.includes(s.kind) && (unitPassed(unit) || stepResult(unit, s))).map((s) => ({ unit: unit.id, step: s.key, at: stepResult(unit, s)?.at || 0 })));
  return [...talks, ...own.map(([sec, id]) => ({ lvl, sec, id, at: libraryAt(id) })), ...scenes]
    .filter((x) => !today(x.at)).sort((a, b) => a.at - b.at).map(({ at, ...x }) => ({ kind: 'task', skill, min: TASK_MIN, ...x }));
}

function fill(kept, minutes, lvl) {
  const items = [...kept, ...lessonsToday(lvl).filter((l) => !kept.some((i) => i.unit === l.unit && i.step === l.step))];
  const has = (kind) => items.some((i) => i.kind === kind);
  const left = () => minutes + SLACK - items.reduce((n, i) => n + i.min, 0);
  const steps = lessons(lvl).filter((l) => !items.some((i) => i.unit === l.unit && i.step === l.step));
  const reserve = has('lesson') || !steps.length ? 0 : steps[0].min; // the first lesson always has a place
  const add = (item, spare = 0) => { if (item && item.min + spare <= left()) items.push(item); };
  const due = Math.min(15, dueIds().length); const wrong = Math.min(10, openMistakes().length);
  if (due && !has('review')) add({ kind: 'review', min: between(due * 0.4, 2, 6) }, reserve);
  if (wrong && !has('mistakes')) add({ kind: 'mistakes', min: between(wrong * 0.5, 2, 5) }, reserve);
  if (reserve) add(steps.shift());
  const skills = Math.floor(midnight() / 864e5) % 2 ? ['listen', 'speak'] : ['speak', 'listen']; // takes turns from day to day
  const nextTask = () => skills.filter((s) => !items.some((i) => i.skill === s)).map((s) => tasks(lvl, s)[0]).find(Boolean);
  if (!has('task')) add(nextTask());
  add(steps.shift()); add(steps.shift());
  if (items.filter((i) => i.kind === 'task').length < 2) add(nextTask());
  while (steps.length && steps[0].min <= left()) add(steps.shift());
  const order = ['review', 'mistakes', 'lesson', 'task'];
  return items.sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind));
}

// ---------- today's plan ----------
function finished(item) {
  if (item.kind === 'review') return !dueIds().length;
  if (item.kind === 'mistakes') return !openMistakes().length;
  if (item.sec) return today(libraryAt(item.id));
  const { unit, step } = stepOf(item);
  return today(stepResult(unit, step)?.at);
}
// Content may change with an update, and a passed challenge skips the lessons before it.
function valid(item) {
  if (item.kind === 'review' || item.kind === 'mistakes') return true;
  if (item.sec) return !!level(item.lvl)?.data[item.sec].some((x) => x.id === item.id);
  const { unit, step } = stepOf(item);
  return !!step && (item.done || item.kind === 'task' || !unitPassed(unit) || finished(item));
}

export function todayPlan() {
  const s = store.get();
  const minutes = s.settings.planMinutes; const lvl = gameLevel(); const day = store.today();
  const old = s.plan?.day === day ? s.plan : null;
  let items = (old?.items || []).filter(valid);
  let changed = false;
  items.forEach((i) => { if (!i.done && finished(i)) { i.done = true; changed = true; } });
  // The learner went on in another unit: plan the next lessons there.
  const lesson = items.find((i) => i.kind === 'lesson' && !i.done);
  if (lesson && currentStep(lvl)?.unit.id !== lesson.unit) items = items.filter((i) => i.kind !== 'lesson' || i.done);
  if (old && items.length === old.items.length && old.minutes === minutes && old.level === lvl) {
    if (changed) store.save();
    return old;
  }
  const same = old && old.minutes === minutes && old.level === lvl;
  s.plan = { day, minutes, level: lvl, items: fill(items.filter((i) => i.done || same), minutes, lvl) };
  store.save();
  return s.plan;
}
// The review and the mistakes are done after one round, even if more are waiting.
export function planDone(kind) {
  const item = todayPlan().items.find((i) => i.kind === kind);
  if (item && !item.done) { item.done = true; store.save(); }
}

export function itemHref(item) {
  if (item.kind === 'review' || item.kind === 'mistakes') return `#/play/${item.kind}`;
  return item.sec ? `#/level/${item.lvl}/${item.sec}/${item.id}` : `#/play/${item.unit}/${item.step}`;
}
export const itemLocked = (item) => { if (item.done || !item.unit) return false; const { unit, step } = stepOf(item); return stepState(unit, step) === 'locked'; };
export const itemStep = stepOf;
export const plannedTask = (id) => (store.get().plan?.day === store.today() ? store.get().plan.items.find((i) => i.id === id) : null);
