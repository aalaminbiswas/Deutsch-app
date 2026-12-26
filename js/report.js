// Numbers for the progress report: what a level contains and how far the learner is.
import { store } from './store.js';
import { level } from '../data/levels.js';
import { unitsOf } from './game/units.js';
import { drillsOf } from './game/grammar.js';
import { stepResult, unitPassed } from './game/progress.js';

const sum = (list, f) => list.reduce((n, x) => n + f(x), 0);

export function contentOf(lid) {
  const { data } = level(lid); const units = unitsOf(lid);
  return {
    units: units.length, words: sum(units, (u) => u.words.length), stories: units.filter((u) => u.story).length,
    grammar: data.grammar.length, tasks: sum(data.grammar, (g) => g.exercises.length + drillsOf(g.id).length),
    exams: data.exams.filter((e) => e.full).length, reading: data.reading.length, listening: data.listening.length,
  };
}

// What the learner has finished: steps of the path, units, words and grammar topics.
export function progressOf(lid) {
  const units = unitsOf(lid); const { cards } = store.get().srs;
  const steps = units.flatMap((u) => u.steps.map((s) => unitPassed(u) || !!stepResult(u, s)));
  const topics = units.flatMap((u) => u.steps.filter((s) => s.kind === 'grammar').map((s) => unitPassed(u) || !!stepResult(u, s)));
  return {
    share: steps.filter(Boolean).length / steps.length,
    units: units.filter(unitPassed).length,
    words: sum(units, (u) => u.words.filter((w) => cards[w.card]).length),
    grammar: topics.filter(Boolean).length,
  };
}
