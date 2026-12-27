// German on the pages outside the lessons: every word has a meaning, every sentence a translation.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { pageTexts, pageSentences, longTexts, piecesIn } from '../scripts/page-texts.mjs';
import { glossesOf } from '../js/game/gloss-lookup.js';
import { translationOf, spokenOf } from '../js/sentences.js';
import { glossed } from '../js/game/gloss.js';
import { words, help, passage, transcript } from '../js/german.js';
import { testOf, solved } from '../js/big-test.js';
import { LEVELS } from '../data/levels.js';
import CHEATS from '../data/cheats/index.js';
import { filledText } from '../js/exam-score.js';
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

// ---------- reading, listening, writing and the practice exams ----------
const long = longTexts();
const german = (s) => !/[\u0980-\u09ff]/.test(s);
const meaningsIn = (s) => glossesOf(s, 'general');

test('every word of the long texts has a meaning', () => {
  const missing = Object.values(long).flat().flatMap(piecesIn).filter((p) => german(p.text)).flatMap((p) => meaningsIn(p.text).filter((w) => w.missing).map((w) => `${w.text}: ${p.text}`));
  assert.deepEqual([...new Set(missing)], []);
});

test('every sentence of the long texts has a translation', () => {
  // Names, single words, numbers and lists of words to choose from need none: a tap on the word is enough.
  const plainEnough = (s) => (s.match(/\p{L}+/gu) || []).filter((w) => w.length > 1).length < 2 || s.includes(' · ') || meaningsIn(s).every((w) => !w.en || /^(und|Stock)$/.test(w.text));
  const missing = [...long.texts, ...long.questions].flatMap(piecesIn).filter((p) => !p.tr && german(p.text) && !plainEnough(p.text)).map((p) => p.text);
  assert.deepEqual([...new Set(missing)], []);
});

test('long texts keep every letter', () => {
  const only = (s) => s.replace(/\s+/g, '');
  const german = (html) => html.replace(/<span class="tr" hidden>[\s\S]*?<\/span>/g, '');
  for (const text of long.texts) assert.equal(only(visible(german(passage(text))).replace(/&#39;/g, "'").replace(/&amp;/g, '&')), only(text).replace(/_+/g, '_'));
  assert.match(transcript([{ s: 'Lena', t: 'Der Zug ist weg.' }]), /<b>Lena:<\/b>/);
});

test('gaps of an exam text are filled for reading aloud', () => {
  for (const { data } of LEVELS) for (const ex of data.exams) for (const part of ex.sections.flatMap((s) => s.parts)) {
    if (part.text && part.questions?.length) assert.doesNotMatch(filledText(part), /\(\d+\) ___/, part.title);
  }
});

test('small words follow their sentence', () => {
  const en = (sentence, word) => meaningsIn(sentence).find((w) => w.text === word).en;
  assert.equal(en('Laut einer Umfrage ist das gut.', 'Laut'), 'according to');
  assert.equal(en('Die Musik war laut.', 'laut'), 'loud, loudly');
  assert.equal(en('Er kümmert sich um die Texte.', 'um'), 'for, about');
  assert.equal(en('Wir treffen uns um acht.', 'um'), 'at (time)');
  assert.equal(en('Sie brauchen Ihren Ausweis.', 'Sie'), 'you (polite)');
  assert.equal(en('Er wohnt seit drei Jahren hier.', 'seit'), 'for (until now)');
  assert.equal(en('Der Termin war vor dem Essen.', 'vor'), 'before');
  assert.equal(en('Frau Lange hat Geburtstag.', 'Lange'), undefined);
});
