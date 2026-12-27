// A round on the word tab: about 8 cards, mixed from words that are due, new words and small games.
// New words are shown first and asked again some cards later; the tenses of a verb come one at a time.
// No DOM here, so it can be tested in Node.
import { store } from '../store.js';
import { addCard, dueIds, review } from '../srs.js';
import { conjugate, PERSONS } from '../conjugate.js';
import { WORDS, CURATED, LEVEL_WORDS, wordById } from '../../data/words/index.js';
import { isWordCard } from './grammar.js';
import { wentRight } from './mistakes.js';
import * as X from './exercises.js';
import { PLANTS } from '../art.js';
import { onlyLevel } from '../my-level.js';

const CARDS = 7; // and a game of pairs at the end
const PAIRS = 5;

// ---------- words ----------
const ownWord = (c) => {
  const noun = /^(der|die|das)\s[^,]+/.exec(c.de); // "die Erfahrung, -en" is the noun with its plural
  return { card: c.id, id: c.id, t: noun ? 'n' : 'x', de: c.de, head: noun ? noun[0].trim() : c.de, en: c.meaning, bn: c.meaning, ex: null, note: c.ex };
};
// A review card as the word the exercises work with; null if the word no longer exists.
export function reviewWord(cardId) {
  if (cardId.startsWith('u:')) { const c = store.get().srs.custom.find((x) => x.id === cardId); return c ? ownWord(c) : null; }
  const w = wordById(cardId.slice(2));
  if (!w) return null;
  const ex = Array.isArray(w.ex) ? w.ex[0] : w.ex?.['Präsens'];
  return { card: cardId, id: w.id, t: w.t, de: w.de, head: w.de, en: w.en, bn: w.bn, ex: ex && ex[1] ? ex : null };
}

// ---------- garden ----------
// A word is a seedling at first and in bloom only after four good recalls over several weeks.
export const STAGES = PLANTS; // seedling, growing, in bloom
export const stageOf = (card) => (!card ? -1 : card.reps >= 4 && card.interval >= 14 ? 2 : card.reps >= 2 ? 1 : 0);
export const cardStage = (id) => stageOf(store.get().srs.cards[id]);
export function garden() {
  const beds = [[], [], []];
  Object.entries(store.get().srs.cards).filter(([id]) => isWordCard(id)).sort((a, b) => b[1].at - a[1].at)
    .forEach(([id, card]) => { const w = reviewWord(id); if (w) beds[stageOf(card)].push(w); });
  return beds;
}

// ---------- new words ----------
export const dailyLevels = () => { if (onlyLevel) return [onlyLevel]; const l = store.get().daily.levels; return l && l.length ? l : ['a2', 'b1', 'b2']; };
export const learnedToday = () => Object.values(store.get().daily.learned).filter((d) => d === store.today()).length;
export const dueWords = () => dueIds().filter(isWordCard).map(reviewWord).filter(Boolean);

// The next words: one from the curated list (verbs with all tenses, nouns, adjectives), then two from the
// level vocabulary, only from the levels the learner switched on.
export function newWords(n) {
  const lv = dailyLevels();
  const { cards } = store.get().srs;
  const taken = new Set(Object.keys(store.get().daily.learned));
  const free = (w) => lv.includes(w.lvl) && !taken.has(w.id) && !cards[`w:${w.id}`];
  const order = ['v', 'n', 'v', 'a', 'n'];
  const out = [];
  while (out.length < n) {
    const turn = [...taken].filter((id) => !id.startsWith('lv:')).length;
    let curated;
    for (let i = 0; i < order.length && !curated; i++) curated = CURATED.find((w) => w.t === order[(turn + i) % order.length] && free(w));
    const level = LEVEL_WORDS.find(free);
    const w = taken.size % 3 === 0 ? curated || level : level || curated;
    if (!w) break;
    taken.add(w.id);
    out.push(reviewWord(`w:${w.id}`));
  }
  return out;
}

// ---------- tenses ----------
// Everybody meets the present tense with the word itself; the others follow in the order they are needed when speaking.
export const TENSES = ['Perfekt', 'Präteritum', 'Konjunktiv II', 'Futur I', 'Plusquamperfekt'];
const taughtTenses = (w) => TENSES.slice(0, store.get().daily.tenses[w.id] || 0);
export function nextTense(w) {
  const card = store.get().srs.cards[w.card];
  return w.t === 'v' && card?.reps >= 1 ? TENSES[taughtTenses(w).length] : undefined;
}
export function tenseOf(w, tense) {
  const verb = wordById(w.id);
  return { name: tense, forms: conjugate(verb)[tense], ex: verb.ex?.[tense] || null };
}
// Which form belongs to this tense? The wrong ones are the same person in other tenses, known ones first.
export function tenseQuestion(w, tense) {
  const all = conjugate(wordById(w.id));
  const i = X.shuffle([0, 1, 2, 3])[0];
  const known = ['Präsens', ...taughtTenses(w)];
  const others = [...X.shuffle(known), ...TENSES].filter((k) => k !== tense).map((k) => all[k][i]);
  const wrong = [...new Set(others)].filter((f) => f !== all[tense][i]).slice(0, 2);
  return X.question({ q: `${w.head}: ${PERSONS[i]} … (${tense})`, options: [all[tense][i], ...wrong], answer: 0 });
}

// ---------- the round ----------
const flip = (w, extra = {}) => ({ type: 'flip', w, ...extra });
const oneArticle = (w) => /^(der|die|das)\s[^/]+$/.test(w.head);

// Only games to tap: a round should also work on the bus. Writing comes in the daily review.
function gameFor(w, pool, reps, used, audio) {
  const games = {
    word: X.wordFor, listen: audio && !w.card.startsWith('u:') ? X.listen : null,
    article: oneArticle(w) ? X.article : null, cloze: reps >= 1 ? X.cloze : null,
  };
  const names = X.shuffle(Object.keys(games).filter((k) => games[k])).sort((a, b) => (used[a] || 0) - (used[b] || 0));
  for (const name of names) {
    const e = games[name](w, pool);
    if (e) { used[name] = (used[name] || 0) + 1; return e; }
  }
  return null;
}
const weave = (a, b) => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter(Boolean);
const distinct = (words) => words.filter((w, i) => words.findIndex((x) => x.head === w.head || x.bn === w.bn || x.en === w.en) === i);

export function buildRound({ audio = false } = {}) {
  const { srs, daily } = store.get();
  const waiting = dueWords();
  const wanted = Math.max(0, daily.goal - learnedToday());
  const fresh = newWords(Math.max(Math.min(wanted, 2), Math.min(3, 4 - waiting.length)));
  let due = waiting.slice(0, CARDS - 2 * fresh.length);
  const verb = due.find(nextTense);
  if (verb && due.length === CARDS - 2 * fresh.length && due.length > 1) due = due.filter((w) => w !== (due.at(-1) === verb ? due.at(-2) : due.at(-1)));

  const words = [...fresh, ...due];
  const lvl = wordById(words.find((w) => w.card.startsWith('w:'))?.id)?.lvl || dailyLevels()[0];
  const pool = words.concat(WORDS.filter((w) => w.lvl === lvl).map((w) => ({ ...w, head: w.de })));
  const used = {};
  const game = (w, reps) => gameFor(w, pool, reps, used, audio);

  let flips = 0; let games = 0;
  const known = due.map((w) => {
    if (w === verb) return flip(w, { review: w.card, tense: tenseOf(w, nextTense(w)) });
    const { reps } = srs.cards[w.card];
    // Card and game take turns; a word that is known better is asked from the other side.
    const e = flips > games ? game(w, reps) : null;
    if (e) { games++; return { ...e, review: w.card }; }
    flips++;
    return flip(w, { review: w.card, reverse: reps >= 2 });
  });
  const meet = fresh.map((w) => flip(w, { fresh: true }));
  const ask = fresh.map((w) => ({ ...game(w, 0), review: w.card }));
  const round = [...weave(meet, known.slice(0, meet.length)), ...weave(ask, known.slice(meet.length))];
  // Free places: the new tense, then the words of this round once more in another game.
  if (verb) round.push(tenseQuestion(verb, nextTense(verb)));
  for (const w of words) if (round.length < CARDS && w !== verb) { const e = game(w, 1); if (e) round.push(e); }
  const pairs = distinct(words).slice(0, PAIRS);
  if (pairs.length >= 3) round.push(X.match(pairs));
  return round;
}

// ---------- answers ----------
// A new word was seen: it counts for today and is asked for the first time later in this round.
export function meetWord(w) {
  store.get().daily.learned[w.id] = store.today();
  addCard(w.card);
  store.touch(); store.save();
}
// The learner says whether the word was known. Being honest about it does not fill the mistake notebook.
export function rateFlip(e, ok) {
  if (ok) {
    wentRight(e.w.card);
    if (e.tense) store.get().daily.tenses[e.w.id] = TENSES.indexOf(e.tense.name) + 1;
  }
  if (e.again && ok) store.save(); else review(e.review, ok ? 2 : 0);
}
