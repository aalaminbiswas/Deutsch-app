// Side stories: short adventures of the people from the main story, each a unit of its own on the path.
// They teach the words of the Goethe B1 list that the main chapters leave out. The format is explained in build.js.
import { sideStory } from './build.js';
import dieb from './b1-01-dieb.js';
import flohmarkt from './b1-02-flohmarkt.js';
import kochduell from './b1-03-kochduell.js';
import krimidinner from './b1-04-krimidinner.js';
import patient from './b1-05-patient.js';
import panne from './b1-06-panne.js';
import hochzeit from './b1-07-hochzeit.js';
import schrank from './b1-08-schrank.js';
import praktikant from './b1-09-praktikant.js';
import bruecke from './b1-10-bruecke.js';
import brief from './b1-11-brief.js';
import erfindung from './b1-12-erfindung.js';
import insel from './b1-13-insel.js';
import roman from './b1-14-roman.js';
import wette from './b1-15-wette.js';
import konferenz from './b1-16-konferenz.js';
import tante from './b1-17-tante.js';
import socken from './b1-18-socken.js';
import lkw from './b1-19-lkw.js';
import streik from './b1-20-streik.js';
import film from './b1-21-film.js';
import haus from './b1-22-haus.js';

const B1 = [dieb, flohmarkt, kochduell, krimidinner, patient, panne, hochzeit, schrank, praktikant, bruecke, brief, erfindung, insel, roman, wette, konferenz, tante, socken, lkw, streik, film, haus].map(sideStory);

export const B1_THEMES = B1.map((s) => s.theme);
export const SIDE_EXAMPLES = Object.assign({}, ...B1.map((s) => s.examples));
export default Object.fromEntries(B1.map((s) => [s.theme.id, s.story]));
