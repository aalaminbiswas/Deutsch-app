// Progress in two windows, reset, own words, the order of search results, and long talks on Android.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { store } = await import('../js/store.js');
const { addCustom, findCustom, changeCustom, dropCustom } = await import('../js/srs.js');
const { rankOf } = await import('../js/screens/search.js');
const { joinParts } = await import('../js/speech.js');
const KEY = 'deutsch-app:v1';

test('what was done in a second window is taken over', () => {
  store.setting('lang', 'en');
  assert.equal(store.sync(), false); // its own save is no news
  const other = JSON.parse(localStorage.getItem(KEY)); other.done['a2-g-dativ'] = { at: 1 };
  localStorage.setItem(KEY, JSON.stringify(other));
  assert.equal(store.sync(), true);
  store.setting('lang', 'bn');
  assert.ok(JSON.parse(localStorage.getItem(KEY)).done['a2-g-dativ']);
  localStorage.setItem(KEY, '{broken');
  assert.equal(store.sync(), false);
  assert.ok(store.isDone('a2-g-dativ'));
});

test('own words can be corrected and deleted, with their review', () => {
  const id = addCustom({ de: 'die Katze', meaning: 'cat', ex: '' });
  assert.equal(findCustom(' Die katze ').id, id);
  changeCustom(id, { meaning: 'বিড়াল' });
  assert.equal(findCustom('die Katze').meaning, 'বিড়াল');
  assert.ok(store.get().srs.cards[id]);
  dropCustom(id);
  assert.equal(findCustom('die Katze'), undefined);
  assert.equal(store.get().srs.cards[id], undefined);
});

test('the word itself comes first in the search, then its meaning, then longer words and texts', () => {
  const rank = (title, means, n) => rankOf({ title, means }, n);
  assert.equal(rank('essen', ['to eat', 'খাওয়া'], 'essen'), 0);
  assert.equal(rank('das Haus, -ä-er', [], 'haus'), 0);
  assert.equal(rank('essen', ['to eat', 'খাওয়া'], 'eat'), 1);
  assert.equal(rank('die Hausaufgabe, -n', [], 'haus'), 2);
  assert.equal(rank('das Krankenhaus', [], 'haus'), 3);
  assert.equal(rank('Im Restaurant', [], 'essen'), 4);
});

test('a long talk is not written down several times on Android', () => {
  assert.equal(joinParts(['ich', 'ich bin', 'ich bin heute müde']), 'ich bin heute müde');
  assert.equal(joinParts(['Ich bin müde. ', 'ich bin müde und gehe', ' nach Hause']), 'ich bin müde und gehe nach Hause');
  assert.equal(joinParts(['Guten Tag', ' ich heiße Rafi']), 'Guten Tag ich heiße Rafi');
  assert.equal(joinParts(['ich', 'ichthyologie']), 'ich ichthyologie');
  assert.equal(joinParts([]), '');
});
