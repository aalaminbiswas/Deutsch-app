// The total progress of a level counts everything that can be finished.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { store } = await import('../js/store.js');
const { LEVELS } = await import('../data/levels.js');
const { unitsOf } = await import('../js/game/units.js');
const { finishStep } = await import('../js/game/progress.js');
const { levelProgress, sectionProgress } = await import('../js/level-progress.js');

const a2 = LEVELS[0];

test('a finished step, topic, big test and practice exam each move the level', () => {
  assert.equal(levelProgress(a2).done, 0);
  const [unit] = unitsOf('a2');
  const plain = unit.steps.find((s) => !s.topic && s.kind !== 'boss');
  finishStep(unit, plain, { stars: 3, firstTry: 5 });
  finishStep(unit, plain, { stars: 3, firstTry: 5 });
  assert.equal(levelProgress(a2).done, 1, 'a repeated step counts once');

  finishStep(unit, unit.steps.find((s) => s.kind === 'grammar'), { stars: 3, firstTry: 5 });
  assert.deepEqual([levelProgress(a2).done, sectionProgress(a2, 'grammar').done], [3, 1], 'the topic is finished in the library too');

  const text = a2.data.reading[0];
  store.markDone(text.id, true);
  assert.equal(levelProgress(a2).done, 4);
  store.get().tests[text.id] = { best: 95, tries: 1, passedAt: Date.now() };
  assert.deepEqual([levelProgress(a2).done, sectionProgress(a2, 'reading').done], [5, 2]);
  assert.equal(levelProgress(LEVELS[1]).done, 0, 'other levels do not move');
});

test('the parts add up to the whole', () => {
  const p = levelProgress(a2);
  assert.equal(p.of, Object.values(p.parts).reduce((n, x) => n + x.of, 0));
  assert.ok(p.pct > 0 && p.pct < 5);
});
