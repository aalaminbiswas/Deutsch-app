// The explanation of a cheat sheet in plain words, shown at the top of it (js/screens/steps.js).
// Every part is a card; the learner swipes from one to the next. Keep a part short.
// It keeps two things apart: violet = to be understood once, yellow = to be learned by heart.
// Rules for the texts: short sentences, no pictures or comparisons that need an explanation themselves, first an
// example, then the rule, always how Bengali (or English) does it, and why something can only be memorised.
//   { sheet id: { goal: [German, Bengali, English], parts: [part, ...] } }
//   U(Bengali, English, block, ...)  understand      M(...)  memorise      B(...)  put it together, in steps
// blocks (**bold** and the coloured [dat|dem] work in all texts):
//   p     a paragraph [Bengali, English]
//   s     a sentence [German, Bengali, English], with sound
//   g     one sentence word by word: 'German|Bengali|English', ...
//   ol    numbered steps [Bengali, English], ...
//   t     table number n of the sheet (data/cheats/), can be covered to test oneself; every table must be in a lesson
//   diff  the "what is the difference" text of the sheet;   tip  its memory tip
//   skip  what need not be memorised
//   ask   a question: text bn, en, [right, wrong, ...], praise bn, en, hint bn, en; an option is German or 'Bengali|English'
import wer from './a2-wer.js';
import verb from './a2-verb.js';
import satz from './a2-satz.js';
import wort from './a2-wort.js';

export default { ...wer, ...verb, ...satz, ...wort };
