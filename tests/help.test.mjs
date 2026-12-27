// The help button on questions with a written answer.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { beginning, choicesFor, pieces } from '../js/game/help-ideas.js';
import { drillsOf, checkDrill } from '../js/game/grammar.js';
import * as C from '../js/big-test.js';
import { LEVELS } from '../data/levels.js';

test('the first step shows how the answer begins, never the whole word', () => {
  assert.equal(beginning('Haus'), 'H _ _ _');
  assert.equal(beginning('Haus', { seen: true }), 'Ha _ _');
  assert.equal(beginning('die Tür'), 'die   T _ _');
  assert.equal(beginning('in'), 'i _');
  assert.equal(beginning('Ich gehe heute nach Hause.'), 'I… g… h… n… H…');
});

test('the choices hold the answer once and nothing else that is right', () => {
  const list = choicesFor('dem', ['den', 'mit']);
  assert.equal(list.length, 4); assert.equal(list.filter((x) => x === 'dem').length, 1);
  assert.ok(choicesFor('Meinem').every((x) => /^M/.test(x)));
  for (const { data } of LEVELS) for (const g of data.grammar) {
    const drills = drillsOf(g.id).filter((d) => d.kind === 'fill'); const pool = drills.flatMap((d) => d.answers);
    for (const d of drills) {
      const choices = choicesFor(d.answers[0], pool, (x) => checkDrill(x, d).ok);
      assert.ok(choices.length >= 2, `${g.id}: ${d.text}`);
      assert.equal(choices.filter((x) => checkDrill(x, d).ok).length, 1, `${g.id}: ${d.text} ${choices}`);
    }
  }
});

test('a sentence is put together from its words', () => {
  assert.deepEqual([...pieces('Ich gehe heute nach Hause.')].sort(), ['Hause', 'Ich', 'gehe', 'heute', 'nach'].sort());
  assert.equal(pieces('das Haus'), null);
});

test('a big test answer with help is right but stays among the mistakes', () => {
  const id = LEVELS[0].data.grammar[0].id; const run = C.newRun(id);
  const q = C.testOf(id, run.seed)[run.order[0]];
  assert.equal(C.answer(id, run, q.answers[0], true), true);
  assert.deepEqual(C.missed(id, run), [run.order[0]]);
  const plain = C.newRun(id);
  C.answer(id, plain, C.testOf(id, plain.seed)[plain.order[0]].answers[0]);
  assert.deepEqual(C.missed(id, plain), []);
});
