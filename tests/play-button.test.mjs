// A button that plays German: the second tap stops it, another button takes over.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.Audio = class { play() { return Promise.resolve(); } pause() { this.paused = true; } };
globalThis.fetch = () => new Promise(() => {}); // the recording never ends by itself
const { playOn } = await import('../js/play-button.js');

const button = (html) => {
  const names = new Set();
  return { innerHTML: html, label: 'Anhören', matches: () => true, getAttribute() { return this.label; }, setAttribute(_, v) { this.label = v; },
    classList: { add: (x) => names.add(x), remove: (x) => names.delete(x), contains: (x) => names.has(x) } };
};
const playing = (b) => b.classList.contains('playing');

test('a second tap stops the sound and gives the button its look back', () => {
  const b = button('🔊'); let ended = 0;
  assert.equal(playOn(b, 'Guten Tag!', { onend: () => { ended++; } }), true);
  assert.ok(playing(b)); assert.match(b.innerHTML, /<svg/); assert.notEqual(b.label, 'Anhören');
  assert.equal(playOn(b, 'Guten Tag!'), false);
  assert.ok(!playing(b)); assert.equal(b.innerHTML, '🔊'); assert.equal(b.label, 'Anhören'); assert.equal(ended, 1);
});
test('another button stops the first one', () => {
  const [a, b] = [button('🔊'), button('▶')];
  playOn(a, 'Guten Tag!'); playOn(b, 'Danke!');
  assert.ok(!playing(a)); assert.equal(a.innerHTML, '🔊'); assert.ok(playing(b));
  playOn(b, 'Danke!');
});
test('a second in a conversation is found in the right recording', async () => {
  const { clipAt } = await import('../js/tts.js');
  assert.deepEqual(clipAt([5, 7, 9], 0), { i: 0, at: 0 });
  assert.deepEqual(clipAt([5, 7, 9], 5), { i: 1, at: 0 });
  assert.deepEqual(clipAt([5, 7, 9], 14), { i: 2, at: 2 });
  assert.deepEqual(clipAt([5, 7, 9], 99), { i: 2, at: 8.7 }); // the very end: a little is still heard
  assert.deepEqual(clipAt([5, 7, 9], -1), { i: 0, at: 0 });
});
