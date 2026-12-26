// B1 content: each section lives in its own file.
import grammarCore from './grammar.js';
import grammarMore from './grammar-more.js';
import vocabCore from './vocab.js';
import vocabMore from './vocab-more.js';

const grammar = [...grammarCore, ...grammarMore];
const vocab = [...vocabCore, ...vocabMore];
import reading from './reading.js';
import listening from './listening.js';
import writing from './writing.js';
import redemittel from './redemittel.js';
import exams from './exams.js';

export default { grammar, vocab, reading, listening, writing, redemittel, exams };
