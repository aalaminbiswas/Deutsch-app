// English meanings shown when a word in a story or everyday scene is tapped. Keyed by vocabulary theme id;
// a unit that is not listed here has no word meanings, a tap on a line then shows its translation as before.
//   words/       one meaning per word form, shared by all units. Nouns are written with a capital letter,
//                everything else small. basic.js and small.js: 'form': 'meaning' or 'form': 'basic form = meaning'
//                (at most 5 words); verbs.js, nouns.js and adjectives.js: by basic form, see the top of each file
//   separable.js verbs in several parts ('ruft … an', 'freut sich'); the program finds the parts itself
//   phrases.js   idioms that mean the same in every unit
//   a2/, b1/     meanings that depend on the sentence, for one unit: idioms, separable verbs, words with
//                several meanings. They come before everything else, and the first one that fits is used:
//     'na klar': 'of course'                   words that belong together
//     'rufe … an': 'anrufen = call'            … stands for any words up to the next punctuation mark
//     '[zu] teuer': 'too'                      only the words in [ ] get the meaning, the others are context
//     '[das] *N': 'the'                        *N is any word with a capital letter
//     A small letter also fits a capital one, a capital letter only itself ('Sie' is not 'sie').
//   names.js      names and sounds that need no meaning
// What sie, ihr, der, zu, nach … mean in a sentence is worked out in js/game/gloss-lookup.js.
// To add a unit: a file in its level's folder (it may start empty), a line here, then run the test. "every word of the glossed units has a meaning" lists what is missing.
import phrases from './phrases.js';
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

export { default as WORDS, ADJECTIVES, INFINITIVES } from './words/index.js';
export { default as SEPARABLE, PREFIXES } from './separable.js';
export { default as NAMES } from './names.js';
export const PHRASES = phrases; // for all units, after the unit's own

export default {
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
};
