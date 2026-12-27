// The big tests of the cheat sheets and the library. Run with: node --test tests/*.test.mjs
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { store } = await import('../js/store.js');
const { norm } = await import('../js/game/exercises.js');
const C = await import('../js/big-test.js');
const { default: CHEATS, TESTS } = await import('../data/cheats/index.js');

const ID = CHEATS[0].id;
const list = C.testOf(ID);
// Runs the whole test with `bad` wrong answers.
function take(bad, run = C.newRun(ID)) {
  run.order.forEach((qi, k) => C.answer(ID, run, k < bad ? 'xx' : list[qi].answers[0]));
  return C.finish(ID, run);
}

test('every sheet has a well-formed test, every question with options', () => {
  assert.deepEqual(Object.keys(TESTS), CHEATS.map((c) => c.id));
  CHEATS.forEach((c) => {
    const qs = C.testOf(c.id);
    assert.ok(qs.length >= 20, `${c.id}: ${qs.length} questions`);
    qs.forEach((q) => {
      assert.ok(q.why.bn && q.why.en && q.answers[0], `${c.id}: ${q.text}`);
      assert.ok(q.options?.length >= 2, `${c.id}: no options: ${q.text}`);
      assert.equal(new Set(q.options).size, q.options?.length || 0, `${c.id}: same option twice: ${q.text}`);
      assert.doesNotMatch(C.inLang(C.solved(q), 'en'), /[{}~|]|[\u0980-\u09ff]/, `${c.id}: ${q.text}`);
    });
    assert.equal(new Set(qs.map((q) => q.text + (q.options || q.answers).join())).size, qs.length, `${c.id}: a question comes twice`);
  });
});

test('every short form in the tables is asked for', () => {
  CHEATS.forEach((c) => {
    const seen = norm(C.testOf(c.id).map((q) => C.solved(q)).join(' ').replace(/[^\p{L}\p{N}]+/gu, ' ')).split(' ');
    const forms = c.tables.flatMap((tb) => tb.rows.flatMap((r) => r.slice(1).filter((x, i) => (tb.by === 'row' || !tb.c || tb.c[i]) && !x.includes(' + ')))).map((x) => norm(x.split('|')[0].replace(/\(.*\)/, '').replace(/[^\p{L}\p{N}]+/gu, ' '))).filter((x) => x && x.split(' ').length <= 2);
    const missing = forms.filter((f) => !f.split(' ').every((x) => seen.includes(x)));
    // Columns without a colour explain or give examples; patterns ('zum + Nomen'), sentence parts and a heading are no forms.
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
  assert.equal(store.get().tests[ID].tries, 3);
});

test('practice shortens the list of mistakes without counting as a test', () => {
  store.reset(); take(5);
  const run = C.practiceRun(ID);
  assert.equal(run.order.length, 5);
  assert.equal(take(2, run).wrong.length, 2);
  assert.equal(C.wrongOf(ID).length, 2);
  assert.equal(store.get().tests[ID].tries, 1);
});

test('an unfinished test is kept, wrong endings do not count as typos', () => {
  store.reset();
  const run = C.newRun(ID); C.answer(ID, run, 'mich');
  assert.deepEqual(C.loadRun(ID), run);
  take(0); assert.equal(C.loadRun(ID), null);
  const q = { answers: ['fährst'] };
  assert.ok(C.isRight(q, 'Faehrst ')); assert.ok(!C.isRight(q, 'fahrst')); assert.ok(!C.isRight(q, 'fährt'));
  // A test begun when the answers were still written goes on with what was written.
  const chosen = { options: ['Ich', 'Mich'], answers: ['Ich'] };
  assert.ok(C.isRight(chosen, 'Ich')); assert.ok(C.isRight(chosen, 'ich')); assert.ok(!C.isRight(chosen, 'Mich')); assert.ok(!C.isRight(chosen, 'du'));
});

// ---------- library ----------
const { LEVELS } = await import('../data/levels.js');
const { default: CLIPS } = await import('../data/audio-index.js');
const { audioKey } = await import('../js/audio-key.js');
const { default: CHECKLISTS } = await import('../data/checklists.js');
const { default: GRAMMAR } = await import('../data/tests/grammar.js');
const { default: TEXTS } = await import('../data/tests/texts.js');
const topics = LEVELS.flatMap((lv) => ['grammar', 'vocab', 'reading', 'listening', 'redemittel'].flatMap((sec) => lv.data[sec].map((item) => ({ lv, sec, item, id: item.id }))));
const MIN = { grammar: 20, vocab: 36, reading: 12, listening: 11, redemittel: 15 };

test('every library topic has a well-formed test', () => {
  const clips = new Set(CLIPS.map((name) => name.split('.')[0]));
  const ids = new Set(topics.map((x) => x.id));
  [...Object.keys(GRAMMAR), ...Object.keys(TEXTS)].forEach((id) => assert.ok(ids.has(id), id));
  topics.forEach(({ id, sec }) => {
    const [one, two] = [0, 1].map((seed) => C.testOf(id, seed));
    assert.ok(one.length >= MIN[sec], `${id}: ${one.length} questions`);
    assert.deepEqual(one.map((q) => q.answers), two.map((q) => q.answers), `${id}: the questions keep their places`);
    [...one, ...two].forEach((q) => {
      const name = `${id}: ${q.text || q.say}`;
      assert.ok(q.text || q.say, name);
      assert.ok(q.why.bn && q.why.en, `${name}: no reason`);
      q.answers.forEach((a) => assert.ok(a && (q.options || C.isRight(q, a)), `${name}: ${a} is not accepted`));
      assert.ok(!C.isRight(q, 'xx'), name);
      if (q.options) assert.ok(q.options.length >= 2 && new Set(q.options).size === q.options.length && q.options.includes(q.answers[0]), `${name}: options`);
      else assert.ok(q.done || q.text.split('___').length === 2, `${name}: one gap`);
      if (q.say) assert.ok(clips.has(audioKey(q.say)), `${name}: no recording`);
      [q.text, C.solved(q), ...(q.options || [])].forEach((x) => { assert.doesNotMatch(C.inLang(x, 'en'), /[{}~|#]|undefined|[\u0980-\u09ff]/, `${name}: ${x}`); assert.doesNotMatch(C.inLang(x, 'bn'), /[{}~|]/, name); });
    });
    const keys = one.map((q) => [q.task?.en, q.say, q.text, q.meaning?.en, q.options ? 'o' : ''].join());
    assert.equal(new Set(keys).size, keys.length, `${id}: twice: ${keys.find((k, i) => keys.indexOf(k) !== i)}`);
  });
});

test('every word of a theme is asked for at least twice', () => {
  topics.filter((x) => x.sec === 'vocab').forEach(({ id, item }) => assert.ok(C.testOf(id).length >= item.words.length * 2, id));
});

test('places given for the extra questions are in the text', () => {
  const flat = (s) => s.replace(/[„“"”]/g, '').replace(/\s+/g, ' ').toLowerCase();
  topics.filter((x) => TEXTS[x.id]).forEach(({ id, item }) => {
    const source = flat(item.text || item.lines.map((l) => l.t).join(' '));
    TEXTS[id].forEach((line) => { const place = line.split(' # ')[1]; assert.ok(place, `${id}: ${line}`); place.split('…').forEach((p) => assert.ok(source.includes(flat(p).trim().replace(/[.!,]$/, '')), `${id}: ${place}`)); });
  });
});

test('writing and speaking tasks have a check list; results from the first version are kept', () => {
  LEVELS.forEach((lv) => lv.data.writing.forEach((w) => assert.ok(CHECKLISTS[w.check], w.id)));
  store.importJSON(JSON.stringify({ settings: {}, cheats: { [ID]: { best: 95, tries: 1, passedAt: 5, wrong: [] } } }));
  assert.ok(C.hasPassed(ID)); assert.equal(store.get().cheats, undefined);
});
