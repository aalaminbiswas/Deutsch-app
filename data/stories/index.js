// The story, keyed by vocabulary theme id (one chapter per unit). A chapter has scenes; each
// scene is one step on the path and lists the words it teaches and its beats, in order:
//   { tell: [de, bn, en] }                       narration
//   { who: 'Tom', line: [de, bn, en] }           a character speaks ('ich' = the learner as Rafi)
//   { tell: [de, bn, en], guess: 'zufällig', options: [[bn, en], ...], answer }
//                                                new word in its sentence: guess the meaning first (not scored)
//   { who, line, hear: [[bn, en], ...] }        heard before it is read: what did they say? First option is right
//   { who, line, loud: true }                    the learner reads it aloud before hearing it
//   { real: [spoken, written, bn, en] }          how it sounds in real life and how it is written
//   { word: 'übrigens', hook: { bn, en } }       word or phrase from the line before, with a memory hook
//   { truth: [de, bn, en], answer: true, why: { bn, en }, sense }
//                                                true or false? With sense: true, does the sentence make sense?
//   { recall: 'zufällig' }                       write the word from memory
//   { tip: { bn, en } }                          a short hint on usage or grammar
//   { ask: 'Frage?', options, answer }           question about the story
//   { reply: { bn, en }, options, answer }       which sentence fits the situation?
//   { build: [de, bn, en] }                      put the learner's own line together
//   { write: [de, bn, en], also: [de, ...] }     write the learner's own line; other right answers
//   { speak: [de, bn, en] }                      say it aloud, record it and compare
//   { free: { bn, en }, use, model: [de, bn, en] }  own words (must contain `use`), then compare with a model
// Single words go through all stages: guess, hook, true or false, recall, own sentence or line.
// Later scenes start by recalling words from earlier ones; that is added automatically.
import b1 from './b1/index.js';

export default { ...b1 };
