// Speaking: comparing words, the lesson of each unit, and the recognition service with all its moods.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

class FakeRecognition {
  constructor() { FakeRecognition.last = this; }
  start() { this.started = true; }
  stop() { this.onend(); }
  abort() { this.aborted = true; this.onend(); }
  say(...texts) { const part = texts.map((transcript) => ({ transcript })); this.onresult({ results: [part] }); }
}
globalThis.webkitSpeechRecognition = FakeRecognition;
const { compareSpoken, bestOf, numberWord } = await import('../js/spoken.js');
const { UNITS, unitsOf } = await import('../js/game/units.js');
const { speakingLesson, CLEAR } = await import('../js/game/speaking.js');
const { listen, stopListening, speechOn } = await import('../js/speech.js');
const { stepState } = await import('../js/game/progress.js');
const { store } = await import('../js/store.js');
const { default: CLIPS } = await import('../data/audio-index.js');
const { audioKey } = await import('../js/audio-key.js');

test('the same words count, however the phone writes them', () => {
  for (const [target, heard] of [
    ['Vielen Dank, ich bin bis 17 Uhr erreichbar.', 'vielen Dank ich bin bis siebzehn Uhr erreichbar'],
    ['Ich komme um 17:30 Uhr.', 'ich komme um 17 Uhr 30'],
    ['Wie geht’s dir?', 'wie geht es dir'], ['Ich hab keine Zeit.', 'ich habe keine Zeit'],
    ['Hast du mal ’nen Moment?', 'hast du mal einen Moment'],
    ['Ich habe ein Vorstellungsgespräch.', 'Ich habe ein Vorstellungs Gespräch'],
    ['Das kostet 1.200 Euro.', 'das kostet 1200 €'],
    ['Könnten Sie mich mit Herrn Roth verbinden?', 'könnten Sie mich mit Herrn Rot verbinden'],
  ]) assert.equal(compareSpoken(target, heard).score, 1, `${target} | ${heard}`);
  assert.equal(numberWord(1984), 'neunzehnhundertvierundachtzig');
  UNITS.forEach((u) => u.dialog?.lines.forEach(([, de]) => assert.equal(compareSpoken(de, de).score, 1, de)));
});
test('missing and other words are marked, and the best guess counts', () => {
  const r = compareSpoken('Ich möchte morgen einen Termin.', 'ich möchte einen Termin');
  assert.deepEqual(r.words.filter((w) => !w.ok).map((w) => w.text), ['morgen']);
  assert.ok(compareSpoken('Ich möchte morgen einen Termin.', 'das Wetter ist schön').score < 0.3);
  assert.equal(compareSpoken('Guten Tag', '').score, 0);
  assert.ok(compareSpoken('Ich gehe nicht mit.', 'ich gehe mit').score <= CLEAR);
  assert.equal(bestOf('Bis morgen!', ['Bus Norden', 'bis morgen']).score, 1);
});
test('every unit has a speaking step before its challenge, with recorded lines', () => {
  const clips = new Set(CLIPS.map((n) => n.split('.')[0]));
  UNITS.forEach((u) => {
    assert.equal(u.steps.filter((s) => s.kind !== 'live').at(-2).kind, 'say', u.id);
    const list = speakingLesson(u);
    assert.equal(list.filter((e) => e.type === 'sayline').length, 4, u.id);
    assert.ok(list.filter((e) => ['sayrole', 'sayown'].includes(e.type)).length >= 3, u.id);
    assert.ok(list.at(-1).beat.model, u.id);
    if (u.steps[0].scene.words.length && u.dialog) list.filter((e) => e.line).forEach((e) => assert.ok(clips.has(audioKey(e.line[0])), `${u.id}: ${e.line[0]}`));
  });
});
test('the challenge does not wait for listening and speaking', () => {
  const u = unitsOf('b1')[0]; const { steps } = store.get().game;
  u.steps.filter((s) => !['hear', 'say', 'boss'].includes(s.kind)).forEach((s) => { steps[`${u.id}/${s.key}`] = { stars: 1, at: 1 }; });
  assert.deepEqual(u.steps.slice(-3).map((s) => stepState(u, s)), ['open', 'open', 'open']);
  delete steps[`${u.id}/${u.steps.at(-4).key}`];
  assert.deepEqual(u.steps.slice(-3).map((s) => stepState(u, s)), ['locked', 'locked', 'locked']);
});
test('recognition: result, silence, leaving, and giving up after two failures', async () => {
  const run = (act) => new Promise((resolve) => { listen({ onEnd: (texts, problem) => resolve([texts, problem]) }); setTimeout(() => act(FakeRecognition.last)); });
  assert.deepEqual(await run((r) => { r.say('guten Tag', 'gute Tage'); r.onend(); }), [['guten Tag', 'gute Tage'], '']);
  assert.deepEqual(await run((r) => { r.onerror({ error: 'no-speech' }); r.onend(); }), [[], 'quiet']);
  let told = false;
  listen({ onEnd: () => { told = true; } }); stopListening();
  assert.ok(FakeRecognition.last.aborted); assert.equal(told, false);
  assert.ok(speechOn());
  store.setting('speech', false); assert.equal(speechOn(), false); store.setting('speech', true);
  const fail = (r) => { r.onerror({ error: 'network' }); r.onend(); };
  assert.deepEqual(await run(fail), [[], 'broken']); assert.ok(speechOn());
  await run(fail); assert.equal(speechOn(), false);
});
