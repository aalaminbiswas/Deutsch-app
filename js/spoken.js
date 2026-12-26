// Compares what the phone understood with the sentence that was meant, word by word.
// It is kind: numbers, short forms, names and split compounds never count against the learner.
import NAMES from '../data/glosses/names.js';
import { norm, distance } from './game/exercises.js';

const ONES = ['null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const below1000 = (n) => {
  if (n >= 100) return `${ONES[Math.floor(n / 100)]}hundert${n % 100 ? below1000(n % 100) : ''}`;
  if (n < 20) return ONES[n];
  return `${n % 10 ? `${ONES[n % 10]}und` : ''}${TENS[Math.floor(n / 10)]}`;
};
export function numberWord(n) {
  if (n === 1) return 'eins';
  if (n >= 1100 && n < 2000 && n % 1000 >= 100) return `${ONES[Math.floor(n / 100)]}hundert${n % 100 ? below1000(n % 100) : ''}`; // years
  return n < 1000 ? below1000(n) : `${below1000(Math.floor(n / 1000))}tausend${n % 1000 ? below1000(n % 1000) : ''}`;
}
const spell = (text) => text
  .replace(/(\d)\.(?=\d{3}\b)/g, '$1')
  .replace(/(\d+)[:.,](\d\d)(?!\d)/g, (_, a, b) => `${a} ${+b || ''}`)
  .replace(/€/g, ' ').replace(/%/g, ' Prozent ').replace(/&/g, ' und ')
  .replace(/\d+/g, (d) => (d.length < 7 ? ` ${numberWord(+d)} ` : ` ${[...d].map((x) => numberWord(+x)).join(' ')} `));

// Spoken short forms and what they stand for.
const SHORT = { nen: 'einen', ne: 'eine', nem: 'einem', ner: 'einer', n: 'ein', s: 'es', eins: 'ein', is: 'ist', nich: 'nicht', ok: 'okay', runter: 'herunter', rauf: 'herauf', rein: 'herein', raus: 'heraus', grad: 'gerade', mal: 'einmal' };
const WITH_ES = /^(geht|gibt|ist|war|hat|wie|ich|du|wenn|ob|mach|hab|wird|tut|sieht|klappt|passt|stimmt|lauft|reicht|wer|er|sie|wo|was|weil|dass|fur|auf|in|um|durch)s$/;
const UNSAID = ['uhr', 'euro', 'cent']; // "17:30 Uhr" is read as "siebzehn Uhr dreißig", so their place says nothing
const key = (w) => { const x = (SHORT[w] || w).replace(/^ein(?=hundert|tausend)/, ''); return x.length > 3 ? x.replace(/e$/, '') : x; };
const split = (word) => {
  const parts = spell(word).replace(/[’'`]s(?![\p{L}])/gu, ' es ').replace(/[„“”"»«…()–—/]/g, ' ').replace(/-/g, ' ');
  return norm(parts).split(' ').filter((w) => w && !UNSAID.includes(w)).flatMap((w) => { const m = w.match(WITH_ES); return m ? [m[1], 'es'] : [w]; });
};
const NAME_KEYS = new Set(NAMES.filter((n) => /^\p{L}{3,}$/u.test(n)).flatMap(split));
const alike = (a, b) => {
  const [x, y] = [key(a), key(b)];
  if (x === y) return true;
  const n = Math.min(x.length, y.length);
  return (n > 4 && distance(x, y) === 1) || (n > 9 && distance(x, y) === 2);
};

// Both return { score 0–1, words: [{ text, ok }] }: the words of the wanted sentence as written, and whether they were heard.
export const compareSpoken = (target, heard) => align(target, heard, alike);

// A dictation: every word must be there. One slipped letter in a longer word is a typing mistake, but not in its ending.
export function compareWritten(target, typed) {
  let typo = false;
  const r = align(target, typed, (a, b) => {
    if (a === b) return true;
    return a.length > 5 && a.slice(-2) === b.slice(-2) && distance(a, b) === 1;
  });
  if (r.score === 1) typo = split(target).join('') !== split(typed).join('');
  const extra = split(typed).join('').length > split(target).join('').length + 2;
  return { ...r, score: r.score === 1 && extra ? 0.9 : r.score, typo };
}

function align(target, heard, same) {
  const shown = target.split(/\s+/).filter(Boolean);
  const want = shown.flatMap((text, i) => split(text).map((w) => ({ w, i })));
  const got = split(heard);
  const free = want.map(({ w }) => NAME_KEYS.has(w));
  // best[a][b]: most words found in want[a…] and got[b…]
  const best = Array.from({ length: want.length + 1 }, () => new Array(got.length + 1).fill(0));
  const moves = (a, b) => {
    const out = [[best[a + 1]?.[b] ?? -1, 1, 0, false], [best[a][b + 1] ?? -1, 0, 1, false]];
    if (a >= want.length || b >= got.length) return out;
    if (same(want[a].w, got[b])) out.push([1 + best[a + 1][b + 1], 1, 1, true]);
    for (let n = 2; n <= 3; n++) { // compounds: "Vorstellungs Gespräch" and the other way round
      if (b + n <= got.length && same(want[a].w, got.slice(b, b + n).join(''))) out.push([1 + best[a + 1][b + n], 1, n, true]);
      if (a + n <= want.length && same(want.slice(a, a + n).map((x) => x.w).join(''), got[b])) out.push([n + best[a + n][b + 1], n, 1, true]);
    }
    return out;
  };
  for (let a = want.length - 1; a >= 0; a--) for (let b = got.length - 1; b >= 0; b--) best[a][b] = Math.max(...moves(a, b).map((m) => m[0]));
  const found = want.map(() => false);
  for (let a = 0, b = 0; a < want.length && b < got.length;) {
    const [, da, db, hit] = moves(a, b).filter((m) => m[0] === best[a][b]).sort((x, y) => y[3] - x[3])[0];
    if (hit) for (let i = a; i < a + da; i++) found[i] = true;
    a += da; b += db;
  }
  const counted = want.map((x, i) => i).filter((i) => !free[i]);
  const score = !got.length ? 0 : counted.length ? counted.filter((i) => found[i]).length / counted.length : 1;
  return { score, words: shown.map((text, i) => ({ text, ok: want.every((x, k) => x.i !== i || found[k] || free[k]) })) };
}
// The service sends several guesses; the one closest to the sentence counts.
export const bestOf = (target, texts) => texts.map((heard) => ({ heard, ...compareSpoken(target, heard) })).reduce((a, b) => (b.score > a.score ? b : a));
