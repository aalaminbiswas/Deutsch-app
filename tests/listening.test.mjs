// Listening: the lesson of each unit, dictations and the speed of the recordings.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { UNITS } = await import('../js/game/units.js');
const { LEVELS } = await import('../data/levels.js');
const { listeningLesson, listeningParts } = await import('../js/game/listening.js');
const { compareWritten } = await import('../js/spoken.js');
const { PLACE_NAMES } = await import('../js/soundscape.js');
const { default: PLACES } = await import('../data/listening-places.js');
const { default: CLIPS } = await import('../data/audio-index.js');
const { audioKey } = await import('../js/audio-key.js');
const { store } = await import('../js/store.js');
const { speed, nextSpeed } = await import('../js/tts.js');

test('every unit has a listening lesson in a known place', () => {
  assert.deepEqual(Object.keys(PLACES).filter((id) => !UNITS.some((u) => u.id === id)), []);
  UNITS.forEach((u) => {
    assert.equal(u.steps.filter((s) => s.kind !== 'live').at(-3).kind, 'hear', u.id);
    const p = listeningParts(u);
    assert.ok(PLACE_NAMES.includes(p.place), u.id);
    assert.ok(p.lines.length >= 4, `${u.id}: ${p.lines.length} lines`);
    const list = listeningLesson(u);
    assert.equal(list.filter((e) => e.type === 'dictate').length, 3, u.id);
    assert.ok(list.filter((e) => ['hearq', 'hearfact'].includes(e.type)).length >= 1, u.id);
    assert.equal(list.filter((e) => e.type === 'hearreal').length, u.dialog ? 2 : 0, u.id);
    list.filter((e) => e.type === 'hearq').forEach((e) => assert.ok(e.options[e.answer], u.id));
  });
});
test('everything that is only heard has a recording', () => {
  const clips = new Set(CLIPS.map((n) => n.split('.')[0]));
  UNITS.forEach((u) => { const p = listeningParts(u); [...p.lines.map((l) => l[1]), ...p.sentences.map((l) => l[0]), ...p.real.map((r) => r[0])].forEach((x) => assert.ok(clips.has(audioKey(x)), `${u.id}: ${x}`)); });
});
test('a dictation needs every word, but forgives a slipped letter and capitals', () => {
  assert.equal(compareWritten('Ich möchte einen Termin.', 'ich möchte einen termin').score, 1);
  assert.equal(compareWritten('Wir treffen uns um 17 Uhr.', 'Wir treffen uns um siebzehn Uhr').score, 1);
  const typo = compareWritten('Das Vorstellungsgespräch war gut.', 'Das Vorstelungsgespräch war gut.');
  assert.equal(typo.score, 1); assert.ok(typo.typo);
  assert.deepEqual(compareWritten('Ich habe einen Hund.', 'Ich habe einem Hund').words.filter((w) => !w.ok).map((w) => w.text), ['einen']);
  assert.ok(compareWritten('Ich habe einen Hund.', 'Ich habe Hund').score < 1);
  assert.ok(compareWritten('Ich habe einen Hund.', 'Ich habe einen sehr großen Hund').score < 1);
});
test('the speed changes in three steps', () => {
  assert.equal(speed(), 1);
  assert.deepEqual([1, 2, 3].map(() => { nextSpeed(); return speed(); }), [1.25, 0.75, 1]);
  assert.equal(store.get().settings.rate, undefined);
});
test('every listening text of the library has a recording', () => {
  const clips = new Set(CLIPS.map((n) => n.split('.')[0]));
  LEVELS.forEach((l) => l.data.listening.forEach((x) => x.lines.forEach((line) => { const text = line.t; assert.ok(clips.has(audioKey(text)), `${x.id}: ${text}`); })));
});
