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

export default {
  'b1-v-smalltalk': smalltalk,
  'b1-v-verben-alltag': verbenAlltag,
  'b1-v-telefon': telefon,
  'b1-v-einladung': einladung,
};
