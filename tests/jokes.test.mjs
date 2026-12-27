import './setup.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SCENES, RIGHT, WRONG, ASIDE, HELLO, ENDS, ENDS_OF } from '../data/jokes.js';

const source = fs.readFileSync(new URL('../js/couple.js', import.meta.url), 'utf8');
const names = new Set([...source.slice(source.indexOf('const POSE = {'), source.indexOf('const mirror')).matchAll(/(\w+): \{/g)].map((m) => m[1]));

test('every line of the couple has a speaker, both languages and poses that exist', () => {
  assert.deepEqual(Object.keys(SCENES), ['fight', 'tease', 'laugh', 'sulk']);
  for (const [who, bn, en, pair, fx = ''] of [...Object.values(SCENES).flat(2), ...HELLO.flat(), ...Object.values(ENDS).flat()]) {
    assert.ok(['h', 'w', ''].includes(who), bn);
    assert.ok(who ? bn && en : !bn && !en, bn);
    assert.equal(pair.split('/').length, 2, bn);
    pair.split('/').forEach((p) => assert.ok(names.has(p), `${bn}: no pose "${p}"`));
    assert.ok(['', 'ha'].includes(fx) || source.includes(`class="fx ${fx}"`), bn);
  }
  for (const [who, bn, en] of [...RIGHT, ...WRONG, ...ASIDE]) assert.ok(['h', 'w'].includes(who) && bn && en, bn);
});

test('every mood has enough little plays, and none is there twice', () => {
  const first = Object.values(SCENES).flat().map((scene) => scene[0][1]);
  Object.values(SCENES).forEach((list) => assert.ok(list.length >= 8));
  assert.equal(new Set(first).size, first.length);
});

test('in every introduction both say their name', () => {
  for (const scene of HELLO) for (const i of [1, 2]) {
    const all = scene.map((line) => line[i]).join(' ');
    assert.match(all, /Herr Brezel/); assert.match(all, /Frau Jilapi/);
  }
});

test('every mood has several endings, and all of them are used', () => {
  assert.deepEqual(Object.keys(ENDS_OF), [...Object.keys(SCENES), 'hello']);
  for (const list of Object.values(ENDS_OF)) { assert.ok(list.length >= 5); list.forEach((x) => assert.ok(ENDS[x], x)); }
  assert.equal(new Set(Object.values(ENDS_OF).flat()).size, Object.keys(ENDS).length);
});

test('the drawing carries its pose', async () => {
  const { couple } = await import('../js/couple.js');
  assert.match(couple('happy'), /data-m="laugh"/);
});
