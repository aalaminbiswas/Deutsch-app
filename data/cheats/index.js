// Cheat sheets: one grammar topic at a glance, shown under Mehr. Listed per level (A1 too, for the basics; B2 has none yet).
//   id, lvl, group (id from GROUPS), de, title { bn, en }, forms
//           de and title are the name of the grammar topic, never its forms; forms ('ich · mich · mir') stands small below
//   tables: [{ title?, heads: [head, ...], rows: [[label, cell, ...], ...], c?: [colour, ...], by?: 'row' }]
//           head, label and cell are 'German|Bengali|English'; every German form shows its meaning under it.
//           c gives the colour of each column (without the label column), or of each row with by: 'row':
//           'nom' | 'akk' | 'dat' | 'gen' | 'verb' | ''
//   diff { bn, en }   what tells two forms apart that look the same in Bengali (optional)
//   examples: [[de, bn, en] x 3]   [akk|mich] in the German sentence is coloured
//   tip { bn, en }    a memory hook
//   quiz: 5 questions { q, options, answer, explain }
//   more: grammar topics (ids of data/*/grammar.js) and rules (ids of data/rules.js), both optional
//   find: RegExp      finds sentences of the stories that use the form
//   The big test of a sheet is in <level>-tests.js.
import { isOpen, ofLevel } from '../../js/my-level.js';
import a1 from './a1.js';
import a1More from './a1-more.js';
import a1Tests from './a1-tests.js';
import a1MoreTests from './a1-more-tests.js';
import a2 from './a2.js';
import a2Tests from './a2-tests.js';
import b1 from './b1.js';
import b1Tests from './b1-tests.js';

export const GROUPS = {
  wer: { bn: 'সর্বনাম, আর্টিকেল ও Kasus', en: 'Pronouns, articles and cases' },
  verb: { bn: 'ক্রিয়া', en: 'Verbs' },
  satz: { bn: 'বাক্য গঠন', en: 'Building sentences' },
  wort: { bn: 'সময়, জায়গা, সংখ্যা', en: 'Time, place, numbers' },
};
export const TESTS = ofLevel({ ...a1Tests, ...a1MoreTests, ...a2Tests, ...b1Tests });
export default [...a1, ...a1More, ...a2, ...b1].filter((c) => isOpen(c.lvl));
