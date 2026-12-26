// Side stories: short adventures of the people from the main story, each a unit of its own on the path.
// They teach the words of the A2 and B1 exams that the main chapters leave out. The format is explained in build.js.
import { sideStory } from './build.js';
import zoo from './a2-01-zoo.js';
import fruehstueck from './a2-02-fruehstueck.js';
import postkarte from './a2-03-postkarte.js';
import anzug from './a2-04-anzug.js';
import sessel from './a2-05-sessel.js';
import cricket from './a2-06-cricket.js';
import tomaten from './a2-07-tomaten.js';
import stadttour from './a2-08-stadttour.js';
import ziege from './a2-09-ziege.js';
import uni from './a2-10-uni.js';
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

const A2 = [zoo, fruehstueck, postkarte, anzug, sessel, cricket, tomaten, stadttour, ziege, uni].map(sideStory);
const B1 = [dieb, flohmarkt, kochduell, krimidinner, patient, panne, hochzeit, schrank, praktikant, bruecke, brief, erfindung, insel, roman, wette, konferenz, tante, socken, lkw, streik, film, haus].map(sideStory);

export const A2_THEMES = A2.map((s) => s.theme);
export const B1_THEMES = B1.map((s) => s.theme);
export const SIDE_EXAMPLES = Object.assign({}, ...[...A2, ...B1].map((s) => s.examples));
export default Object.fromEntries([...A2, ...B1].map((s) => [s.theme.id, s.story]));
