// A2 content: each section lives in its own file.
import grammarCore from './grammar.js';
import grammarMore from './grammar-more.js';
import VOCAB from '../vocab.js';
import reading from './reading.js';
import moreReading from './reading-more.js';
import listening from './listening.js';
import moreListening from './listening-more.js';
import writing from './writing.js';
import redemittel from './redemittel.js';
import redemittelMore from './redemittel-more.js';
import exams from './exams.js';

const grammar = [...grammarCore, ...grammarMore];

export default { grammar, vocab: VOCAB.a2, reading: [...reading, ...moreReading], listening: [...listening, ...moreListening], writing, redemittel: [...redemittel, ...redemittelMore], exams };
