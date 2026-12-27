// Translations of the German sentences that stand outside the stories: 'German sentence': ['Bengali', 'English'].
//   grammar.js    grammar topics, A1 cheat sheets and their tests
//   cheats-a2.js  A2 cheat sheets and their tests
//   cheats-b1.js  B1 cheat sheets and their tests
//   library.js    reading, listening and writing in the library and their tests
//   exams.js      practice exams
// One entry per sentence, written exactly as on the page: gaps are filled with the right answer, notes in brackets,
// {hints} and quotation marks are left out. js/sentences.js takes a longer text apart and puts the translations together.
// The examples of the grammar topics, the cheat sheets and the useful phrases carry their own translation: not here.
// tests/sentences.test.mjs names every sentence that is still missing.
import grammar from './grammar.js';
import cheatsA1 from './cheats-a1.js';
import cheatsA2 from './cheats-a2.js';
import cheatsB1 from './cheats-b1.js';
import library from './library.js';
import exams from './exams.js';

export default { ...grammar, ...cheatsA1, ...cheatsA2, ...cheatsB1, ...library, ...exams };
