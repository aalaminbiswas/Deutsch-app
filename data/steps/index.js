// The explanation of a cheat sheet in plain words, shown at the top of it (js/screens/steps.js).
// Every part is a card. The cards to understand, to memorise and the exceptions are three separate piles; the learner swipes
// from one card to the next. Keep a part short.
// It keeps two things apart: violet = to be understood once, yellow = to be learned by heart.
// Rules for the texts: short sentences, no pictures or comparisons that need an explanation themselves, first an
// example, then the rule, always how Bengali (or English) does it, and why something can only be memorised.
//   { sheet id: { goal: [German, Bengali, English], parts: [part, ...] } }
//   U(Bengali, English, block, ...)  understand      M(...)  memorise      X(...)  an exception, kept in <level>-ausnahmen.js      B(...)  put it together, in steps
// Most sheets of A1 and all of B1 are not explained in cards, they only have exceptions: { sheet id: { parts: [X(...), ...] } }, without a goal.
// The A2 grammar topics are in a2-grammatik.js: most of them share the cards of a cheat sheet.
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
import a1More from './a1-mehr.js';
import grammar from './a2-grammatik.js';
import exceptions from './a2-ausnahmen.js';
import a1Exceptions from './a1-ausnahmen.js';
import b1Exceptions from './b1-ausnahmen.js';

const lessons = { ...wer, ...verb, ...satz, ...wort };
// The exceptions stand behind the yellow parts and before the sentence of one's own.
const explained = Object.entries(lessons).map(([id, { goal, parts }]) => [id, { goal, parts: [...parts.slice(0, -1), ...(exceptions[id] || []), parts.at(-1)] }]);
const onlyExceptions = Object.entries({ ...a1Exceptions, ...b1Exceptions }).map(([id, parts]) => [id, { parts }]);
export default Object.fromEntries([...explained, ...Object.entries({ ...a1More, ...grammar }), ...onlyExceptions]);
