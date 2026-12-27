import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { both, exchanged, forgetTexts, L } from '../js/i18n.js';

test('a page in the middle of a task changes its language', () => {
  forgetTexts();
  both('পাস করা শিট', 'Sheets passed');
  L({ bn: 'আগে **ক্রিয়া**, তারপর বাকিটা', en: 'First the **verb**, then the rest' });
  assert.equal(exchanged(' পাস করা শিট ', 'en'), ' Sheets passed ');
  assert.equal(exchanged('Sheets passed', 'bn'), 'পাস করা শিট');
  assert.equal(exchanged('পাস করা শিট: ৩ / ২২', 'en'), 'Sheets passed: 3 / 22', 'part of a line, with its numbers');
  assert.equal(exchanged('ক্রিয়া', 'en'), 'verb', 'bold words are a text of their own on the page');
  assert.equal(exchanged('Du bist nett.', 'bn'), null, 'German stays');
});
test('a word inside another word is not exchanged', () => {
  forgetTexts();
  both('নাম', 'name');
  assert.equal(exchanged('surname', 'bn'), null);
});
