// Every word of the reading and listening texts of all levels: the check of own texts (js/german-checks.js) knows them as correct.
import a2 from './a2/index.js';
import b1 from './b1/index.js';
import b2 from './b2/index.js';

export default [...new Set([a2, b1, b2].flatMap((data) => [...data.reading, ...data.listening]).flatMap(({ text, lines = [] }) => [text, ...lines.map((l) => l.t)].join(' ').match(/[\p{L}-]+/gu)))];
