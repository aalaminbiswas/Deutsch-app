// The story, keyed by vocabulary theme id (one chapter per unit). A chapter has scenes; each
// scene is one step on the path and lists the words it teaches and its beats, in order:
//   { tell: [de, bn, en] }                       narration
//   { who: 'Tom', line: [de, bn, en] }           a character speaks ('ich' = the learner as Rafi)
//   { word: 'übrigens' }                         a word from the line before, with its meaning
//   { tip: { bn, en } }                          a short hint on usage or grammar
//   { ask: 'Frage?', options, answer }           question about the story
//   { reply: { bn, en }, options, answer }       which sentence fits the situation?
//   { build: [de, bn, en] }                      put the learner's own line together
//   { write: [de, bn, en], also: [de, ...] }     write the learner's own line; other right answers
//   { speak: [de, bn, en] }                      say it aloud, record it and compare
//   { free: { bn, en }, model: [de, bn, en] }    own words, then compare with a model
import b1 from './b1.js';

export default { ...b1 };
