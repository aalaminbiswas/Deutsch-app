// Builds the list of exercises for a step. No DOM here, so it can be tested in Node.
import { drillLesson } from './grammar.js';

export const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const sample = (a, n) => shuffle(a).slice(0, n);

const whole = (head) => head.replace(/\s\(Pl\.\)$/, '');
export const bare = (head) => whole(head).replace(/^(der|die|das|sich)\s/, '');
// Whole phrases ("Wie läuft's?") are taught and labelled differently from single words.
// A verb with its preposition (sich kümmern um) counts as a word.
const PREP = /^\S+ (an|auf|aus|bei|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)$/;
export const isPhrase = (head) => /[.!?…]$|[/(]/.test(whole(head)) || (/\s/.test(bare(head)) && !PREP.test(bare(head)));
export const newLabel = (head) => (/[.!?…]$/.test(head) ? 'ex_new_phrase' : isPhrase(head) && !/[/(]/.test(head) ? 'ex_new_expr' : 'ex_new');
export const tokens = (s) => s.replace(/[„“"]/g, '').split(/\s+/).map((x) => x.replace(/[.,!?;:]+$/, '')).filter((x) => x && !/^[–-]$/.test(x));
const MAX_TILES = 10;
const canBuild = (s) => { const n = tokens(s).length; return n >= 3 && n <= MAX_TILES && !/…/.test(s); };

// Accepts ae/oe/ue/ss, any capitalisation and extra spaces.
export const norm = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[.,!?;:'’]/g, '').replace(/\s+/g, ' ').trim();

export function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(row[j] + 1, cur[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = cur;
  }
  return row[b.length];
}
export const closeTypo = (want, got) => want.length > 5 && distance(want, got) === 1;
// Checks a written sentence against all accepted ones. One slip per word in at most two longer
// words counts as a typo; a wrong ending on a short word (ein/einen, mich/mir) does not.
export function compare(text, accepted) {
  const got = norm(text).split(' ');
  let typo = null;
  for (const match of accepted) {
    const want = norm(match).split(' ');
    if (got.join(' ') === want.join(' ')) return { ok: true, match };
    if (got.length !== want.length) continue;
    const off = want.map((w, i) => [w, got[i]]).filter(([w, g]) => w !== g);
    if (off.length <= 2 && off.every(([w, g]) => closeTypo(w, g))) typo = typo || { ok: true, typo: true, match };
  }
  return typo || { ok: false };
}

// Checks a word written from memory. A missing der/die/das or sich is pointed out, not punished.
export function checkRecall(text, w) {
  const core = whole(w.head).replace(/\s\(.*\)$|\s\+ (Akk|Dat)\.$/, ''); // die Überweisung (zum Facharzt), warten auf + Akk.
  const either = core.match(/^der\/die (.+)$/)?.[1]; // der/die Vorgesetzte
  const got = compare(text, [whole(w.head), w.head, core, ...(either ? [`der ${either}`, `die ${either}`] : [])]);
  if (got.ok) return { ok: true, note: got.typo ? 'small_typo' : '' };
  const parts = core.split(' / '); // hell / dunkel: one of them, or both without the slash
  const short = compare(text, [bare(w.head), bare(core), ...(either ? [either] : []), ...(parts.length > 1 ? [...parts, ...parts.map(bare), parts.join(' ')] : [])]);
  return short.ok ? { ok: true, note: (isNoun(w) && parts.length < 2) || either ? 'article_off' : 'whole_form' } : { ok: false, note: '' };
}
// Does the learner's own sentence contain the word, in whatever form it takes?
export const usesWord = (text, stem) => norm(text).includes(norm(stem));

// The example sentence with the word itself blanked out, or null if it appears in another form.
export function gap(w) {
  if (!w.ex) return null;
  const form = bare(w.head);
  const esc = form.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = new RegExp(`(^|[^\\p{L}])(${esc})(?![\\p{L}])`, 'u').exec(w.ex[0]);
  if (!m) return null;
  const at = m.index + m[1].length;
  return { form, before: w.ex[0].slice(0, at), after: w.ex[0].slice(at + form.length) };
}

function distractors(w, pool, n) {
  const usable = pool.filter((x) => x.head !== w.head && x.bn !== w.bn && x.en !== w.en);
  // Closest kind first: a phrase among phrases, a noun among nouns.
  const far = (x) => (isPhrase(x.head) === isPhrase(w.head) ? 0 : 2) + (x.t === w.t ? 0 : 1);
  const out = [];
  for (const x of shuffle(usable).sort((a, b) => far(a) - far(b))) {
    if (out.length === n) break;
    if (!out.some((o) => o.bn === x.bn || o.en === x.en || o.head === x.head)) out.push(x);
  }
  return out;
}
const choice = (type, w, pool, n, extra = {}) => ({ type, w, options: shuffle([w, ...distractors(w, pool, n)]), ...extra });

export const intro = (w) => ({ type: 'intro', w });
export const meaningOf = (w, pool) => choice('meaning', w, pool, 3);
export const wordFor = (w, pool) => choice('word', w, pool, 3);
export const listen = (w, pool) => choice('listen', w, pool, 3);
export const article = (w) => ({ type: 'article', w });
export const cloze = (w, pool) => {
  const g = gap(w); if (!g) return null;
  const e = choice('cloze', w, pool.filter((x) => x.t === w.t), 2);
  return e.options.length === 3 ? { ...e, gap: g } : null; // too few words of the same kind to choose from
};
export const recall = (w) => ({ type: 'recall', w });
export const type = (w) => { const g = gap(w); return g ? { type: 'type', w, gap: g } : null; };
export const build = ([de, bn, en], extra = {}) => (canBuild(de) ? { type: 'build', de, bn, en, tiles: shuffle(tokens(de)), ...extra } : null);
export const match = (words) => ({ type: 'match', words, left: shuffle(words), right: shuffle(words) });
export const question = (q) => { const order = shuffle(q.options.map((_, i) => i)); return { type: 'question', q: q.q, explain: q.explain, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) }; };

const isNoun = (w) => /^(der|die|das)\s/.test(w.head);

// One review question; it gets harder as the word becomes better known.
export function reviewExercise(w, pool, reps = 0, audio = false) {
  const kinds = reps <= 1 ? [meaningOf, wordFor] : [cloze, type, isPhrase(w.head) ? wordFor : recall, ...(isNoun(w) ? [article] : []), ...(audio ? [listen] : [])];
  for (const make of shuffle(kinds)) { const e = make(w, pool); if (e) return { ...e, review: w.card }; }
  return { ...meaningOf(w, pool), review: w.card };
}

// Meaning first guessed from the example sentence; not scored, the word card follows.
export const guess = (w, pool) => (w.ex && gap(w) ? choice('guess', w, pool, 2) : null);
// "In this sentence the word means …": right, or the meaning of a similar word.
export function truth(w, pool) {
  if (!w.ex) return null;
  const right = Math.random() < 0.5;
  const other = right ? w : distractors(w, pool, 1)[0];
  return other ? { type: 'truth', w, claim: other, right } : null;
}
// The learner's own sentence, compared with the example.
export const make = (w) => (w.ex ? { type: 'make', w } : null);
const isVerb = (w) => !isPhrase(w.head) && !isNoun(w) && /(en|ern|eln)$/.test(w.head);
// Verbs change too much to look for (sage … ab), so only other words are checked.
export const mustUse = (w) => (isVerb(w) || isPhrase(w.head) || !gap(w) ? null : bare(w.head));

// New words in small groups: guess, see the card, then recall. Later the words come back mixed,
// in sentences, and one goes into a sentence of the learner's own.
export function wordLesson(words, pool, { warm = [], due = [], audio = false } = {}) {
  const meet = (w) => [isPhrase(w.head) ? null : guess(w, pool), intro(w)];
  const fromMemory = (w) => (isPhrase(w.head) ? wordFor(w, pool) : recall(w));
  const [a, b, ...rest] = words;
  const groups = [[a, b], rest].flatMap((g) => [...g.flatMap(meet), ...shuffle(g).map((w, i) => (i % 2 ? truth(w, pool) || meaningOf(w, pool) : fromMemory(w)))]);
  const practice = [
    ...sample(words.filter(isNoun), 2).map(article),
    ...sample(words.map((w) => cloze(w, pool)).filter(Boolean), 2),
    ...sample(words, 1).map((w) => truth(w, pool)),
    ...sample(words.filter((w) => !isPhrase(w.head)), 1).map(recall),
    ...(audio ? sample(words, 1).map((w) => listen(w, pool)) : []),
    ...due,
  ];
  const sentences = sample(words.filter((w) => w.ex).map((w) => build(w.ex, { w })).filter(Boolean), 2);
  const own = shuffle(words).sort((x, y) => !mustUse(x) - !mustUse(y)).map(make).find(Boolean);
  return [...warm.map((w) => ({ ...fromMemory(w), warm: true })), ...groups, match(words), ...shuffle(practice), ...sentences, own].filter(Boolean);
}
export function grammarLesson(topic) {
  const examples = topic.examples.map((e) => build([e.de, e.bn, e.en])).filter(Boolean);
  const qs = topic.exercises.map(question);
  const half = Math.ceil(qs.length / 2);
  return [{ type: 'rule', topic }, ...qs.slice(0, half), ...examples.slice(0, 1), ...qs.slice(half), ...examples.slice(1, 3)];
}
export function talkLesson(dialog) {
  const mine = [];
  dialog.lines.forEach((l, i) => { if (l[0] === 'du') mine.push(build([l[1], l[2], l[3]], { partner: dialog.lines[i - 1] || null, say: true })); });
  return [{ type: 'dialog', dialog }, ...dialog.q.map(question), ...mine.filter(Boolean)];
}
// After a scene: a short test on its words, with older words that are due mixed in.
export function sceneTest(words, pool, { due = [], audio = false } = {}) {
  const make = [cloze, wordFor, meaningOf, ...(audio ? [listen] : [])];
  const phrases = shuffle(words.filter((w) => isPhrase(w.head))).map((w, i) => make[i % make.length](w, pool) || wordFor(w, pool));
  const single = shuffle(words.filter((w) => !isPhrase(w.head))).map((w) => type(w) || recall(w));
  const sentence = sample(words.map((w) => (w.ex ? build(w.ex, { w }) : null)).filter(Boolean), 1);
  return [...shuffle([...phrases, ...single, ...due]), ...sentence];
}
export function challenge(unit, { audio = false } = {}) {
  const pool = unit.words;
  // In a story unit the single words were practised most, so they are asked first.
  const left = shuffle(pool).sort((a, b) => (unit.story ? isPhrase(a.head) - isPhrase(b.head) : 0)); const out = [];
  const take = (n, make) => { for (let i = 0; i < left.length && n > 0;) { const e = make(left[i], pool); if (e) { out.push(e); left.splice(i, 1); n--; } else i++; } };
  // Where grammar is written, it counts for a third, so nobody passes without it.
  const written = shuffle(unit.topics.flatMap((g) => drillLesson(g).filter((e) => e.type !== 'own')));
  const n = written.length ? { type: 2, cloze: 1, build: 1 } : { type: 3, cloze: 2, build: 2 };
  take(n.type, type);
  take(n.cloze, cloze);
  take(n.build, (w) => (w.ex ? build(w.ex, { w }) : null));
  take(audio ? 1 : 2, wordFor);
  if (audio) take(1, listen);
  const talk = unit.dialog ? talkLesson(unit.dialog).filter((e) => e.type === 'build') : [];
  const rules = unit.topics.flatMap((g) => g.exercises.map(question));
  out.push(...sample(rules, written.length ? 1 : 2), ...written.slice(0, 3), ...sample(talk, 1));
  take(12 - out.length, meaningOf);
  return shuffle(out);
}
