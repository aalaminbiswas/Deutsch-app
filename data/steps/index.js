// Story lessons: a cheat sheet explained step by step, the way one teaches a child. A sheet with a lesson here
// shows it at the top (js/steps.js); the tables stand below. One thought on each card, in this order:
// a little story, why, how, where it is used, a game, and only at the end a small table with one question to remember.
//   { sheet id: [card, ...] }   written with w() (Frau Jilapi explains) and h() (Herr Brezel asks or makes a mistake):
//   w(part, Bengali, English, show, question)     part: 'story' | 'why' | 'how' | 'where' | 'play' | 'end'
// show, all optional, drawn in this order:
//   scene   ['picture|colour|German|Bengali|English', ...]  picture: a person of js/steps.js or a name of js/icons.js;
//           colour nom, akk, dat, verb or empty; with '?' in front it appears after the right answer
//   bars    ['German|Bengali|English', ...]  each one higher than the last
//   time    [from, to, label]  a place on the road of time in percent, now = 50
//   change  [before, 'colour|after', noun or 'before>after', 'Bengali|English' before, 'Bengali|English' after]
//   chairs  [[word, ...], Bengali, English, end = '.']  the places of a sentence; end '' = only a part of a sentence
//   wrong   a sentence with a mistake; it is crossed out after the answer, and `lines` appear only then
//   lines   [[German, Bengali, English], ...]  with a gap ___ for the question of the card
//   table   [[cell, ...], ...]  first row = heads; a cell is German or 'Bengali|English'
//   note    [Bengali, English]
// question: q([right, wrong, ...], praise bn, praise en, hint bn, hint en); an option is German or 'Bengali|English'.
// [dat|dem] colours a word, **bold** works in all texts.
import wer from './a2-wer.js';
import verb from './a2-verb.js';
import satz from './a2-satz.js';
import wort from './a2-wort.js';

export default { ...wer, ...verb, ...satz, ...wort };
