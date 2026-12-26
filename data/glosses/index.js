// English meanings shown when a word in a story or everyday scene is tapped. Keyed by vocabulary theme id;
// a unit that is not listed here has no word meanings, a tap on a line then shows its translation as before.
//   words.js     one meaning per word form, shared by all units. Nouns are written with a capital letter,
//                everything else small. 'form': 'meaning' or 'form': 'basic form = meaning' (at most 5 words)
//   b1/01-….js   meanings that depend on the sentence, for one unit: idioms, separable verbs, words with
//                several meanings. They come before words.js, and the first one that fits is used:
//     'na klar': 'of course'                   words that belong together
//     'rufe … an': 'anrufen = call'            … stands for any words up to the next punctuation mark
//     '[zu] teuer': 'too'                      only the words in [ ] get the meaning, the others are context
//     '[das] *N': 'the'                        *N is any word with a capital letter
//     A small letter also fits a capital one, a capital letter only itself ('Sie' is not 'sie').
//   NAMES        names and sounds that need no meaning
// The test "every word of the glossed units has a meaning" lists what is missing.
import phrases from './phrases.js';
import smalltalk from './b1/01-smalltalk.js';
import verbenAlltag from './b1/02-verben-alltag.js';
import telefon from './b1/03-telefon.js';
import einladung from './b1/04-einladung.js';

export { default as WORDS } from './words.js';
export { default as NAMES } from './names.js';
export const PHRASES = phrases; // for all units, after the unit's own

export default {
  'b1-v-smalltalk': smalltalk,
  'b1-v-verben-alltag': verbenAlltag,
  'b1-v-telefon': telefon,
  'b1-v-einladung': einladung,
};
