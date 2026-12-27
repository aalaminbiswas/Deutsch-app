// Daily word trainer list: curated words first (verbs with all tenses, nouns, adjectives),
// then every word from the level vocabulary lists, so the daily supply never runs out.
import VERBS from './verbs.js';
import { NOUNS, ADJECTIVES } from './others.js';
import VOCAB from '../vocab.js';
import exA2 from '../a2/vocab-examples.js';
import exB1 from '../b1/vocab-examples.js';
import exB2 from '../b2/vocab-examples.js';
import { SIDE_EXAMPLES } from '../stories/side/index.js';

export const EXAMPLES = { ...exA2, ...exB1, ...exB2, ...SIDE_EXAMPLES };

// Curated words (verbs with all tenses, nouns, adjectives) in a v,n,v,a,n rhythm.
const curated = [];
const lists = { v: [...VERBS], n: [...NOUNS], a: [...ADJECTIVES] };
const pattern = ['v', 'n', 'v', 'a', 'n'];
for (let i = 0; lists.v.length || lists.n.length || lists.a.length; i++) {
  const k = pattern[i % pattern.length];
  if (lists[k].length) curated.push(lists[k].shift());
}
const seen = new Set(curated.map((w) => w.de));
// Level vocabulary, one queue per level, so A2/B1/B2 words alternate.
const queues = Object.entries(VOCAB).map(([lvl, themes]) => {
  const q = [];
  for (const th of themes) for (const w of th.words) {
    const de = w[0];
    const head = de.split(',')[0].trim();
    if (seen.has(head)) continue; seen.add(head);
    const m = /^(der|die|das)\s/.test(head);
    q.push({ t: m ? 'n' : 'x', id: 'lv:' + head, de: head, pl: m && de.includes(',') ? de.split(',').slice(1).join(',').trim() : '', en: w[1], bn: w[2], lvl,
      ex: w[3] ? [[w[3], ...(EXAMPLES[w[3]] || ['', ''])]] : [], theme: th.de });
  }
  return q;
});
const level = [];
export const CURATED = [...curated];
while (queues.some((q) => q.length)) for (const q of queues) if (q.length) level.push(q.shift());
const levelAll = [...level];
// Final order: one curated word, then two vocabulary words.
const order = [];
while (curated.length || level.length) {
  if (curated.length) order.push(curated.shift());
  for (let i = 0; i < 2 && level.length; i++) order.push(level.shift());
}
export const LEVEL_WORDS = levelAll;
export const WORDS = order;
const byId = new Map(order.map((w) => [w.id, w]));
const byHead = new Map(order.map((w) => [w.de, w]));
export const wordById = (id) => byId.get(id);
export const wordByHead = (head) => byHead.get(head);
// Words of one vocabulary theme, as word objects.
export const themeWords = (th) => th.words.map((w) => wordByHead(w[0].split(',')[0].trim())).filter(Boolean);
