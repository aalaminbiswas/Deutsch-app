// The pronunciation game: the words, a round, and what the phone understood.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { default: SOUNDS, VOICES } = await import('../data/sounds.js');
const { QUESTIONS, newRound, wordsToSay, understood, percent, hasPassed } = await import('../js/sounds.js');
const { viewSounds, viewSound } = await import('../js/screens/sounds.js');
const { store } = await import('../js/store.js');
const { audioKey } = await import('../js/audio-key.js');
const { collectTexts } = await import('../scripts/audio/texts.mjs');
const { default: CLIPS } = await import('../data/audio-index.js');

test('every group is complete and both words of a pair differ', () => {
  assert.equal(new Set(SOUNDS.map((g) => g.id)).size, SOUNDS.length);
  for (const g of SOUNDS) {
    for (const x of [g.title, g.how]) assert.ok(x.bn && x.en, g.id);
    assert.ok(g.pairs.length >= 5, g.id);
    for (const pair of g.pairs) {
      assert.equal(pair.length, 2);
      pair.forEach((w) => assert.ok(w.length === 3 && w.every((x) => typeof x === 'string' && x), `${g.id}: ${w[0]}`));
      assert.notEqual(pair[0][0].toLowerCase(), pair[1][0].toLowerCase());
    }
  }
});
test('a round has every pair, never the same one twice in a row, and several voices', () => {
  for (const g of SOUNDS) for (let n = 0; n < 20; n++) {
    const round = newRound(g);
    assert.equal(round.length, QUESTIONS, g.id);
    assert.equal(new Set(round.map((q) => q.pair)).size, g.pairs.length, g.id);
    assert.ok(round.every((q, i) => !i || q.pair !== round[i - 1].pair), g.id);
    assert.equal(new Set(round.map((q) => q.voice)).size, VOICES.length);
  }
  const g = SOUNDS[0];
  assert.equal(wordsToSay(g, [g.pairs[3]])[0].pair, g.pairs[3]);
});
test('the phone may write the word in any case or as a figure', () => {
  const q = { pair: [['vier'], ['für']], right: 0 };
  assert.equal(understood(['4'], q), 'right');
  assert.equal(understood(['Bier', 'Vier.'], q), 'right');
  assert.equal(understood(['für'], q), 'other');
  assert.equal(understood(['Tier'], q), null);
});
test('the best result stays, and 80 percent is a pass', () => {
  store.reset();
  assert.equal(percent([true, false, true, true]), 75);
  store.saveSound('ue', 90); store.saveSound('ue', 40);
  assert.ok(hasPassed('ue')); assert.equal(store.get().sounds.ue.tries, 2);
  assert.match(viewSounds(), /cheat-passed/);
  SOUNDS.forEach((g) => assert.match(viewSound(g.id), /data-begin/));
  store.reset();
});
test('every word is recorded by every voice', () => {
  const known = new Set(collectTexts().map((x) => x.key)); const clips = new Set(CLIPS.map((n) => n.split('.')[0]));
  const names = SOUNDS.flatMap((g) => g.pairs.flat().flatMap(([w]) => VOICES.map((v) => `${w}@${v}`)));
  assert.deepEqual(names.filter((n) => !known.has(audioKey(n))), []);
  assert.deepEqual(names.filter((n) => !clips.has(audioKey(n))), []);
});
