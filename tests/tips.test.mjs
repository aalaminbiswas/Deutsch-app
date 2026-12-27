// Every unit has its own tips for the couple, and answers get a reason that fits the word.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import tips, { GENERAL } from '../data/tips.js';
import { WOW } from '../data/jokes.js';
import { PATH } from '../data/path.js';
import { mapHeight, stopAt, riversOf } from '../js/game/map.js';

const good = ([kind, bn, en]) => {
  assert.ok(['gram', 'trick', 'say', 'fact'].includes(kind), kind);
  assert.match(bn, /[\u0980-\u09ff]/); assert.ok(en.length > 10 && !/[\u0980-\u09ff]/.test(en), en);
  for (const text of [bn, en]) assert.equal(text.split('**').length % 2, 1, text);
};

test('every unit of the path has at least three tips in both languages', () => {
  for (const [id] of Object.values(PATH).flat()) assert.ok(tips[id]?.length >= 3, id);
  Object.values(tips).flat().forEach(good); GENERAL.forEach(good);
  for (const [bn, en] of WOW) assert.ok(bn && en);
});

test('the reason after an answer comes in both languages', async () => {
  const { answerTip } = await import('../js/tips.js');
  const { WORDS } = await import('../data/words/index.js');
  for (const w of WORDS) for (const ok of [true, false]) {
    const { text } = answerTip(ok, 'b1-v-smalltalk', { w, article: /^(der|die|das) /.test(w.head) });
    assert.equal(text.length, 2); assert.ok(text[0] && text[1] && !/undefined/.test(text[0])); assert.ok(!/[\u0980-\u09ff]|undefined/.test(text[1]), text[1]);
  }
});

test('the map has its stops in order, and every bridge lies between two of them', () => {
  for (const n of [1, 5, 20, 38]) {
    const ys = Array.from({ length: n }, (_, i) => stopAt(i, n).y);
    ys.forEach((y, i) => assert.ok(y > 0 && y < mapHeight(n) && (!i || y < ys[i - 1])));
    for (const r of riversOf(n)) assert.ok(ys.every((y) => Math.abs(y - r) > 120), `river ${r}`);
  }
});
