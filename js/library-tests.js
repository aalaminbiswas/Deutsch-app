// Builds the big test of a library topic from its own content plus the extra questions in data/tests/.
// The question at a given place is always the same one (mistakes are remembered by place); only the wrong options change with `seed`.
import { WORD_LEVELS } from '../data/levels.js';
import { themeWords } from '../data/words/index.js';
import GRAMMAR from '../data/tests/grammar.js';
import TEXTS from '../data/tests/texts.js';
import { bare, checkRecall, compare, gap, isPhrase } from './game/exercises.js';
import { checkDrill, drillsOf } from './game/grammar.js';
import { parseTest } from './big-test.js';

const both = (bn, en) => `{${bn}~${en}}`;
const why = (bn, en = bn) => ({ bn, en });
const DICTATION = { bn: 'শুনে লেখো', en: 'Listen and write' };
const HEAR = { bn: 'শোনো: এর মানে কী?', en: 'Listen: what does it mean?' };
const MEANING = { bn: 'মানে কী?', en: 'What does it mean?' };
const GERMAN = { bn: 'জার্মানে কোনটা?', en: 'Which one is it in German?' };
const RECALL = { bn: 'জার্মানে লেখো', en: 'Write it in German' };

// A small random generator, so that a test left halfway shows the same options again.
function picker(seed, key) {
  let h = 2166136261 ^ seed;
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => { h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 | 0; return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
}
// Three wrong options, the closest kind first.
function others(right, pool, label, far, rnd) {
  const out = [];
  for (const [x] of pool.map((p) => [p, far(p) + rnd()]).sort((a, b) => a[1] - b[1])) {
    if (out.length === 3) break;
    if (x.en !== right.en && x.bn !== right.bn && x.head !== right.head && !out.some((o) => o.en === x.en || o.bn === x.bn) && label(x) !== label(right)) out.push(x);
  }
  return out.map(label);
}
const mcq = (q) => ({ text: q.q, options: q.options, answers: [q.options[q.answer]], why: q.explain || why('') });
const dictation = (de, meaning, reason = meaning) => ({ task: DICTATION, say: de, text: '', answers: [de], done: de, why: reason, check: (given) => compare(given, [de]).ok });

// ---------- grammar ----------
// Some hints are written 'বাংলা · English'.
const hint = (h) => h.replace(/([^·,()]*[\u0980-\u09ff][^·]*) · (.+)$/, (_, bn, en) => both(bn, en));
function grammar(topic) {
  const drills = drillsOf(topic.id).filter((d) => d.kind !== 'own').map((d) => ({
    text: d.kind === 'fill' ? `${d.text} (${hint(d.hint)})` : d.given, task: d.task, meaning: d.meaning, answers: d.answers, done: d.de, why: d.why, check: (given) => checkDrill(given, d).ok,
  }));
  const heard = topic.examples.filter((e) => e.de.split(' ').length <= 10).slice(0, 3).map((e) => dictation(e.de, why(e.bn, e.en)));
  return [...topic.exercises.map(mcq), ...drills, ...parseTest(GRAMMAR[topic.id] || []), ...heard];
}

// ---------- vocabulary: every word is recognised once and written once, nouns also with their article ----------
function vocab(theme, lv, seed) {
  const word = (w) => ({ ...w, head: w.de, ex: w.ex?.[0] });
  const words = themeWords(theme).map(word);
  const pool = [...words, ...lv.data.vocab.filter((th) => th !== theme).flatMap((th) => themeWords(th)).map(word)];
  const meaning = (w) => both(w.bn, w.en);
  const inTheme = new Set(words.map((w) => w.head));
  const first = words.map((w, i) => {
    const rnd = picker(seed, w.head);
    const far = (x) => (isPhrase(x.head) === isPhrase(w.head) ? 0 : 4) + (x.t === w.t ? 0 : 2) + (inTheme.has(x.head) ? 0 : 1);
    const base = { why: reason(w), done: w.head };
    if (i % 3 === 0) return { ...base, task: MEANING, text: w.head, secret: true, options: [meaning(w), ...others(w, pool, meaning, far, rnd)], answers: [meaning(w)] };
    if (i % 3 === 1) return { ...base, task: HEAR, say: w.head, text: '', options: [meaning(w), ...others(w, pool, meaning, far, rnd)], answers: [meaning(w)] };
    return { ...base, task: GERMAN, text: meaning(w), options: [w.head, ...others(w, pool, (x) => x.head, far, rnd)], answers: [w.head] };
  });
  const second = words.map((w, i) => {
    const g = gap(w); const letter = bare(w.head)[0];
    const recall = { task: RECALL, text: meaning(w), hint: `${letter}…`, answers: [w.head], done: w.head, why: reason(w), check: (given) => checkRecall(given, w).ok };
    if (g && (i % 3 !== 1 || isPhrase(w.head))) return { text: `${g.before}___${g.after}`, meaning: why(w.bn, w.en), hint: `${g.form[0]}…`, answers: [g.form], done: w.ex[0], why: reason(w) };
    if (w.head.includes('/')) return recall; // two words in one: hell / dunkel
    if (isPhrase(w.head)) return dictation(w.head, why(w.bn, w.en));
    return i % 3 === 2 ? { ...dictation(w.head, reason(w)), check: (given) => checkRecall(given, w).ok } : recall;
  });
  const articles = words.filter((w) => /^(der|die|das) \S+$/.test(w.head)).filter((_, i) => i % 2 === 0).map((w) => {
    const right = w.head.slice(0, 3);
    return { text: `___ ${bare(w.head)}`, meaning: why(w.bn, w.en), options: [right, ...['der', 'die', 'das'].filter((a) => a !== right)], answers: [right], why: reason(w) };
  });
  return [...first, ...second, ...articles];
}
const reason = (w) => why(`${w.head} = ${w.bn}${w.ex ? ` · ${w.ex[0]}` : ''}`, `${w.head} = ${w.en}${w.ex ? ` · ${w.ex[0]}` : ''}`);

// ---------- useful phrases: understood, completed and written ----------
function redemittel(item, lv, seed) {
  const phrase = ([de, en, bn]) => ({ head: de, en, bn });
  const list = item.phrases.map(phrase); const pool = lv.data.redemittel.flatMap((x) => x.phrases.map(phrase));
  const spoken = (p) => p.head.replace(/…/g, '').replace(/\s+/g, ' ').trim();
  const meaning = (p) => both(p.bn, p.en);
  const own = new Set(list.map((p) => p.head));
  // The word to write: the longest ones of the phrase.
  const gaps = (p) => [...p.head.matchAll(/\p{L}{4,}/gu)].sort((a, b) => b[0].length - a[0].length);
  const blank = (p, m) => ({ text: `${p.head.slice(0, m.index)}___${p.head.slice(m.index + m[0].length)}`, meaning: why(p.bn, p.en), hint: `${m[0][0]}…`, answers: [m[0]], why: why(`${p.head} = ${p.bn}`, `${p.head} = ${p.en}`) });
  return list.flatMap((p, i) => {
    const far = (x) => (own.has(x.head) ? 0 : 0.5); const rnd = picker(seed, p.head); const [a, b] = gaps(p);
    const base = { why: why(`${p.head} = ${p.bn}`, `${p.head} = ${p.en}`), done: p.head, heard: spoken(p) };
    const known = i % 2 ? { ...base, task: HEAR, say: spoken(p), text: '', options: [meaning(p), ...others(p, pool, meaning, far, rnd)], answers: [meaning(p)] }
      : { ...base, task: GERMAN, text: meaning(p), options: [p.head, ...others(p, pool, (x) => x.head, far, rnd)], answers: [p.head] };
    const whole = !/[…/]/.test(p.head) && p.head.split(' ').length <= 10;
    return [known, a && blank(p, a), whole ? dictation(p.head, why(p.bn, p.en)) : b && blank(p, b)].filter(Boolean);
  });
}

// ---------- reading and listening ----------
export function parseText(line) {
  const [body, place] = line.split(' # '); const truth = /^([RF]): (.+)$/.exec(body);
  const q = truth ? { text: truth[2], options: ['Richtig', 'Falsch'], answers: [truth[1] === 'R' ? 'Richtig' : 'Falsch'] } : parseTest([['', '', [body]]])[0];
  return { ...q, why: why(`„${place}“`) };
}
const text = (item) => [...item.questions.map(mcq), ...(TEXTS[item.id] || []).map(parseText)];

const BUILD = { grammar, vocab, redemittel, reading: text, listening: text };
export function findItem(id) {
  for (const lv of WORD_LEVELS) for (const sec of [...Object.keys(BUILD), 'writing']) { const item = lv.data[sec]?.find((x) => x.id === id); if (item) return { lv, sec, item }; }
  return null;
}
export function libraryTest(id, seed) {
  const found = findItem(id);
  return found && BUILD[found.sec] ? BUILD[found.sec](found.item, found.lv, seed) : [];
}
