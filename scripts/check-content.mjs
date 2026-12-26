// Sanity checks for content files: node scripts/check-content.mjs
import { LEVELS } from '../data/levels.js';
import VERBS from '../data/words/verbs.js';
import INFO from '../data/info.js';
import { PATH, PHRASES } from '../data/path.js';
import DIALOGS from '../data/dialogs/index.js';
import STORIES from '../data/stories/index.js';
import SCENES from '../data/scenes/index.js';
import DRILLS from '../data/drills.js';
import CHECKLISTS from '../data/checklists.js';
import CHEATS, { GROUPS } from '../data/cheats/index.js';
import RULES from '../data/rules.js';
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
    if (sec === 'exams') it.sections.forEach((s) => s.parts.forEach((p, pi) => { checkQs(`${it.id}/${s.id}/${pi}`, p.questions); if (!p.questions && !p.task) err(`${it.id}/${s.id}/${pi}: empty part`); if (p.check && !CHECKLISTS[p.check]) err(`${it.id}/${s.id}/${pi}: unknown check ${p.check}`); }));
    if (it.check && !CHECKLISTS[it.check]) err(`${it.id}: unknown check ${it.check}`);
  }
}
CHEATS.forEach((c) => {
  if (ids.has(c.id)) err(`duplicate id ${c.id}`); ids.add(c.id);
  if (!GROUPS[c.group] || !['a1', 'a2', 'b1', 'b2'].includes(c.lvl)) err(`cheat ${c.id}: group or level`);
  if (!c.forms) err(`cheat ${c.id}: forms missing`);
  [c.title, c.tip, ...(c.diff ? [c.diff] : [])].forEach((x) => { if (!x?.bn || !x?.en) err(`cheat ${c.id}: text not in both languages`); });
  c.tables.forEach((tb, i) => {
    if (tb.c.length !== (tb.by === 'row' ? tb.rows : tb.heads).length) err(`cheat ${c.id} table ${i}: colours`);
    tb.rows.forEach((r, k) => { if (r.length !== tb.heads.length + 1) err(`cheat ${c.id} table ${i} row ${k}: cells`); });
    [...tb.heads, ...tb.rows.flat()].forEach((x) => { if (![1, 3].includes(x.split('|').length)) err(`cheat ${c.id} table ${i}: "${x}"`); });
  });
  if (c.examples.length !== 3 || c.examples.some((e) => e.length !== 3)) err(`cheat ${c.id}: 3 examples`);
  if (c.quiz.length !== 5) err(`cheat ${c.id}: 5 questions`);
  checkQs(`cheat ${c.id}`, c.quiz);
  (c.more?.rules || []).forEach((id) => { if (!RULES.some((r) => r.id === id)) err(`cheat ${c.id}: unknown rule ${id}`); });
  (c.more?.topics || []).forEach((id) => { if (!ids.has(id)) err(`cheat ${c.id}: unknown topic ${id}`); });
});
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
const voiceOf = new Map(); // a recording is found by its text, so one text has one voice
Object.values(SCENES).flatMap((s) => s.lines).forEach((l) => { if (voiceOf.has(l.t) && voiceOf.get(l.t) !== l.v) err(`scenes: "${l.t}" has two voices`); voiceOf.set(l.t, l.v); });
Object.entries(SCENES).forEach(([id, s]) => {
  const theme = LEVELS.flatMap((l) => l.data.vocab).find((v) => v.id === id);
  if (!theme) { err(`scene ${id}: unknown unit`); return; }
  s.words.forEach((w) => { if (!theme.words.some((r) => r[0] === w)) err(`scene ${id}: ${w} is not in the unit's vocabulary`); });
  s.lines.forEach((l, i) => { if (!l.s || !l.t || !l.bn || !l.en || !['lena', 'jonas', 'tom', 'mia'].includes(l.v)) err(`scene ${id} line ${i}`); });
  const voices = new Map(); s.lines.forEach((l) => { if (voices.has(l.s) && voices.get(l.s) !== l.v) err(`scene ${id}: ${l.s} changes voice`); voices.set(l.s, l.v); });
  const need = { listen: ['ask', 'catch', 'reply', 'say'], read: ['ask', 'written', 'reply', 'say'], phone: ['turns', 'ask', 'catch', 'say'], chat: ['turns', 'written'] }[s.mode];
  if (!need || need.some((k) => !s[k])) { err(`scene ${id}: wrong mode or missing part`); return; }
  (s.ask || []).forEach((a, i) => { if (!a.q.bn || !a.q.en || a.options.some((o) => o.length !== 2)) err(`scene ${id} question ${i}`); });
  (s.catch || []).forEach((c, i) => { if (!s.lines[c.line]?.t.includes(c.options[0])) err(`scene ${id} catch ${i}: first option must be in the line`); });
  (s.written || []).forEach((c, i) => { if (!s.lines[c.line]?.std?.toLowerCase().includes(c.options[0].toLowerCase())) err(`scene ${id} written ${i}: first option must be in the textbook form`); });
  (s.turns || []).forEach((x, i) => {
    if (s.mode === 'phone' && s.lines[x.line + 1]?.t !== x.options[0][0]) err(`scene ${id} turn ${i}: first option must be the next line`);
    if (s.mode === 'chat' && (x.line !== i || !x.task.bn || x.model.length !== 3 || (x.use && !x.model[0].toLowerCase().includes(x.use.toLowerCase())))) err(`scene ${id} turn ${i}`);
  });
  if (s.reply && (!s.lines[s.reply.to] || s.reply.options.some((o) => o.length !== 3))) err(`scene ${id}: reply`);
  if ((s.say && s.say.length !== 3) || !s.where.bn || !s.title.bn) err(`scene ${id}: say, where or title`);
});
Object.entries(STORIES).forEach(([id, st]) => {
  const theme = LEVELS.flatMap((l) => l.data.vocab).find((v) => v.id === id);
  if (!theme) { err(`story ${id}: unknown unit`); return; }
  const heads = theme.words.map((w) => w[0].split(',')[0].trim());
  const taught = [...st.scenes.flatMap((s) => s.words), ...(SCENES[id]?.words || [])];
  if ([...taught].sort().join() !== [...heads].sort().join()) err(`story ${id}: scenes must teach each word of the unit once`);
  st.scenes.forEach((sc, n) => {
    const at = `story ${id} scene ${n + 1}`;
    if (n && sc.recap?.length !== 3) err(`${at}: needs a recap`);
    const told = sc.beats.flatMap((b) => [b.tell, b.line, b.build, b.write, b.options?.[0]]).filter(Array.isArray).map((x) => x[0]);
    sc.beats.forEach((b, i) => { if (['word', 'guess', 'truth', 'recall', 'free', 'speak', 'real', 'tip', 'order'].some((k) => k in b)) err(`${at} beat ${i}: exercises belong into practice, they interrupt the story`); });
    sc.practice.forEach((b, i) => { if (b.guess && !told.includes(b.tell[0])) err(`${at} practice ${i}: the sentence is not in the story`); });
    const all = [...sc.beats, ...sc.practice];
    if (all.filter((b) => b.word).map((b) => b.word).sort().join() !== [...sc.words].sort().join()) err(`${at}: word cards and word list differ`);
    ['write', 'speak'].forEach((k) => { if (!all.some((b) => b[k] || (k === 'write' && b.free))) console.log(`note: ${at} has no ${k} task`); });
    all.forEach((b, i) => {
      const text = b.tell || b.line || b.build || b.write || b.speak || b.model || b.truth;
      if (text && (text.length !== 3 || text.some((x) => !x))) err(`${at} beat ${i}: needs German, Bengali and English`);
      if (b.options && !(b.answer < b.options.length)) err(`${at} beat ${i}: answer`);
      if (b.guess && (!sc.words.includes(b.guess) || !b.tell || b.options.some((o) => o.length !== 2))) err(`${at} beat ${i}: guess`);
      if (b.real && b.real.length !== 4) err(`${at} beat ${i}: real`);
      if (b.hear && (b.hear.length !== 3 || b.hear.some((o) => o.length !== 2))) err(`${at} beat ${i}: hear`);
      if (b.recall && !sc.words.includes(b.recall)) err(`${at} beat ${i}: recall`);
      if (b.truth && (typeof b.answer !== 'boolean' || !b.why?.bn || !b.why?.en)) err(`${at} beat ${i}: truth`);
      if (b.use && !b.model[0].toLowerCase().includes(b.use.toLowerCase())) err(`${at} beat ${i}: model does not use ${b.use}`);
      if (b.options && !b.ask && !b.guess && b.options.some((o) => o.length !== 3)) err(`${at} beat ${i}: options need three languages`);
    });
  });
});
const topicIds = LEVELS.flatMap((l) => l.data.grammar.map((g) => g.id));
Object.entries(DRILLS).forEach(([id, list]) => {
  if (!topicIds.includes(id)) err(`drills ${id}: unknown grammar topic`);
  ['fill', 'turn', 'own'].forEach((k) => { if (!list.some((d) => d.kind === k)) err(`drills ${id}: no ${k} task`); });
  list.forEach((d, i) => {
    const at = `drill ${id} ${i}`;
    const texts = d.kind === 'own' ? [d.task, d.model] : d.kind === 'turn' ? [d.task, d.meaning, d.why] : [d.meaning, d.why];
    if (texts.some((x) => !x?.bn || !x?.en)) err(`${at}: needs Bengali and English`);
    if (d.kind === 'fill' && d.text.split('___').length !== 2) err(`${at}: needs exactly one gap`);
    if (d.kind === 'own' && !d.pattern.test(d.model.de)) err(`${at}: the model does not fit its own pattern`);
  });
});
const count = (k) => LEVELS.reduce((n, l) => n + l.data[k].length, 0);
console.log(`grammar ${count('grammar')}, vocab themes ${count('vocab')} (${LEVELS.reduce((n, l) => n + l.data.vocab.reduce((m, t) => m + t.words.length, 0), 0)} words), reading ${count('reading')}, listening ${count('listening')}, writing ${count('writing')}, redemittel ${count('redemittel')}, exams ${count('exams')}, verbs ${VERBS.length}, info ${INFO.length}`);
if (errors) { console.error(`${errors} problem(s)`); process.exit(1); } else console.log('✓ content OK');
