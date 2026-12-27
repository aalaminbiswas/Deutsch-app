// The explanations at the top of the cheat sheets. Run with: node --test tests/*.test.mjs
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { default: STEPS } = await import('../data/steps/index.js');
const { default: CHEATS } = await import('../data/cheats/index.js');
const { blocksOf, askedSentence, answered } = await import('../js/step-sentences.js');
const { viewCheat } = await import('../js/screens/cheats.js');
const { store } = await import('../js/store.js');

const BN = /[\u0980-\u09ff]/;
const sheet = (id) => CHEATS.find((c) => c.id === id);

test('every A2 sheet has an explanation, and every explanation a sheet', () => {
  assert.deepEqual(CHEATS.filter((c) => c.lvl === 'a2' && !STEPS[c.id]).map((c) => c.id), []);
  assert.deepEqual(Object.keys(STEPS).filter((id) => !sheet(id)), []);
});

test('first something to understand, then to memorise, at the end a sentence of one’s own', () => {
  for (const [id, { parts }] of Object.entries(STEPS)) {
    const kinds = parts.map((x) => x.kind).join('');
    assert.match(kinds, /^u+m+x+b$/, id);
    assert.ok(blocksOf({ parts }).some((b) => b.ask), `${id}: no question`);
    assert.ok(parts.at(-1).blocks.some((b) => b.ol) && parts.at(-1).blocks.some((b) => b.s), `${id}: no steps`);
  }
});

test('nothing of the sheet is lost: every table is in a yellow part, difference and tip are there', () => {
  for (const [id, lesson] of Object.entries(STEPS)) {
    const yellow = lesson.parts.filter((x) => x.kind === 'm').flatMap((x) => x.blocks);
    assert.deepEqual(yellow.filter((b) => 't' in b).map((b) => b.t).sort(), sheet(id).tables.map((_, i) => i), id);
    // The explanation of the adjectives says what is in its "diff" step by step.
    for (const name of id === 'a2-adjektiv' ? ['tip'] : ['diff', 'tip']) assert.equal(blocksOf(lesson).filter((b) => b.sheet === name).length, sheet(id)[name] ? 1 : 0, `${id}: ${name}`);
  }
});

test('all texts exist in both languages', () => {
  for (const [id, lesson] of Object.entries(STEPS)) {
    const pairs = [lesson.goal.slice(1), ...lesson.parts.map((x) => x.title), ...blocksOf(lesson).flatMap((b) => [b.p, b.skip, b.s?.slice(1), b.ask, b.ok, b.hint, ...(b.ol || [])])].filter(Boolean);
    pairs.forEach(([bn, en]) => { assert.ok(bn && en && !BN.test(en), `${id}: ${en}`); });
    JSON.stringify(lesson).match(/\[(\w+)\|/g)?.forEach((x) => assert.match(x, /^\[(nom|akk|dat|verb)\|$/, id));
  }
});

test('questions have different options, a gap has one German answer', () => {
  for (const [id, lesson] of Object.entries(STEPS)) for (const b of blocksOf(lesson).filter((x) => x.ask)) {
    assert.ok(b.options.length >= 2 && new Set(b.options).size === b.options.length, `${id}: ${b.ask[0]}`);
    if (askedSentence(b)) assert.doesNotMatch(answered(b), /___|undefined|[\u0980-\u09ff]/, id);
  }
});

test('the page shows it in both languages without raw marks', () => {
  store.reset();
  for (const lang of ['bn', 'en']) {
    store.setting('whyLang', lang); store.setting('lang', lang);
    for (const id of Object.keys(STEPS)) assert.doesNotMatch(viewCheat(id).replace(/<[^>]*>/g, ' '), /undefined|\*\*|\[(nom|akk|dat|verb)\|/, `${id} ${lang}`);
  }
});

test('three separate piles: one card of each is seen, nothing is lost', () => {
  for (const [id, { parts }] of Object.entries(STEPS)) {
    const piles = viewCheat(id).split('data-deck="').slice(1);
    assert.deepEqual(piles.map((x) => x[0]), ['u', 'm', 'x'], id);
    piles.forEach((html) => {
      const cards = html.match(/<section class="step-part [umx]"[^>]*>/g);
      assert.equal(cards.length, parts.filter((x) => x.kind === html[0]).length, `${id} ${html[0]}`);
      assert.deepEqual(cards.map((x) => x.includes('hidden')), cards.map((_, i) => i > 0), `${id} ${html[0]}`);
    });
  }
});

test('an exception is short: one or two paragraphs and at most two sentences', () => {
  for (const [id, { parts }] of Object.entries(STEPS)) for (const { blocks } of parts.filter((x) => x.kind === 'x')) {
    assert.ok(blocks[0].p && blocks.filter((b) => b.s).length <= 2 && blocks.length <= 4, id);
  }
});
