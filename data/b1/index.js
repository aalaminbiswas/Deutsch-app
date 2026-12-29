// B1 content: each section lives in its own file.
import grammarCore from './grammar.js';
import grammarMore from './grammar-more.js';
import VOCAB from '../vocab.js';

const grammar = [...grammarCore, ...grammarMore];
const exams = [...examsFull, ...examsShort];
import reading from './reading.js';
import listening from './listening.js';
import writing from './writing.js';
import redemittel from './redemittel.js';
import redemittelMore from './redemittel-more.js';
import examsShort from './exams.js';
import examsFull from './exams-full.js';

export default { grammar, vocab: VOCAB.b1, reading, listening, writing, redemittel: [...redemittel, ...redemittelMore], exams };
