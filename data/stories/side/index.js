// Side stories: short adventures of the people from the main story, each a unit of its own on the path.
// They teach the words of the Goethe B1 list that the main chapters leave out. The format is explained in build.js.
import { sideStory } from './build.js';
import dieb from './b1-01-dieb.js';
import flohmarkt from './b1-02-flohmarkt.js';
import kochduell from './b1-03-kochduell.js';
import krimidinner from './b1-04-krimidinner.js';
import patient from './b1-05-patient.js';
import panne from './b1-06-panne.js';

const B1 = [dieb, flohmarkt, kochduell, krimidinner, patient, panne].map(sideStory);

export const B1_THEMES = B1.map((s) => s.theme);
export const SIDE_EXAMPLES = Object.assign({}, ...B1.map((s) => s.examples));
export default Object.fromEntries(B1.map((s) => [s.theme.id, s.story]));
