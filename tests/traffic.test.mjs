// The road of the map and what happens on it.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import SAY from '../data/traffic.js';
import { roadLine, stopAt } from '../js/game/map.js';
import { SCENES, ACTORS } from '../js/game/traffic.js';

test('the road passes every stop, in order', () => {
  for (const n of [5, 20, 38]) {
    const { line, stops } = roadLine(n);
    stops.forEach((s, i) => {
      const [x, y] = line[s / 4]; const p = stopAt(i, n);
      assert.ok(Math.hypot(x - p.x, y - p.y) < 5, `stop ${i}`); assert.ok(!i || s > stops[i - 1]);
    });
  }
});
test('everything said and everybody seen on the road exists, in all languages', () => {
  const source = fs.readFileSync(new URL('../js/game/traffic.js', import.meta.url), 'utf8');
  const said = [...source.matchAll(/say\(\w+, '(\w+)'/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(said)].sort(), Object.keys(SAY).sort());
  for (const [de, bn, en] of Object.values(SAY)) assert.ok(de && /[\u0980-\u09ff]/.test(bn) && en);
  for (const [, who] of source.matchAll(/= add\('(\w+)'/g)) assert.ok(ACTORS[who], who);
  assert.equal(Object.keys(SCENES).length, 10);
});
