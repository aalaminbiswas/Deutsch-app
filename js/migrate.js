// One-time upgrade of saved progress. Older versions kept two cards for the same word
// (v:<word> from a vocabulary list, w:<id> from the daily trainer); now there is one.
import { store } from './store.js';
import { wordById, wordByHead } from '../data/words/index.js';

const RENAMED = { 'der Termin online buchen': 'einen Termin online buchen' };
const rename = (head) => RENAMED[head] || head;

function wordIdOf(cardId) {
  const key = cardId.slice(2);
  if (cardId.startsWith('v:')) return wordByHead(rename(key))?.id;
  if (key.startsWith('lv:')) return wordByHead(rename(key.slice(3)))?.id;
  return wordById(key)?.id;
}
// The card with more successful reviews carries the learner's real progress.
const better = (a, b) => (b.reps > a.reps || (b.reps === a.reps && b.interval > a.interval) ? b : a);

export function mergeCards(cards) {
  const out = {};
  for (const [id, card] of Object.entries(cards)) {
    const wid = /^[vw]:/.test(id) ? wordIdOf(id) : null;
    const key = wid ? 'w:' + wid : id;
    out[key] = out[key] ? better(out[key], card) : card;
  }
  return out;
}
export function renameLearned(learned) {
  const out = {};
  for (const [id, day] of Object.entries(learned)) out[id.startsWith('lv:') ? 'lv:' + rename(id.slice(3)) : id] = day;
  return out;
}

export function migrateProgress() {
  const s = store.get();
  if (s.wordIds === 2) return;
  if (Object.keys(s.srs.cards).length) store.snapshot('before-word-merge');
  s.srs.cards = mergeCards(s.srs.cards);
  s.daily.learned = renameLearned(s.daily.learned);
  s.wordIds = 2;
  store.save();
}
