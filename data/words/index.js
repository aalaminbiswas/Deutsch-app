// Daily word trainer list: curated words first (verbs with all tenses, nouns, adjectives),
// then every word from the level vocabulary lists, so the daily supply never runs out.
import VERBS from './verbs.js';
import { NOUNS, ADJECTIVES } from './others.js';
import { LEVELS } from '../levels.js';

const order = [];
const lists = { v: [...VERBS], n: [...NOUNS], a: [...ADJECTIVES] };
const pattern = ['v', 'n', 'v', 'a', 'n'];
for (let i = 0; lists.v.length || lists.n.length || lists.a.length; i++) {
  const k = pattern[i % pattern.length];
  if (lists[k].length) order.push(lists[k].shift());
}
const seen = new Set(order.map((w) => w.de));
for (const lv of LEVELS) for (const th of lv.data.vocab) for (const w of th.words) {
  const de = w[0];
  const head = de.split(',')[0].trim();
  if (seen.has(head)) continue; seen.add(head);
  const m = /^(der|die|das)\s/.test(head);
  order.push({ t: m ? 'n' : 'x', id: 'lv:' + head, de: head, pl: m && de.includes(',') ? de.split(',').slice(1).join(',').trim() : '', en: w[1], bn: w[2], lvl: lv.id,
    ex: w[3] ? [[w[3], '', '']] : [], theme: th.de });
}
export const WORDS = order;
export const wordById = (id) => order.find((w) => w.id === id);
