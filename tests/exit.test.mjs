// Leaving a finished topic or test, and keeping the field in sight. Run with: node --test tests/*.test.mjs
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

// A small history like the browser's.
const stack = [{ hash: '', state: null }]; let i = 0;
const session = new Map();
globalThis.sessionStorage = { getItem: (k) => session.get(k) ?? null, setItem: (k, v) => session.set(k, v), removeItem: (k) => session.delete(k) };
globalThis.location = { get hash() { return stack[i].hash; } };
globalThis.history = {
  get state() { return stack[i].state; },
  replaceState(state, _, hash = stack[i].hash) { stack[i] = { hash, state }; },
  go(n) { i += n; T.follow(); },
};
globalThis.dispatchEvent = () => T.follow();
const T = await import('../js/trail.js');
const { exitOf } = await import('../js/screens/exit.js');
const { shiftFor } = await import('../js/typing.js');
const open = (hash) => { stack.length = ++i; stack[i] = { hash, state: null }; T.follow(); };
T.follow();

const TEXT = '#/level/a2/reading/a2-r-1';
test('a finished test leads straight to the list, and back from there leaves the topic behind', () => {
  ['#/library', '#/level/a2', '#/level/a2/reading', TEXT, `${TEXT}/test`].forEach(open);
  assert.equal(exitOf(TEXT), '#/level/a2/reading');
  T.goBackTo(exitOf(TEXT));
  assert.equal(location.hash, '#/level/a2/reading');
  history.go(-1);
  assert.equal(location.hash, '#/level/a2');
});

test('a topic of the plan leads back to the plan', () => {
  open('#/'); open(TEXT); open(`${TEXT}/test`);
  assert.equal(exitOf(TEXT), '#/');
  T.goBackTo('#/');
  assert.equal(location.hash, '#/');
});

test('opened from elsewhere, the list takes the place of the page', () => {
  open('#/search'); open('#/cheats/a1-artikel'); const depth = i;
  T.goBackTo('#/level/a1/cheats');
  assert.equal(location.hash, '#/level/a1/cheats');
  assert.equal(i, depth);
});

test('the field is moved only when the keyboard or the bar hides it', () => {
  assert.equal(shiftFor({ top: 300, bottom: 350 }, 100, 500), 0);
  assert.ok(shiftFor({ top: 600, bottom: 650 }, 100, 500) > 0);
  assert.ok(shiftFor({ top: 20, bottom: 70 }, 100, 500) < 0); // the case of the iPhone: pushed up too far
  assert.equal(shiftFor({ top: 200, bottom: 900 }, 100, 500), 0); // long field
});
