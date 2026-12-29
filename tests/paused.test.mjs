// Lessons that were left in the middle and go on later.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { pack, unpack, saveLesson, loadLesson, pausedAt, allPaused, dropLesson } = await import('../js/game/paused.js');
const { UNITS, unitsOf } = await import('../js/game/units.js');
const { exercisesFor } = await import('../js/game/player.js');
const { currentStep } = await import('../js/game/progress.js');

test('every lesson comes back exactly as it was', () => {
  const plain = (x) => JSON.parse(JSON.stringify(x)); // without fields that are undefined
  let most = 0;
  for (const unit of UNITS) for (const step of unit.steps) {
    const queue = exercisesFor(unit, step); const text = pack({ queue }); const back = unpack(text).queue;
    most = Math.max(most, text.length);
    assert.deepEqual(plain(back), plain(queue), `${unit.id}/${step.key}`);
    queue.forEach((e, i) => {
      assert.equal(back[i].options?.indexOf(back[i].w), e.options?.indexOf(e.w), 'the right option is still the word itself');
      if (e.drill?.pattern) assert.deepEqual(back[i].drill.pattern, e.drill.pattern);
    });
  }
  assert.ok(most < 150e3, `a saved lesson has ${most} characters: too many for the phone`);
});

test('the place, the score and the open mistakes are kept until the lesson is finished', () => {
  const [unit] = unitsOf('b1'); const id = `${unit.id}/${unit.steps[0].key}`;
  assert.equal(loadLesson(id), null);
  const queue = exercisesFor(unit, unit.steps[0]);
  queue.push({ ...queue[1], again: true });
  saveLesson(id, 0.4, { queue, at: 3, wrong: 1, firstTry: 2, scene: null });
  assert.equal(pausedAt(id).share, 0.4);
  const { at, wrong, firstTry, queue: back } = loadLesson(id);
  assert.deepEqual([at, wrong, firstTry, back.length, back.at(-1).again], [3, 1, 2, queue.length, true]);
  dropLesson(id);
  assert.equal(loadLesson(id), null);
});

test('a broken lesson starts again, and only the newest ones are kept', () => {
  localStorage.setItem('draft:lesson', JSON.stringify({ 'x/y': { at: 1, share: 0.5 } })); localStorage.setItem('draft:lesson:x/y', '[');
  assert.equal(loadLesson('x/y'), null);
  assert.equal(pausedAt('x/y'), undefined);
  for (let i = 0; i < 20; i++) saveLesson(`u/${i}`, 0.5, { queue: [{ type: 'intro' }], at: 1 });
  assert.equal(Object.keys(allPaused()).length, 12);
  assert.ok(loadLesson('u/19'));
  assert.equal(loadLesson('u/0'), null);
  assert.equal(localStorage.getItem('draft:lesson:u/0'), null);
  Object.keys(allPaused()).forEach(dropLesson);
  assert.deepEqual(allPaused(), {});
});

test('the path goes on in the unit whose lesson was left', () => {
  const unit = unitsOf('b1')[6];
  saveLesson(`${unit.id}/${unit.steps[0].key}`, 0.5, { queue: [{ type: 'intro' }], at: 1 });
  assert.equal(currentStep('b1').unit, unit);
  Object.keys(allPaused()).forEach(dropLesson);
  assert.notEqual(currentStep('b1').unit, unit);
});
