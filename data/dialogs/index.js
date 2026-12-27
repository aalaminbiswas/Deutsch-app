// One conversation per unit, keyed by vocabulary theme id.
// lines: [speaker, Deutsch, বাংলা, English]; speaker 'du' is the learner's role.
import { ofLevel } from '../../js/my-level.js';
import a2 from './a2.js';
import b1 from './b1.js';
import b2 from './b2.js';

export default ofLevel({ ...a2, ...b1, ...b2 });
