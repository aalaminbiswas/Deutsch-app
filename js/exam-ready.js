// How ready is the learner for Goethe and telc? One number per skill, from the learner's own results:
// reading, listening and Sprachbausteine from practice exams (right answers in the newest try of each test),
// writing and speaking from the self-check lists, because the app cannot correct free texts.
import { store } from './store.js';
import { level } from '../data/levels.js';
import { PASS } from './exam-score.js';

export const SKILLS = ['lesen', 'bausteine', 'hoeren', 'schreiben', 'sprechen'];
const TESTED = ['lesen', 'bausteine', 'hoeren'];

// The scored areas have the names used in the exams (see scoreExam).
export function skillOfArea(name) {
  if (/^lese/i.test(name)) return 'lesen'; // also "Leseverstehen + Sprachbausteine" in older results
  if (/^hör/i.test(name)) return 'hoeren';
  return /baustein|^übung/i.test(name) ? 'bausteine' : null;
}
function skillsOf(ex) {
  const out = new Set();
  ex.sections.forEach((s) => s.parts.forEach((p) => {
    if (p.questions) out.add(skillOfArea(p.group || s.name));
    else if (p.check) out.add(s.id);
  }));
  return out;
}

const newest = (runs, skill) => [...runs].reverse().map((r) => (r.sections || []).filter((a) => skillOfArea(a.name) === skill)).find((areas) => areas.length) || [];

function tested(exams, skill) {
  const areas = exams.flatMap((ex) => newest(store.get().exams[ex.id] || [], skill));
  const count = areas.reduce((n, a) => n + a.count, 0);
  return count ? { share: areas.reduce((n, a) => n + a.right, 0) / count, count } : null;
}
function selfChecked(exams, tasks, skill) {
  const lists = store.get().selfcheck;
  const keys = [...tasks.map((x) => x.id), ...exams.flatMap((ex) => ex.sections.flatMap((s, si) => (s.id === skill ? s.parts.map((_, pi) => `${ex.id}/${si}-${pi}`) : [])))];
  const found = keys.map((k) => lists[k]).filter(Boolean);
  const count = found.reduce((n, c) => n + c.of, 0);
  return count ? { share: found.reduce((n, c) => n + c.ticked, 0) / count, count } : null;
}

// { skill: { share: 0–1 or null, count, ok, exam } } ; a skill that this exam does not have is missing.
// `exam` is the test to take next for this skill: one without a result, else the one taken longest ago.
export function readiness(lid, provider) {
  const { data } = level(lid);
  const exams = data.exams.filter((e) => e.provider === provider);
  const out = {};
  for (const skill of SKILLS) {
    const having = exams.filter((ex) => skillsOf(ex).has(skill));
    if (!having.length) continue;
    const tasks = data.writing.filter((w) => w.check && [provider, 'both'].includes(w.exam) && (w.type === 'speak' ? 'sprechen' : 'schreiben') === skill);
    const r = TESTED.includes(skill) ? tested(having, skill) : selfChecked(having, tasks, skill);
    const lastRun = (ex) => (store.get().exams[ex.id] || []).filter((x) => newest([x], skill).length).at(-1)?.at || 0;
    out[skill] = { share: r ? r.share : null, count: r?.count || 0, ok: !!r && r.share >= PASS, exam: [...having].sort((a, b) => lastRun(a) - lastRun(b))[0].id };
  }
  return out;
}
