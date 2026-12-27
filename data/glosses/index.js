// English meanings shown when a word in a story or everyday scene is tapped. Keyed by vocabulary theme id;
// a unit that is not listed here has no word meanings, a tap on a line then shows its translation as before.
//   words/       one meaning per word form, shared by all units. Nouns are written with a capital letter,
//                everything else small. basic.js and small.js: 'form': 'meaning' or 'form': 'basic form = meaning'
//                (at most 5 words); verbs.js, nouns.js and adjectives.js: by basic form, see the top of each file
//   separable.js verbs in several parts ('ruft … an', 'freut sich'); the program finds the parts itself
//   phrases.js   idioms that mean the same in every unit
//   a2/, b1/, b2/ meanings that depend on the sentence, for one unit: idioms, separable verbs, words with
//                several meanings. They come before everything else, and the first one that fits is used:
//     'na klar': 'of course'                   words that belong together
//     'rufe … an': 'anrufen = call'            … stands for any words up to the next punctuation mark
//     '[zu] teuer': 'too'                      only the words in [ ] get the meaning, the others are context
//     '[das] *N': 'the'                        *N is any word with a capital letter
//     A small letter also fits a capital one, a capital letter only itself ('Sie' is not 'sie').
//   talks.js      the same for the live talks, all of them together
//   names.js      names and sounds that need no meaning
// What sie, ihr, der, zu, nach … mean in a sentence is worked out in js/game/gloss-lookup.js.
// To add a unit: a file in its level's folder (it may start empty), a line here, then run the test. "every word of the glossed units has a meaning" lists what is missing.
import { ofLevel } from '../../js/my-level.js';
import phrases from './phrases.js';
export { default as TALKS } from './talks.js';
export { default as GENERAL } from './general.js';
import smalltalk from './b1/01-smalltalk.js';
import verbenAlltag from './b1/02-verben-alltag.js';
import telefon from './b1/03-telefon.js';
import einladung from './b1/04-einladung.js';
import arzt from './b1/05-arzt.js';
import unterwegs from './b1/06-unterwegs.js';
import geld from './b1/07-geld.js';
import buero from './b1/08-buero.js';
import familie from './b1/09-familie.js';
import freizeit from './b1/10-freizeit.js';
import wohnen from './b1/11-wohnen.js';
import reparatur from './b1/12-reparatur.js';
import behoerden from './b1/13-behoerden.js';
import gefuehle from './b1/14-gefuehle.js';
import gefuehle2 from './b1/15-gefuehle2.js';
import charakter from './b1/16-charakter.js';
import meinung from './b1/17-meinung.js';
import konnektoren from './b1/18-konnektoren.js';
import verbenPraep from './b1/19-verben-praep.js';
import gesundheit from './b1/20-gesundheit.js';
import beruf from './b1/21-beruf.js';
import reisen from './b1/22-reisen.js';
import medien from './b1/23-medien.js';
import umwelt from './b1/24-umwelt.js';
import gesellschaft from './b1/25-gesellschaft.js';
import sideA2Zoo from './side/a2-01-zoo.js';
import sideA2Fruehstueck from './side/a2-02-fruehstueck.js';
import sideA2Postkarte from './side/a2-03-postkarte.js';
import sideA2Anzug from './side/a2-04-anzug.js';
import sideA2Sessel from './side/a2-05-sessel.js';
import sideA2Cricket from './side/a2-06-cricket.js';
import sideA2Tomaten from './side/a2-07-tomaten.js';
import sideA2Stadttour from './side/a2-08-stadttour.js';
import sideA2Ziege from './side/a2-09-ziege.js';
import sideA2Uni from './side/a2-10-uni.js';
import sideDieb from './side/b1-01-dieb.js';
import sideFlohmarkt from './side/b1-02-flohmarkt.js';
import sideKochduell from './side/b1-03-kochduell.js';
import sideKrimidinner from './side/b1-04-krimidinner.js';
import sidePatient from './side/b1-05-patient.js';
import sidePanne from './side/b1-06-panne.js';
import sideHochzeit from './side/b1-07-hochzeit.js';
import sideSchrank from './side/b1-08-schrank.js';
import sidePraktikant from './side/b1-09-praktikant.js';
import sideBruecke from './side/b1-10-bruecke.js';
import sideBrief from './side/b1-11-brief.js';
import sideErfindung from './side/b1-12-erfindung.js';
import sideInsel from './side/b1-13-insel.js';
import sideRoman from './side/b1-14-roman.js';
import sideWette from './side/b1-15-wette.js';
import sideKonferenz from './side/b1-16-konferenz.js';
import sideTante from './side/b1-17-tante.js';
import sideSocken from './side/b1-18-socken.js';
import sideLkw from './side/b1-19-lkw.js';
import sideStreik from './side/b1-20-streik.js';
import sideFilm from './side/b1-21-film.js';
import sideHaus from './side/b1-22-haus.js';
import a2Familie from './a2/01-familie.js';
import a2Essen from './a2/02-essen.js';
import a2Alltag from './a2/03-alltag.js';
import a2Einkaufen from './a2/04-einkaufen.js';
import a2Wohnen from './a2/05-wohnen.js';
import a2Freizeit from './a2/06-freizeit.js';
import a2Gesundheit from './a2/07-gesundheit.js';
import a2Reisen from './a2/08-reisen.js';
import a2Wetter from './a2/09-wetter.js';
import a2Arbeit from './a2/10-arbeit.js';
import b2Umgangssprache from './b2/01-umgangssprache.js';
import b2Redewendungen from './b2/02-redewendungen.js';
import b2Beziehungen from './b2/03-beziehungen.js';
import b2Verben from './b2/04-verben.js';
import b2Adjektive from './b2/05-adjektive.js';
import b2Konnektoren from './b2/06-konnektoren.js';
import b2Meeting from './b2/07-meeting.js';
import b2Technik from './b2/08-technik.js';
import b2Wohnen from './b2/09-wohnen.js';
import b2Mobilitaet from './b2/10-mobilitaet.js';
import b2Arbeitswelt from './b2/11-arbeitswelt.js';
import b2VerbenPraep from './b2/12-verben-praep.js';
import b2Abstrakt from './b2/13-abstrakt.js';
import b2Persoenlichkeit from './b2/14-persoenlichkeit.js';
import b2Kultur from './b2/15-kultur.js';
import b2Bildung from './b2/16-bildung.js';
import b2Medizin from './b2/17-medizin.js';
import b2Gesundheit from './b2/18-gesundheit.js';
import b2Nvv from './b2/19-nvv.js';
import b2Nachrichten from './b2/20-nachrichten.js';
import b2Medien from './b2/21-medien.js';
import b2Wirtschaft from './b2/22-wirtschaft.js';
import b2Recht from './b2/23-recht.js';
import b2Umwelt from './b2/24-umwelt.js';
import b2Gesellschaft from './b2/25-gesellschaft.js';

export { default as WORDS, ADJECTIVES, INFINITIVES } from './words/index.js';
export { default as SEPARABLE, PREFIXES } from './separable.js';
export { default as NAMES } from './names.js';
export const PHRASES = phrases; // for all units, after the unit's own

export default ofLevel({
  'b1-v-smalltalk': smalltalk,
  'b1-v-verben-alltag': verbenAlltag,
  'b1-v-telefon': telefon,
  'b1-v-einladung': einladung,
  'b1-v-arzt': arzt,
  'b1-v-unterwegs': unterwegs,
  'b1-v-geld': geld,
  'b1-v-buero': buero,
  'b1-v-familie': familie,
  'b1-v-freizeit': freizeit,
  'b1-v-wohnen': wohnen,
  'b1-v-reparatur': reparatur,
  'b1-v-behoerden': behoerden,
  'b1-v-gefuehle': gefuehle,
  'b1-v-gefuehle2': gefuehle2,
  'b1-v-charakter': charakter,
  'b1-v-meinung': meinung,
  'b1-v-konnektoren': konnektoren,
  'b1-v-verben-praep': verbenPraep,
  'b1-v-gesundheit': gesundheit,
  'b1-v-beruf': beruf,
  'b1-v-reisen': reisen,
  'b1-v-medien': medien,
  'b1-v-umwelt': umwelt,
  'b1-v-gesellschaft': gesellschaft,
  'a2-s-zoo': sideA2Zoo,
  'a2-s-fruehstueck': sideA2Fruehstueck,
  'a2-s-postkarte': sideA2Postkarte,
  'a2-s-anzug': sideA2Anzug,
  'a2-s-sessel': sideA2Sessel,
  'a2-s-cricket': sideA2Cricket,
  'a2-s-tomaten': sideA2Tomaten,
  'a2-s-stadttour': sideA2Stadttour,
  'a2-s-ziege': sideA2Ziege,
  'a2-s-uni': sideA2Uni,
  'b1-s-dieb': sideDieb,
  'b1-s-flohmarkt': sideFlohmarkt,
  'b1-s-kochduell': sideKochduell,
  'b1-s-krimidinner': sideKrimidinner,
  'b1-s-patient': sidePatient,
  'b1-s-panne': sidePanne,
  'b1-s-hochzeit': sideHochzeit,
  'b1-s-schrank': sideSchrank,
  'b1-s-praktikant': sidePraktikant,
  'b1-s-bruecke': sideBruecke,
  'b1-s-brief': sideBrief,
  'b1-s-erfindung': sideErfindung,
  'b1-s-insel': sideInsel,
  'b1-s-roman': sideRoman,
  'b1-s-wette': sideWette,
  'b1-s-konferenz': sideKonferenz,
  'b1-s-tante': sideTante,
  'b1-s-socken': sideSocken,
  'b1-s-lkw': sideLkw,
  'b1-s-streik': sideStreik,
  'b1-s-film': sideFilm,
  'b1-s-haus': sideHaus,
  'a2-v-familie': a2Familie,
  'a2-v-essen': a2Essen,
  'a2-v-alltag': a2Alltag,
  'a2-v-einkaufen': a2Einkaufen,
  'a2-v-wohnen': a2Wohnen,
  'a2-v-freizeit': a2Freizeit,
  'a2-v-gesundheit': a2Gesundheit,
  'a2-v-reisen': a2Reisen,
  'a2-v-wetter': a2Wetter,
  'a2-v-arbeit': a2Arbeit,
  'b2-v-umgangssprache': b2Umgangssprache,
  'b2-v-redewendungen': b2Redewendungen,
  'b2-v-beziehungen': b2Beziehungen,
  'b2-v-verben': b2Verben,
  'b2-v-adjektive': b2Adjektive,
  'b2-v-konnektoren': b2Konnektoren,
  'b2-v-meeting': b2Meeting,
  'b2-v-technik': b2Technik,
  'b2-v-wohnen': b2Wohnen,
  'b2-v-mobilitaet': b2Mobilitaet,
  'b2-v-arbeitswelt': b2Arbeitswelt,
  'b2-v-verben-praep': b2VerbenPraep,
  'b2-v-abstrakt': b2Abstrakt,
  'b2-v-persoenlichkeit': b2Persoenlichkeit,
  'b2-v-kultur': b2Kultur,
  'b2-v-bildung': b2Bildung,
  'b2-v-medizin': b2Medizin,
  'b2-v-gesundheit': b2Gesundheit,
  'b2-v-nvv': b2Nvv,
  'b2-v-nachrichten': b2Nachrichten,
  'b2-v-medien': b2Medien,
  'b2-v-wirtschaft': b2Wirtschaft,
  'b2-v-recht': b2Recht,
  'b2-v-umwelt': b2Umwelt,
  'b2-v-gesellschaft': b2Gesellschaft,
});
