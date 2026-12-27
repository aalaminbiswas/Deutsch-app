// The "+" in the bubble of a tapped word: keeps the word for the learner's own review.
// A word of the word lists gets its usual card (w:<id>), any other becomes an own word (u:<id>) with its sentence.
// No DOM here, so it can be tested in Node.
import { store } from '../store.js';
import { addCard, addCustom } from '../srs.js';
import { WORDS } from '../../data/words/index.js';
import { ADJECTIVES } from '../../data/glosses/index.js';

// Little words that nobody learns with a card, and numbers.
const LITTLE = new Set(`der die das den dem des ein eine einen einem einer eines ich du er sie es wir ihr man mich dich ihn uns euch sich mir dir ihm ihnen
  mein meine meinen meinem meiner dein deine deinen deinem deiner sein seine seinen seinem seiner ihre ihren ihrem ihrer unser unsere unseren unserem unserer euer eure euren eurem kein keine keinen keinem keiner
  und oder aber in im ins an am ans auf aus bei beim mit nach von vom vor zu zum zur für um ja nein nicht wer was wo wie so da ist sind war hat haben`.split(/\s+/));
const plain = (head) => head.split(',')[0].replace(/\s\(Pl\.\)$/, '').trim();

const byHead = new Map();
for (const w of WORDS) {
  const head = plain(w.de);
  for (const key of [head, head.replace(/^sich /, '')]) if (!byHead.has(key)) byHead.set(key, w);
}
const listed = (base) => byHead.get(base) || byHead.get(base.replace(/^sich /, '')) || byHead.get(base[0].toLowerCase() + base.slice(1));

// 'gelbe' is kept as 'gelb'. A capital letter at the start of a sentence goes; nouns come with their article.
function headOf(base) {
  if (/\s/.test(base)) return base;
  const small = base.toLowerCase();
  const stem = small.replace(/e[nrsm]?$/, '');
  return !Object.hasOwn(ADJECTIVES, small) && Object.hasOwn(ADJECTIVES, stem) ? stem : small;
}
// The head of the own word that '+' makes of it, or null if the word lists have it: the recordings need these too (scripts/kept-words.mjs).
export const ownHead = (base) => (listed(base) || listed(headOf(base)) ? null : headOf(base));
const cardOf = (base) => {
  const word = listed(base) || listed(headOf(base));
  if (word) return `w:${word.id}`;
  return store.get().srs.custom.find((c) => c.de === headOf(base))?.id;
};

export const canKeep = (base) => !LITTLE.has(base.toLowerCase()) && !/\d/.test(base);
export const isKept = (base) => { const id = cardOf(base); return !!id && !!store.get().srs.cards[id]; };

export function keepWord({ base, en, sentence = '' }) {
  if (isKept(base)) return;
  const id = cardOf(base);
  if (id) { addCard(id); store.save(); } else addCustom({ de: headOf(base), meaning: en, ex: sentence });
}
// Undoes keepWord() as long as the word has not been reviewed.
export function dropWord(base) {
  const { srs } = store.get(); const id = cardOf(base);
  if (!id || !srs.cards[id] || srs.cards[id].reps || srs.cards[id].lapses) return;
  delete srs.cards[id];
  srs.custom = srs.custom.filter((c) => c.id !== id);
  store.save();
}
