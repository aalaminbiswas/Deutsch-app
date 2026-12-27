// The vocabulary themes of every level. They are always loaded, whatever level is chosen (js/my-level.js):
// words learned in one level still come back in the review after changing to another.
import a2 from './a2/vocab.js';
import b1 from './b1/vocab.js';
import b1More from './b1/vocab-more.js';
import b2 from './b2/vocab.js';
import b2More from './b2/vocab-more.js';
import { A2_THEMES, B1_THEMES } from './stories/side/index.js'; // the side stories bring their own word lists

export default { a2: [...a2, ...A2_THEMES], b1: [...b1, ...b1More, ...B1_THEMES], b2: [...b2, ...b2More] };
