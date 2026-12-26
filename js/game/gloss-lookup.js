// Finds the English meaning of every word in a sentence. No DOM here, so it can be tested in Node.
// The format of the data is explained in data/glosses/index.js.
import UNITS, { WORDS, PHRASES, NAMES } from '../../data/glosses/index.js';

const WORD = /['’]?[\p{L}\d]+(?:['’-][\p{L}\d]+)*/gu;
const names = new Set(NAMES);
const plain = (w) => w.replace('’', "'");
const small = (w) => w === w.toLowerCase();

// The words of a text with their position, sentence number and part between commas.
export function split(text) {
  let sentence = 0; let part = 0; let end = 0;
  return [...text.matchAll(WORD)].map((m) => {
    const between = text.slice(end, m.index);
    if (/[.!?:…]/.test(between)) { sentence++; part++; } else if (/[,;–]/.test(between)) part++;
    const first = !end || /[.!?:…„]/.test(between);
    end = m.index + m[0].length;
    return { text: m[0], word: plain(m[0]), at: m.index, end, sentence, part, first };
  });
}

// 'nach dem [Weg]' → what to look for, and which of the words get the meaning.
function compile([pattern, meaning]) {
  const parts = []; let inside = false; let gap = false;
  for (const raw of pattern.split(' ')) {
    if (raw === '…') { gap = true; continue; }
    if (raw.startsWith('[')) inside = true;
    parts.push({ word: raw.replace(/[[\]]/g, ''), marked: inside, gap });
    gap = false;
    if (raw.endsWith(']')) inside = false;
  }
  if (!parts.some((p) => p.marked)) parts.forEach((p) => { p.marked = true; });
  return { parts, meaning };
}
const compiled = new Map();
const phrasesOf = (unitId) => {
  if (!compiled.has(unitId)) compiled.set(unitId, [...Object.entries(UNITS[unitId]), ...Object.entries(PHRASES)].map(compile));
  return compiled.get(unitId);
};
const fits = (want, { word }) => (want === '*N' ? !small(word) : want === word || (small(want) && want === word.toLowerCase()));

// Where a phrase starting at word i is found, as positions of its words, or null.
function find(parts, words, i) {
  if (!fits(parts[0].word, words[i])) return null;
  const at = [i];
  for (const p of parts.slice(1)) {
    const from = at[at.length - 1];
    let j = from + 1;
    if (p.gap) while (words[j] && words[j].part === words[from].part && !fits(p.word, words[j])) j++;
    const next = words[j];
    if (!next || next.sentence !== words[from].sentence || (p.gap && next.part !== words[from].part) || !fits(p.word, next)) return null;
    at.push(j);
  }
  return at;
}

const entry = (meaning, shown) => {
  const [base, en] = meaning.includes(' = ') ? meaning.split(' = ') : [shown, meaning];
  return { base, en };
};

export const hasGlosses = (unitId) => unitId in UNITS;

// One item per word: { text, at, end, base, en, group }. Words of one phrase share the group;
// names and numbers have no meaning (en is undefined).
export function glossesOf(text, unitId) {
  const words = split(text);
  for (const { parts, meaning } of phrasesOf(unitId)) {
    for (let i = 0; i < words.length; i++) {
      const found = find(parts, words, i);
      if (!found) continue;
      const mine = found.filter((_, k) => parts[k].marked);
      if (mine.some((k) => words[k].en)) continue;
      const shown = mine.map((k, n) => (n && k !== mine[n - 1] + 1 ? '… ' : '') + words[k].text).join(' ');
      mine.forEach((k) => Object.assign(words[k], entry(meaning, shown), { group: mine[0] }));
    }
  }
  words.forEach((w, i) => {
    if (w.en || names.has(w.word) || /^\d+$/.test(w.word)) return;
    // Only at the start of a sentence a capital letter says nothing about the word.
    const [a, b] = w.first ? [w.word.toLowerCase(), w.word] : [w.word, w.word.toLowerCase()];
    const meaning = Object.hasOwn(WORDS, a) ? WORDS[a] : Object.hasOwn(WORDS, b) ? WORDS[b] : null;
    if (meaning) Object.assign(w, entry(meaning, w.text), { group: i });
    else w.missing = true;
  });
  return words;
}
