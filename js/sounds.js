// The rules of the pronunciation game (screen: js/screens/sounds.js, words: data/sounds.js).
import SOUNDS, { VOICES } from '../data/sounds.js';
import { store } from './store.js';
import { shuffle } from './game/exercises.js';

export const QUESTIONS = 10;
export const PASS = 80; // percent
const SAY = 4; // words to say at the end of a round

export const groupOf = (id) => SOUNDS.find((g) => g.id === id);
export const bestIn = (id) => store.get().sounds[id]?.best;
export const hasPassed = (id) => bestIn(id) >= PASS;

// Every pair comes at least once, never twice in a row; which word is heard and who says it changes each time.
export function newRound(group) {
  const first = shuffle(group.pairs);
  const pairs = [...first, ...first.slice(0, Math.max(0, QUESTIONS - first.length))].slice(0, QUESTIONS);
  const voices = shuffle(VOICES);
  return pairs.map((pair, i) => ({ pair, right: Math.random() < 0.5 ? 0 : 1, voice: voices[i % voices.length] }));
}
// The words to say: the harder ones (those that were mixed up) first.
export function wordsToSay(group, missed) {
  const pairs = [...missed, ...shuffle(group.pairs.filter((p) => !missed.includes(p)))].slice(0, SAY);
  return pairs.map((pair) => ({ pair, right: Math.random() < 0.5 ? 0 : 1 }));
}
export const percent = (answers) => Math.round(answers.filter(Boolean).length / answers.length * 100);

// What the phone understood: 'right', 'other' (the partner of the pair) or null (something else).
const FIGURES = { 4: 'vier', 8: 'acht' };
const wordsIn = (text) => text.toLowerCase().split(/[^\p{L}\d]+/u).map((x) => FIGURES[x] || x);
export function understood(texts, { pair, right }) {
  const has = (word) => texts.some((x) => wordsIn(x).includes(word.toLowerCase()));
  return has(pair[right][0]) ? 'right' : has(pair[1 - right][0]) ? 'other' : null;
}
