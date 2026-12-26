// Brings the word lists into one: word form -> 'basic form = meaning'. basic.js wins over the others.
import basic from './basic.js';
import small from './small.js';
import verbs from './verbs.js';
import nouns from './nouns.js';
import adjectives from './adjectives.js';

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

// Basic forms of all verbs in the lists.
const isInfinitive = (form) => /^\p{Ll}*(en|eln|ern|tun|sein)$/u.test(form);
const verbOf = ([form, meaning]) => (meaning.startsWith('to ') ? form : meaning.includes(' = ') ? meaning.split(' = ')[0] : '');
export const INFINITIVES = new Set([...Object.keys(verbs), ...Object.entries(basic).map(verbOf)].filter(isInfinitive));
export const ADJECTIVES = adjectives;
export default words;
