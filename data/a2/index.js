// A2 content: each section lives in its own file.
import grammarCore from './grammar.js';
import grammarMore from './grammar-more.js';
import vocabCore from './vocab.js';
import reading from './reading.js';
import listening from './listening.js';
import writing from './writing.js';
import redemittel from './redemittel.js';
import exams from './exams.js';
import { A2_THEMES } from '../stories/side/index.js';

const grammar = [...grammarCore, ...grammarMore];
// The side stories bring their own word lists.
const vocab = [...vocabCore, ...A2_THEMES];

export default { grammar, vocab, reading, listening, writing, redemittel, exams };
