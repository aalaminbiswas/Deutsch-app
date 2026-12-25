// Sanity checks for content files: node scripts/check-content.mjs
import { LEVELS } from '../data/levels.js';
import VERBS from '../data/words/verbs.js';
import INFO from '../data/info.js';
import { PATH, PHRASES } from '../data/path.js';
import DIALOGS from '../data/dialogs/index.js';
import STORIES from '../data/stories/index.js';
import { WORDS } from '../data/words/index.js';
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
WORDS.forEach((w) => { if (Array.isArray(w.ex)) w.ex.forEach((e) => { if (!e[1] || !e[2]) err(`word ${w.id}: example not translated`); }); });
for (const lv of LEVELS) {
  const themes = PATH[lv.id].map((u) => u[0]); const topics = PATH[lv.id].flatMap((u) => u.slice(1));
  lv.data.vocab.forEach((th) => { if (themes.filter((x) => x === th.id).length !== 1) err(`path: theme ${th.id} must appear once`); });
  lv.data.grammar.forEach((g) => { if (topics.filter((x) => x === g.id).length !== 1) err(`path: grammar ${g.id} must appear once`); });
  if (themes.length !== lv.data.vocab.length || topics.length !== lv.data.grammar.length) err(`path ${lv.id}: unknown id`);
}
{ const rm = LEVELS.flatMap((l) => l.data.redemittel.map((r) => r.id)); const used = Object.values(PHRASES);
  rm.forEach((id) => { if (used.filter((x) => x === id).length !== 1) err(`path: phrases ${id} must appear once`); });
  const all = LEVELS.flatMap((l) => l.data.vocab.map((v) => v.id)); [...Object.keys(PHRASES), ...Object.keys(DIALOGS)].forEach((id) => { if (!all.includes(id)) err(`unknown unit ${id}`); }); }
Object.entries(DIALOGS).forEach(([id, d]) => {
  if (!d.title?.bn || !d.title?.en) err(`dialog ${id}: title`);
  d.lines.forEach((l, i) => { if (l.length !== 4 || l.some((x) => !x)) err(`dialog ${id} line ${i}`); if (l[0] === 'du' && l[1].split(' ').length > 12) err(`dialog ${id} line ${i}: too long to build`); });
  if (d.lines.filter((l) => l[0] === 'du').length < 3) err(`dialog ${id}: learner needs 3+ lines`);
  checkQs(`dialog ${id}`, d.q);
});
Object.entries(STORIES).forEach(([id, st]) => {
  const theme = LEVELS.flatMap((l) => l.data.vocab).find((v) => v.id === id);
  if (!theme) { err(`story ${id}: unknown unit`); return; }
  const heads = theme.words.map((w) => w[0].split(',')[0].trim());
  const taught = st.scenes.flatMap((s) => s.words);
  if ([...taught].sort().join() !== [...heads].sort().join()) err(`story ${id}: scenes must teach each word of the unit once`);
  st.scenes.forEach((sc, n) => {
    const at = `story ${id} scene ${n + 1}`;
    if (sc.beats.filter((b) => b.word).map((b) => b.word).sort().join() !== [...sc.words].sort().join()) err(`${at}: word cards and word list differ`);
    ['write', 'speak'].forEach((k) => { if (!sc.beats.some((b) => b[k] || (k === 'write' && b.free))) console.log(`note: ${at} has no ${k} task`); });
    sc.beats.forEach((b, i) => {
      const text = b.tell || b.line || b.build || b.write || b.speak || b.model || b.truth;
      if (text && (text.length !== 3 || text.some((x) => !x))) err(`${at} beat ${i}: needs German, Bengali and English`);
      if (b.options && !(b.answer < b.options.length)) err(`${at} beat ${i}: answer`);
      if (b.guess && (!sc.words.includes(b.guess) || !b.tell || b.options.some((o) => o.length !== 2))) err(`${at} beat ${i}: guess`);
      if (b.recall && !sc.words.includes(b.recall)) err(`${at} beat ${i}: recall`);
      if (b.truth && (typeof b.answer !== 'boolean' || !b.why?.bn || !b.why?.en)) err(`${at} beat ${i}: truth`);
      if (b.use && !b.model[0].toLowerCase().includes(b.use.toLowerCase())) err(`${at} beat ${i}: model does not use ${b.use}`);
      if (b.options && !b.ask && !b.guess && b.options.some((o) => o.length !== 3)) err(`${at} beat ${i}: options need three languages`);
    });
  });
});
const count = (k) => LEVELS.reduce((n, l) => n + l.data[k].length, 0);
console.log(`grammar ${count('grammar')}, vocab themes ${count('vocab')} (${LEVELS.reduce((n, l) => n + l.data.vocab.reduce((m, t) => m + t.words.length, 0), 0)} words), reading ${count('reading')}, listening ${count('listening')}, writing ${count('writing')}, redemittel ${count('redemittel')}, exams ${count('exams')}, verbs ${VERBS.length}, info ${INFO.length}`);
if (errors) { console.error(`${errors} problem(s)`); process.exit(1); } else console.log('✓ content OK');
