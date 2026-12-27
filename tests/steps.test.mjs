// Story lessons of the cheat sheets. Run with: node --test tests/*.test.mjs
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { default: STEPS } = await import('../data/steps/index.js');
const { default: CHEATS } = await import('../data/cheats/index.js');
const { icon } = await import('../js/icons.js');
const { isPerson, placeOf } = await import('../js/screens/steps.js');
const { sentencesOfCard } = await import('../js/step-sentences.js');
const { store } = await import('../js/store.js');

const BN = /[\u0980-\u09ff]/;
const cards = Object.entries(STEPS).flatMap(([id, list]) => list.map((c, i) => ({ c, at: `${id} ${i + 1}` })));

test('every A2 sheet has a story lesson, and every lesson a sheet', () => {
  assert.deepEqual(CHEATS.filter((c) => c.lvl === 'a2' && !STEPS[c.id]).map((c) => c.id), []);
  assert.deepEqual(Object.keys(STEPS).filter((id) => !CHEATS.some((c) => c.id === id)), []);
});

test('a lesson begins with a story, has games and ends with one thing to remember', () => {
  for (const [id, list] of Object.entries(STEPS)) {
    assert.equal(list[0].part, 'story', id);
    assert.ok(list.filter((c) => c.ask).length >= 3, `${id}: questions`);
    assert.ok(list.at(-1).part === 'end' && list.at(-1).table && list.at(-1).note, id);
  }
});

test('all texts exist in both languages', () => {
  for (const { c, at } of cards) {
    const pairs = [c.say, c.note, c.ask?.ok, c.ask?.hint, ...(c.lines || []).map((l) => l.slice(1)), c.chairs?.slice(1, 3)].filter(Boolean);
    pairs.forEach(([bn, en]) => { assert.match(bn, BN, at); assert.ok(en && !BN.test(en), `${at}: ${en}`); });
    JSON.stringify(c).match(/\[(\w+)\|/g)?.forEach((x) => assert.match(x, /^\[(nom|akk|dat|verb)\|$/, at));
  }
});

test('questions have different options, a gap has a question, pictures exist', () => {
  for (const { c, at } of cards) {
    if (c.ask) assert.ok(c.ask.options.length >= 2 && new Set(c.ask.options).size === c.ask.options.length, at);
    if (JSON.stringify(c.lines || '').includes('___')) assert.ok(c.ask && !c.ask.options[0].includes('|'), at);
    sentencesOfCard(c).forEach(([de]) => assert.doesNotMatch(de, /___|undefined/, at));
    (c.scene || []).forEach((x) => { const name = x.split('|')[0]; assert.ok(isPerson(name) || !icon(name).includes('undefined'), `${at}: ${name}`); });
    if (c.table) assert.ok(c.table.every((r) => r.length <= c.table[0].length), at);
  }
});

test('a lesson goes on where it was left', () => {
  store.reset();
  assert.deepEqual(placeOf('a2-dativ'), { at: 0, far: 0 });
  store.get().steps['a2-dativ'] = { at: 4, far: 6 };
  store.importJSON(store.exportJSON());
  assert.equal(placeOf('a2-dativ').at, 4);
  store.get().steps['a2-dativ'] = { at: 99, far: 99 }; // the lesson has become shorter
  assert.equal(placeOf('a2-dativ').at, STEPS['a2-dativ'].length - 1);
});
