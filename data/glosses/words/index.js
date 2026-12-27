// Brings the word lists into one: word form -> 'basic form = meaning'. basic.js wins over the others.
import basic from './basic.js';
import small from './small.js';
import verbs from './verbs.js';
import nouns from './nouns.js';
import adjectives from './adjectives.js';
import pages, { adjectives as pageAdjectives, participles } from './pages.js';
import texts from './texts.js';
import { A2_THEMES, B1_THEMES } from '../../stories/side/index.js';

const words = { ...basic };
const add = (form, meaning) => { if (!Object.hasOwn(words, form)) words[form] = meaning; };
for (const [form, meaning] of Object.entries(small)) add(form, meaning);

for (const [base, list] of Object.entries(nouns)) {
  const own = base.replace(/^(der|die|das) /, '');
  for (const part of list.split('; ')) {
    const [meaning, forms] = part.split(': ');
    for (const form of forms ? forms.split(' ') : [own]) add(form, `${base} = ${meaning}`);
  }
}
for (const [base, list] of Object.entries(verbs)) {
  for (const part of list.split('; ')) {
    const at = part.lastIndexOf(': '); const meaning = part.slice(0, at);
    for (const form of part.slice(at + 2).split(' ')) add(form, form === base || meaning.includes(' = ') ? meaning : `${base} = ${meaning}`);
  }
}

// The words a side story teaches bring their meaning along; only their other forms are in the lists above.
for (const [de, en] of [...A2_THEMES, ...B1_THEMES].flatMap((th) => th.words)) {
  const base = de.split(',')[0]; const form = base.replace(/^(der|die|das|sich) /, '');
  const meaning = en.split(/[,(]/)[0].trim();
  if (/^\p{Ll}+$/u.test(base) && !en.startsWith('to ')) adjectives[base] ??= meaning; // the program knows their endings
  else if (/^\p{L}+!?$/u.test(form)) add(form.replace('!', ''), form === base ? meaning : `${base} = ${meaning}`);
}

// The words of the other pages come last, so that they never change a meaning in a story.
for (const [form, meaning] of [...Object.entries(pages), ...Object.entries(texts)]) add(form, meaning);
for (const [base, meaning] of Object.entries(pageAdjectives)) adjectives[base] ??= meaning;
for (const [base, meaning] of Object.entries(participles)) { add(base, meaning); for (const end of ['e', 'en', 'er', 'es', 'em']) add(base + end, `${base} = ${meaning}`); }

// Basic forms of all verbs in the lists.
const isInfinitive = (form) => /^\p{Ll}*(en|eln|ern|tun|sein)$/u.test(form);
const verbOf = ([form, meaning]) => (meaning.startsWith('to ') ? form : meaning.includes(' = ') ? meaning.split(' = ')[0] : '');
export const INFINITIVES = new Set([...Object.keys(verbs), ...Object.entries(basic).map(verbOf)].filter(isInfinitive));
export const ADJECTIVES = adjectives;
export default words;
