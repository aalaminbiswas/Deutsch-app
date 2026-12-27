// The story, keyed by vocabulary theme id (one chapter per unit). A chapter has scenes; each
// scene is one step on the path. It lists the words it teaches and has
//   recap: [de, bn, en]   what happened before; every scene but the first of the story has one
//   beats                 the story itself, told without a break: tell, line, hear, loud and what
//                         Rafi says (reply, build, write). Every line must follow from the one before.
//   practice              comes after the story: questions about it, then its words
// Beats:
//   { tell: [de, bn, en] }                       narration
//   { who: 'Tom', line: [de, bn, en] }           a character speaks ('ich' = the learner as Rafi)
//   { tell: [de, bn, en], guess: 'zufällig', options: [[bn, en], ...], answer }
//                                                practice: a new word in its sentence from the story; guess first (not scored)
//   { who, line, hear: [[bn, en], ...] }        heard before it is read: what did they say? First option is right
//   { who, line, loud: true }                    the learner reads it aloud before hearing it
//   { real: [spoken, written, bn, en] }          how it sounds in real life and how it is written
//   { word: 'übrigens', hook: { bn, en } }       word or phrase from the line before, with a memory hook
//   { truth: [de, bn, en], answer: true, why: { bn, en }, sense }
//                                                true or false? With sense: true, does the sentence make sense?
//   { recall: 'zufällig' }                       write the word from memory
//   { tip: { bn, en } }                          a short hint on usage or grammar
//   { order: [de, de, ...] }                     events of the story, listed in the right order
//   { ask: 'Frage?', options, answer }           question about the story
//   { reply: { bn, en }, options, answer }       which sentence fits the situation?
//   { build: [de, bn, en] }                      put the learner's own line together
//   { write: [de, bn, en], also: [de, ...] }     write the learner's own line; other right answers
//   { speak: [de, bn, en] }                      say it aloud, record it and compare
//   { free: { bn, en }, use, model: [de, bn, en] }  own words (must contain `use`), then compare with a model
// Single words go through all stages: guess, hook, true or false, recall, own sentence or line.
// Later scenes start by recalling words from earlier ones; that is added automatically.
import { ofLevel } from '../../js/my-level.js';
import a2 from './a2/index.js';
import b1 from './b1/index.js';
import b2 from './b2/index.js';
import side from './side/index.js'; // side stories: see side/build.js

export default ofLevel({ ...a2, ...b1, ...b2, ...side });
