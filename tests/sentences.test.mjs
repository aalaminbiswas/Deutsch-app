// German on the pages outside the lessons: every word has a meaning, every sentence a translation.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { pageTexts, pageSentences } from '../scripts/page-texts.mjs';
import { glossesOf } from '../js/game/gloss-lookup.js';
import { translationOf, spokenOf } from '../js/sentences.js';
import { glossed } from '../js/game/gloss.js';
import { words, help } from '../js/german.js';
import { testOf, solved } from '../js/big-test.js';
import { LEVELS } from '../data/levels.js';
import CHEATS from '../data/cheats/index.js';
import SENTENCES from '../data/sentences/index.js';

const pages = pageTexts();
const visible = (html) => html.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&nbsp;/g, '_');

test('every word on these pages has a meaning', () => {
  const missing = new Set();
  for (const s of pageSentences(Object.values(pages).flat())) glossesOf(s, 'general').forEach((w) => { if (w.missing && !/^(chen|ung)$/.test(w.text)) missing.add(`${w.text}: ${s}`); });
  assert.deepEqual([...missing], []);
});

test('every question of the tests has a translation', () => {
  const ids = [...CHEATS.map((c) => c.id), ...LEVELS.flatMap(({ data }) => data.grammar.map((g) => g.id))];
  const missing = ids.flatMap((id) => testOf(id).filter((q) => !q.meaning && spokenOf(solved(q)).length && !translationOf(solved(q))).map((q) => `${id}: ${solved(q)}`))
    .filter((x) => !/[\u0980-\u09ff]/.test(x.replace(/\{[^{}]*\}/g, '')));
  assert.deepEqual(missing, []);
});

test('translations are complete', () => {
  for (const [de, [bn, en]] of Object.entries(SENTENCES)) {
    assert.match(bn, /[\u0980-\u09ff]/, de); assert.ok(en && !/[\u0980-\u09ff]/.test(en), de);
  }
  assert.deepEqual(translationOf('Das gibt es nicht im Buch, Xaver.'), null);
});

test('a text keeps every letter, with gaps, hints and colours', () => {
  assert.equal(visible(glossed('Ich gehe nach Hause.', [], { list: 'general' })), 'Ich gehe nach Hause.');
  assert.equal(visible(words('___ sehe [akk|dich] heute. (gehen)', { answers: ['Ich'] })), '_ sehe dich heute. (gehen)');
  assert.equal(visible(words('___ sehe dich.', { answers: ['Ich'], open: true })), 'Ich sehe dich.');
  assert.equal(visible(words('ein schön___ Tag', { answers: ['er'] })), 'ein schön_ Tag');
  assert.match(words('ein schön___ Tag', { answers: ['er'], open: true }), /<span class="gw"[^>]*>schön<b class="slot good">er<\/b><\/span>/);
  assert.match(visible(words('___ kommt. {লিনা~Lina}', { answers: ['Sie'] })), /^_ kommt\. (লিনা|Lina)$/);
});

test('what is asked for stays secret', () => {
  assert.match(words('Ich ___ dich heute an.', { answers: ['rufe'] }), /data-locked>an</); // anrufen
  assert.match(words('___ Haus ist groß.', { answers: ['Das'] }), /data-base="das Haus"[^>]*data-show="Haus"/);
  assert.doesNotMatch(words('___ Haus ist groß.', { answers: ['Das'], open: true }), /data-show/);
  assert.match(words('der Lebenslauf', { secret: ['der Lebenslauf'] }), /data-locked/);
});

test('the translation opens on a tap, or is there after the answer', () => {
  const { de } = LEVELS[0].data.grammar[0].examples[0];
  assert.match(help(de), /<div class="tr" hidden>/);
  assert.match(help(de, { shown: true }), /<div class="tr" >/);
  assert.equal(help('Xaver xt.'), '');
});
