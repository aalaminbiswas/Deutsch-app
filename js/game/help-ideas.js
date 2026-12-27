// What the help button on questions with a written answer has to offer. No DOM here, so it can be tested in Node.
//   first the beginning of the answer, then words to choose from, then the answer itself (js/game/help-button.js)
import { norm, distance, shuffle, tokens } from './exercises.js';

// Small words that are easily confused: the wrong choices come from the same row.
const FAMILIES = [
  ['der', 'die', 'das', 'den', 'dem', 'des'], ['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm', 'sich'], ['wir', 'uns'], ['ihr', 'euch'], ['sie', 'ihnen', 'ihr'],
  ['bin', 'bist', 'ist', 'sind', 'seid'], ['war', 'warst', 'waren', 'wart'], ['habe', 'hast', 'hat', 'haben', 'habt'], ['hatte', 'hattest', 'hatten', 'hattet'],
  ['werde', 'wirst', 'wird', 'werden', 'werdet'], ['würde', 'würdest', 'würden', 'würdet'], ['wurde', 'wurdest', 'wurden', 'wurdet'],
  ['weil', 'dass', 'wenn', 'obwohl'], ['um', 'ohne', 'statt', 'damit'], ['deshalb', 'trotzdem', 'denn', 'weil'], ['in', 'an', 'auf', 'nach', 'zu'], ['mit', 'für', 'von', 'bei'], ['wo', 'wohin', 'woher'], ['nicht', 'kein', 'keine', 'nichts'],
  ['im', 'ins', 'am', 'zum', 'zur'], ['als', 'wie', 'wenn'], ['seit', 'vor', 'ab', 'bis'],
];
const ENDINGS = ['e', 'en', 'er', 'es', 'em'];
const POSSESSIVE = /^((?:k|m|d|s)?ein|ihr|unser|eur|dies|jed|welch)(e|en|er|es|em)?$/;
const like = (word, model) => (/^\p{Lu}/u.test(model) ? word[0].toUpperCase() + word.slice(1) : word);

function relatives(answer) {
  const word = answer.toLowerCase();
  const family = FAMILIES.find((f) => f.includes(word));
  if (family) return family;
  const m = POSSESSIVE.exec(word);
  if (m) return [...(/ein$|ihr$|unser$/.test(m[1]) ? [m[1]] : []), ...ENDINGS.map((x) => m[1] + x)];
  return [];
}

// Up to three wrong choices and the answer. `pool`: answers of other questions, `right`: does a choice also count?
export function choicesFor(answer, pool = [], right = () => false) {
  const n = answer.split(' ').length; const upper = /^\p{Lu}/u.test(answer);
  const out = [];
  const take = (x) => { if (out.length < 3 && norm(x) !== norm(answer) && !out.some((o) => norm(o) === norm(x)) && !right(x)) out.push(x); };
  shuffle(relatives(answer).map((x) => like(x, answer))).forEach(take);
  const near = (x) => distance(norm(answer), norm(x)) + (/^\p{Lu}/u.test(x) === upper ? 0 : 6) + (x.split(' ').length === n ? 0 : 12);
  [...new Set(pool)].sort((a, b) => near(a) - near(b)).forEach(take);
  return out.length ? shuffle([answer, ...out]) : [];
}

// 'die Wohnung' → 'die W _ _ _ _ _ _', a sentence → the first letter of every word.
export function beginning(answer, { seen = false } = {}) {
  const words = answer.split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x));
  if (words.length > 3) return words.map((x) => `${x.replace(/^[^\p{L}\d]+/u, '')[0]}…`).join(' ');
  return words.map((x, i) => {
    if (words.length > 1 && i === 0 && /^(der|die|das|sich)$/.test(x)) return x;
    const show = Math.min(seen ? 2 : 1, Math.max(1, x.length - 1));
    return x.slice(0, show) + ' _'.repeat(x.length - show);
  }).join('   ');
}

// A sentence is not chosen but put together from its words.
export const pieces = (answer) => (tokens(answer).length > 3 ? shuffle(tokens(answer)) : null);
