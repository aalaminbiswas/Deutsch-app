// The big tests of the cheat sheets. Run with: node --test tests/*.test.mjs
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { store } = await import('../js/store.js');
const { norm } = await import('../js/game/exercises.js');
const C = await import('../js/cheat-test.js');
const { default: CHEATS, TESTS } = await import('../data/cheats/index.js');

const ID = CHEATS[0].id;
const list = C.testOf(ID);
// Runs the whole test with `bad` wrong answers.
function take(bad, run = C.newRun(ID)) {
  run.order.forEach((qi, k) => C.answer(ID, run, k < bad ? 'xx' : list[qi].answers[0]));
  return C.finish(ID, run);
}

test('every sheet has a well-formed test, mostly written answers', () => {
  assert.deepEqual(Object.keys(TESTS), CHEATS.map((c) => c.id));
  CHEATS.forEach((c) => {
    const qs = C.testOf(c.id);
    assert.ok(qs.length >= 20, `${c.id}: ${qs.length} questions`);
    qs.forEach((q) => {
      assert.ok(q.why.bn && q.why.en && q.answers[0], `${c.id}: ${q.text}`);
      assert.ok(q.options || q.text.split('___').length === 2, `${c.id}: one gap needed: ${q.text}`);
      assert.equal(new Set(q.options).size, q.options?.length || 0, `${c.id}: same option twice: ${q.text}`);
      assert.doesNotMatch(C.inLang(C.solved(q), 'en'), /[{}~|]|[\u0980-\u09ff]/, `${c.id}: ${q.text}`);
    });
    assert.equal(new Set(qs.map((q) => q.text + (q.options || q.answers).join())).size, qs.length, `${c.id}: a question comes twice`);
  });
});

test('every short form in the tables is asked for', () => {
  CHEATS.forEach((c) => {
    const seen = norm(C.testOf(c.id).map((q) => C.solved(q)).join(' ').replace(/[^\p{L}\p{N}]+/gu, ' ')).split(' ');
    const forms = c.tables.flatMap((tb) => tb.rows.flatMap((r) => r.slice(1))).map((x) => norm(x.split('|')[0].replace(/\(.*\)/, '').replace(/[^\p{L}\p{N}]+/gu, ' '))).filter((x) => x && x.split(' ').length <= 2);
    const missing = forms.filter((f) => !f.split(' ').every((x) => seen.includes(x)));
    // Sentence parts and a heading are no forms.
    if (c.id !== 'a1-satzbau') assert.deepEqual(missing.filter((f) => !/^(alles|oft) /.test(f)), [], c.id);
  });
});

test('90 percent passes, less does not, and a pass is kept', () => {
  store.reset();
  const allowed = Math.floor(list.length * 0.1 + 1e-9);
  assert.equal(take(allowed + 1).passed, false);
  assert.equal(C.hasPassed(ID), false);
  assert.equal(take(allowed).passed, true);
  take(list.length);
  assert.ok(C.hasPassed(ID));
  assert.equal(store.get().cheats[ID].tries, 3);
});

test('practice shortens the list of mistakes without counting as a test', () => {
  store.reset(); take(5);
  const run = C.practiceRun(ID);
  assert.equal(run.order.length, 5);
  assert.equal(take(2, run).wrong.length, 2);
  assert.equal(C.wrongOf(ID).length, 2);
  assert.equal(store.get().cheats[ID].tries, 1);
});

test('an unfinished test is kept, wrong endings do not count as typos', () => {
  store.reset();
  const run = C.newRun(ID); C.answer(ID, run, 'mich');
  assert.deepEqual(C.loadRun(ID), run);
  take(0); assert.equal(C.loadRun(ID), null);
  const q = { answers: ['fährst'] };
  assert.ok(C.isRight(q, 'Faehrst ')); assert.ok(!C.isRight(q, 'fahrst')); assert.ok(!C.isRight(q, 'fährt'));
});
