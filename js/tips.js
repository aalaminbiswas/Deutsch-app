// What the couple teaches during a lesson: the reason behind an answer, something about the word, or a tip about the unit.
// Texts are Markdown with ** for German; they follow the language chosen for explanations (settings.whyLang).
import TIPS, { GENERAL } from '../data/tips.js';
import GENDERS from '../data/noun-genders.js';
import { WORDS } from '../data/words/index.js';
import { UNITS } from './game/units.js';
import { whyOf, ruleById, diagnose } from './game/why-data.js';
import { whyLang, verdictText } from './game/why.js';
import { partizip, praeteritum } from './conjugate.js';

const bn = () => whyLang() === 'bn';
const T = (b, e) => (bn() ? b : e);
const any = (list) => list[Math.floor(Math.random() * list.length)];

// ---------- the unit ----------
// In turn, starting anywhere: nothing comes twice before everything has come once.
const turn = {};
export function unitTip(unitId) {
  const list = TIPS[unitId] || GENERAL; const key = TIPS[unitId] ? unitId : 'general';
  turn[key] = (turn[key] ?? Math.floor(Math.random() * list.length)) + 1;
  const [kind, b, e] = list[turn[key] % list.length];
  return { kind, text: T(b, e) };
}

// ---------- nouns: where the article comes from ----------
const plain = (head) => head.replace(/\s*\(.*?\)/g, '').replace(/,.*$/, '').trim();
const ENDINGS = [
  ['die', /(ung|heit|keit|schaft|ion|tät|ik|enz|anz|ur)$/], ['das', /(chen|lein|ment|um)$/], ['der', /(ling|ismus|ant|ist)$/],
];
const KNOWN = new Map(); // noun -> article, for the last part of a compound
for (const [a, list] of Object.entries(GENDERS)) for (const n of list.split(' ')) if (n.length > 2) KNOWN.set(n, a);
const NO_COMPOUND = ['Mitglied', 'Hersteller', 'Schriftsteller', 'Protest', 'Beispiel']; // they only look like one
export function nounReason(head) {
  if (/\/|Pl\./.test(head)) return '';
  const [, art, noun] = /^(der|die|das) (\p{Lu}[\p{L}-]+)$/u.exec(plain(head)) || [];
  if (!noun) return '';
  for (const [a, re] of ENDINGS) {
    const end = re.exec(noun)?.[1];
    if (end && a === art && noun.length > end.length + 2) return T(`**${noun}** শেষ হয় **-${end}** দিয়ে, তাই **${art}**। এই শেষটা দেখলে প্রায় সবসময় ${art}।`, `**${noun}** ends in **-${end}**, so it is **${art}**. With this ending it nearly always is.`);
  }
  let tail = '';
  if (NO_COMPOUND.includes(noun)) return '';
  for (const n of KNOWN.keys()) if (n.length > tail.length && noun.length - n.length >= 3 && noun.endsWith(n.toLowerCase())) tail = n;
  if (tail && KNOWN.get(tail) === art) return T(`**${noun}** জোড়া শব্দ। শেষ অংশ **${art} ${tail}**, তাই পুরোটাই **${art}**।`, `**${noun}** is a compound. Its last part is **${art} ${tail}**, so the whole word is **${art}**.`);
  return '';
}

// ---------- verbs ----------
const VERBS = new Map(WORDS.filter((w) => w.t === 'v' && w.inf).map((w) => [w.inf, w]));
function verbFact(head) {
  const v = VERBS.get(plain(head).replace(/^sich /, ''));
  if (!v) return '';
  const pp = partizip(v); const past = praeteritum(v)[2]; const aux = v.aux === 'sein' ? 'ist' : 'hat';
  const why = v.aux === 'sein' ? T(' এখানে **haben** না, **sein**!', ' It takes **sein**, not **haben**!') : '';
  return v.sep ? T(`**${v.inf}** ভেঙে যায়: **${v.sep}** চলে যায় বাক্যের শেষে। অতীত: **${aux} ${pp}**।${why}`, `**${v.inf}** splits: **${v.sep}** goes to the end. Past: **${aux} ${pp}**.${why}`)
    : T(`তিনটা রূপ একসাথে মনে রাখো: **${v.inf}, ${past}, ${aux} ${pp}**।${why}`, `Remember the three forms together: **${v.inf}, ${past}, ${aux} ${pp}**.${why}`);
}

// ---------- the memory hooks of the stories, by word ----------
let hooks = null;
function hookOf(head) {
  if (!hooks) {
    hooks = new Map();
    for (const u of UNITS) for (const s of u.story?.scenes || []) for (const b of s.practice || []) if (b.word && b.hook) hooks.set(b.word, b.hook);
  }
  const h = hooks.get(head);
  return h ? T(h.bn, h.en) : '';
}

const example = (w) => (w.ex?.[0] && w.ex[1] ? T(`এভাবে বলে: **${w.ex[0]}** (${w.ex[1]})`, `You say it like this: **${w.ex[0]}** (${w.ex[2]})`) : '');
export function wordTip(w) {
  const head = w.head || w.de;
  const list = [hookOf(head), nounReason(head), verbFact(head), example(w)].filter(Boolean);
  return list.length ? any(list) : '';
}

// ---------- after an answer ----------
// about: { w, picked } a word, and the word the learner took for it; { article } the article was asked for;
//        { de, typed } a sentence and what the learner made of it; { why } a reason written for this exercise
export function answerTip(ok, unitId, about = {}) {
  const { w, picked, article, de, typed, why } = about;
  if (why) return { kind: 'why', text: why };
  if (de && whyOf(de)) {
    const d = !ok && typed ? diagnose(de, typed) : null;
    const rule = ruleById(d?.rule || any(whyOf(de).rules));
    const line = rule ? T(rule.line.bn, rule.line.en) : '';
    const own = d?.a ? verdictText(d) : '';
    if (own || line) return { kind: 'why', text: [own, line].filter(Boolean).join(' ') };
  }
  if (w) {
    if (article) { const reason = nounReason(w.head); if (reason) return { kind: 'why', text: reason }; }
    if (!ok && picked && picked !== w && (picked.bn || picked.en)) return { kind: 'why', text: T(`**${picked.head}** মানে „${picked.bn}“। এখানে লাগবে **${w.head}**: „${w.bn}“।`, `**${picked.head}** means "${picked.en}". Here you need **${w.head}**: "${w.en}".`) };
    const text = wordTip(w);
    if (text) return { kind: 'trick', text };
  }
  return unitTip(unitId);
}
