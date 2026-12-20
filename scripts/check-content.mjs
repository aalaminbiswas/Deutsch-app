// Sanity checks for content files: node scripts/check-content.mjs
import { LEVELS } from '../data/levels.js';
import VERBS from '../data/verbs.js';
import INFO from '../data/info.js';
let errors = 0; const ids = new Set();
const err = (m) => { errors++; console.error('✗', m); };
const checkQs = (where, qs = []) => qs.forEach((q, i) => {
  if (!q.q || !Array.isArray(q.options) || q.options.length < 2) err(`${where} q${i}: bad question`);
  if (!(q.answer >= 0 && q.answer < q.options.length)) err(`${where} q${i}: answer out of range`);
});
for (const lv of LEVELS) {
  const d = lv.data;
  for (const [sec, items] of Object.entries(d)) for (const it of items) {
    if (ids.has(it.id)) err(`duplicate id ${it.id}`); ids.add(it.id);
    if (!it.de || !it.title && sec !== 'exams') err(`${it.id}: missing de/title`);
    if (sec === 'grammar') { if (!it.explain?.bn || !it.explain?.en) err(`${it.id}: explain`); checkQs(it.id, it.exercises); }
    if (sec === 'vocab') it.words.forEach((w, i) => { if (w.length < 3) err(`${it.id} word ${i}`); });
    if (sec === 'reading' || sec === 'listening') checkQs(it.id, it.questions);
    if (sec === 'listening' && !it.lines?.length) err(`${it.id}: no lines`);
    if (sec === 'writing' && (!it.task || !it.model)) err(`${it.id}: task/model`);
    if (sec === 'redemittel') it.phrases.forEach((p, i) => { if (p.length !== 3) err(`${it.id} phrase ${i}`); });
    if (sec === 'exams') it.sections.forEach((s) => s.parts.forEach((p, pi) => { checkQs(`${it.id}/${s.id}/${pi}`, p.questions); if (!p.questions && !p.task) err(`${it.id}/${s.id}/${pi}: empty part`); }));
  }
}
const inf = new Set(); VERBS.forEach((v) => { if (inf.has(v.inf)) err(`dup verb ${v.inf}`); inf.add(v.inf); if (!v.en || !v.bn) err(`verb ${v.inf} meaning`); });
INFO.forEach((p) => { if (!p.id || !p.md) err(`info page ${p.id}`); });
const count = (k) => LEVELS.reduce((n, l) => n + l.data[k].length, 0);
console.log(`grammar ${count('grammar')}, vocab themes ${count('vocab')} (${LEVELS.reduce((n, l) => n + l.data.vocab.reduce((m, t) => m + t.words.length, 0), 0)} words), reading ${count('reading')}, listening ${count('listening')}, writing ${count('writing')}, redemittel ${count('redemittel')}, exams ${count('exams')}, verbs ${VERBS.length}, info ${INFO.length}`);
if (errors) { console.error(`${errors} problem(s)`); process.exit(1); } else console.log('✓ content OK');
