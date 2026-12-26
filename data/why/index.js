// Why a sentence is built the way it is: its parts and the rules behind them, shown with the "Why?" button.
// One file per unit. An entry is [sentence cut into parts, rules, ...other right orders of the same words].
// Parts are separated by |, clauses by ||. Joined with spaces they are exactly the sentence in the lesson.
// Each part starts with its role; a 1 in front means that it fills position 1:
//   s subject          v verb                 e second part of the verb, at the end (infinitive, participle, prefix)
//   f verb at the end of a subordinate clause c word that opens a subordinate clause
//   d whom? (dative)   o whom / what? (acc.)  r reflexive pronoun     p with a preposition    x how / what it is
//   t when?            w why?                 h how?                  l where?                n negation
//   a comment, small word                     q question word         k outside the sentence (ja, aber, Entschuldigung …)
// Rules are ids from data/rules.js, the most important one first. No recordings are needed for this text.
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
