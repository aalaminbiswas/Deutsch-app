// The "+" on a tapped word of a story.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { store } = await import('../js/store.js');
const { canKeep, isKept, keepWord, dropWord } = await import('../js/game/keep.js');
const { dueWords, reviewWord } = await import('../js/game/round.js');
const cards = () => store.get().srs.cards;

test('a word of the lists keeps its one card', () => {
  store.reset();
  keepWord({ base: 'die Wohnung', en: 'flat' });
  keepWord({ base: 'die Wohnung', en: 'flat' });
  assert.deepEqual(Object.keys(cards()), ['w:die Wohnung']);
  assert.ok(isKept('die Wohnung'));
  assert.equal(dueWords()[0].head, 'die Wohnung');
});

test('any other word becomes an own word with its sentence', () => {
  store.reset();
  keepWord({ base: 'der Dackel', en: 'dachshund', sentence: 'Der Dackel schläft.' });
  const word = reviewWord(Object.keys(cards())[0]);
  assert.deepEqual([word.head, word.en, word.note, word.t], ['der Dackel', 'dachshund', 'Der Dackel schläft.', 'n']);
  keepWord({ base: 'gelbe', en: 'yellow' }); keepWord({ base: 'Gelb', en: 'yellow' });
  assert.equal(store.get().srs.custom.length, 2, 'other forms of a word are the same card');
  assert.ok(isKept('gelbes'));
});

test('a word can be taken back until it has been reviewed', () => {
  store.reset();
  for (const base of ['der Dackel', 'die Wohnung']) { keepWord({ base, en: 'x' }); dropWord(base); }
  assert.deepEqual([Object.keys(cards()), store.get().srs.custom], [[], []]);
  keepWord({ base: 'der Dackel', en: 'x' }); Object.values(cards())[0].reps = 1; dropWord('der Dackel');
  assert.ok(isKept('der Dackel'));
});

test('little words have no plus', () => {
  for (const w of ['der', 'Und', 'ist', '1990']) assert.ok(!canKeep(w), w);
  for (const w of ['schon', 'das Haus', 'sich freuen', 'noch einmal']) assert.ok(canKeep(w), w);
});

test('the sentence of a kept word is played from the recording of its line', async () => {
  const { soundOf } = await import('../js/game/sound-of.js');
  const { isRecorded } = await import('../js/tts.js');
  // A line with several sentences was recorded in one piece.
  const line = soundOf('Aber er kann die Straße nicht finden.');
  assert.ok(isRecorded(line) && line.includes('Aber er kann die Straße nicht finden.'));
  assert.equal(soundOf('Diesen Satz gibt es nirgends.'), null);
});

test('every word that can be kept has a recording', async () => {
  const { isRecorded } = await import('../js/tts.js');
  const { keptWords } = await import('../scripts/kept-words.mjs');
  assert.deepEqual(keptWords().filter((w) => !isRecorded(w)), [], 'record them with an [audio] commit');
});
