// B1 content: each section lives in its own file.
import grammarCore from './grammar.js';
import grammarMore from './grammar-more.js';
import vocabCore from './vocab.js';
import vocabMore from './vocab-more.js';
import { B1_THEMES } from '../stories/side/index.js';

const grammar = [...grammarCore, ...grammarMore];
const exams = [...examsFull, ...examsShort];
const vocab = [...vocabCore, ...vocabMore, ...B1_THEMES];
import reading from './reading.js';
import listening from './listening.js';
import writing from './writing.js';
import redemittel from './redemittel.js';
import examsShort from './exams.js';
import examsFull from './exams-full.js';

export default { grammar, vocab, reading, listening, writing, redemittel, exams };
