// The rounds of the word tab.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { store } = await import('../js/store.js');
const { review, addCard } = await import('../js/srs.js');
const R = await import('../js/game/round.js');
const { WORDS, CURATED } = await import('../data/words/index.js');
const { PICTURED, pictureOf } = await import('../data/words/pictures.js');
const { conjugate } = await import('../js/conjugate.js');

const reset = () => store.reset();
const due = (ids, reps) => ids.forEach((id) => { store.get().srs.cards[`w:${id}`] = { ease: 2.5, interval: 1, reps, lapses: 0, due: 0, at: 0 }; store.get().daily.learned[id] = '2026-01-01'; });
const verbs = CURATED.filter((w) => w.t === 'v');
const others = WORDS.filter((w) => w.t !== 'v');

test('a round has about eight cards, whatever is waiting', () => {
  for (const n of [0, 1, 2, 3, 4, 7, 40]) for (const reps of [0, 1, 3]) for (const goal of [5, 0]) for (let i = 0; i < 5; i++) {
    reset(); store.get().daily.goal = goal;
    due(others.slice(i * 40, i * 40 + n).map((w) => w.id), reps);
    const round = R.buildRound({ audio: true });
    assert.ok(round.length >= 7 && round.length <= 8, `${n} due, reps ${reps}, goal ${goal}: ${round.length} cards`);
    assert.equal(round.at(-1).type, 'match');
    round.forEach((e) => { assert.ok(e.type && (e.type !== 'flip' || e.w.head)); if (e.options && e.w) assert.ok(e.options.length >= 3 && e.options.includes(e.w)); });
    const graded = round.map((e) => e.review).filter(Boolean);
    assert.equal(new Set(graded).size, graded.length, 'a word is graded once in a round');
    if (n >= 7) assert.ok(new Set(round.map((e) => e.type)).size >= 3, 'cards and games are mixed');
  }
});

test('a new word is shown first and asked later in the same round', () => {
  reset();
  const round = R.buildRound();
  const fresh = round.filter((e) => e.fresh);
  assert.equal(fresh.length, 3);
  fresh.forEach((e) => { const at = round.findIndex((x) => x.review === e.w.card); assert.ok(at > round.indexOf(e) + 1); });
  R.meetWord(fresh[0].w);
  assert.equal(R.learnedToday(), 1);
  assert.equal(R.cardStage(fresh[0].w.card), 0);
  assert.ok(!R.newWords(10).some((w) => w.id === fresh[0].w.id));
});

test('new words come from all levels in turn, also with an earlier choice of one level', () => {
  reset(); store.get().daily.levels = ['b2'];
  assert.deepEqual([...new Set(R.newWords(12).map((w) => WORDS.find((x) => x.id === w.id).lvl))].sort(), ['a2', 'b1', 'b2']);
});

test('the tenses of a verb come one at a time, and only after the word itself', () => {
  reset();
  const v = verbs.find((w) => w.id === 'erklären') || verbs[0];
  due([v.id], 0);
  assert.ok(!R.buildRound().some((e) => e.tense));
  for (const tense of R.TENSES) {
    store.get().srs.cards[`w:${v.id}`].reps = 1; store.get().srs.cards[`w:${v.id}`].due = 0;
    const round = R.buildRound();
    const e = round.find((x) => x.tense);
    assert.equal(e.tense.name, tense);
    assert.equal(e.tense.forms.length, 6);
    assert.ok(round.some((x) => x.type === 'question' && x.q.includes(tense)));
    R.rateFlip(e, false); // forgotten: the same tense again
    assert.equal(R.nextTense(e.w), undefined);
    R.rateFlip({ ...e, again: true }, true);
  }
  store.get().srs.cards[`w:${v.id}`].reps = 1;
  assert.equal(R.nextTense(R.reviewWord(`w:${v.id}`)), undefined);
});

test('every verb has a fair question for every tense', () => {
  reset();
  verbs.forEach((v) => R.TENSES.forEach((tense) => {
    const q = R.tenseQuestion(R.reviewWord(`w:${v.id}`), tense);
    assert.equal(new Set(q.options).size, 3, `${v.id} ${tense}`);
    assert.ok(conjugate(v)[tense].includes(q.options[q.answer]));
  }));
});

test('a word becomes a tree only after four good recalls', () => {
  reset(); addCard('w:x');
  const stages = [0, 1, 2, 3].map(() => { review('w:x', 2); return R.cardStage('w:x'); });
  assert.deepEqual(stages, [0, 1, 1, 2]);
  review('w:x', 0);
  assert.equal(R.cardStage('w:x'), 0);
});

test('own words and progress from before the garden take part', () => {
  reset(); delete store.get().daily.tenses;
  store.importJSON(store.exportJSON());
  assert.deepEqual(store.get().daily.tenses, {});
  store.get().srs.custom.push({ id: 'u:1', de: 'die Erfahrung, -en', meaning: 'x', ex: '' });
  addCard('u:1');
  assert.equal(R.reviewWord('u:1').head, 'die Erfahrung');
  assert.equal(R.garden()[0].length, 1);
  assert.ok(R.buildRound().some((e) => e.w?.card === 'u:1'));
});

test('pictures belong to words of the app', () => {
  const heads = new Set(WORDS.map((w) => w.de.replace(/^(der|die|das)\s/, '')));
  PICTURED.forEach((x) => { assert.ok(heads.has(x), x); assert.ok(pictureOf(x)); });
});
