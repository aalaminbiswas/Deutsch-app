// Finds typical learner mistakes in a German text: places the app is fairly sure about. No DOM here, so it can be tested in Node.
// It knows patterns, not German: what it does not find can still be wrong, and a hint can be mistaken.
// A finding: { step, id, from, to, note, fix?, rule? }
//   step  verb | form | article | spell | tone    from, to  position in the text    note  key in data/writing-hints.js
//   fix   the right word or words, when there is only one    rule  id of a rule in data/rules.js
import VERBS from '../data/words/verbs.js';
import { WORDS as VOCAB } from '../data/words/index.js';
import { LEVELS } from '../data/levels.js';
import { WORDS as GLOSSES, INFINITIVES, ADJECTIVES, NAMES } from '../data/glosses/index.js';
import COMMON from '../data/noun-genders.js';
import { praesens, praeteritum, konjunktiv2, partizip } from './conjugate.js';

const set = (words) => new Set(words.split(' '));

// ---------- what the app knows about words ----------
const PERSONS = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
const forms = new Map(); // verb form → persons it fits
const present = new Map(); // 'gehen' → its six forms in the present
const participles = new Set();
const addForms = (list) => list.forEach((f, i) => { if (!f.includes(' ')) forms.set(f, (forms.get(f) || new Set()).add(PERSONS[i])); });
const splitOff = (v) => (v.sep ? { ...v, inf: v.inf.slice(v.sep.length), sep: undefined, prt: v.prt?.startsWith(v.sep) ? v.prt.slice(v.sep.length) : v.prt, p3: v.p3?.startsWith(v.sep) ? v.p3.slice(v.sep.length) : v.p3 } : v);
for (const verb of VERBS) {
  const v = splitOff(verb);
  const now = praesens(v).map((f) => f.split(' ')[0]);
  present.set(v.inf, now);
  addForms(now);
  addForms(praeteritum(v).map((f) => f.split(' ')[0]));
  if (v.k2 || v.k2Forms) addForms(konjunktiv2(v).map((f) => f.split(' ')[0]));
  participles.add(partizip(verb));
}
addForms(['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten']);
addForms(['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden']);
addForms(['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen']);
addForms(['sollte', 'solltest', 'sollte', 'sollten', 'solltet', 'sollten']);
addForms(['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen']);
addForms(['könnte', 'könntest', 'könnte', 'könnten', 'könntet', 'könnten']);
addForms(['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen']);
const infinitives = new Set([...INFINITIVES, ...VERBS.map((v) => v.inf)]);
const NOT_VERBS = set('sein einen meinen deinen seinen keinen neben gegen essen');
for (const f of infinitives) if (!forms.has(f) && !NOT_VERBS.has(f)) forms.set(f, new Set(['wir', 'sie']));

const genders = new Map(); // noun → { der, die, das }, only nouns with one gender
const plurals = new Set();
for (const w of VOCAB) {
  const m = /^(der|die|das) (\p{Lu}[\p{L}-]+)$/u.exec(w.de);
  if (!m || w.pl === 'Pl.') continue;
  genders.set(m[2], genders.has(m[2]) && genders.get(m[2]) !== m[1] ? null : m[1]);
  if (['', '-'].includes(w.pl) || w.pl?.endsWith(` ${m[2]}`)) plurals.add(m[2]); // 'die Zimmer' can be the plural
}
for (const [article, list] of Object.entries(COMMON)) for (const noun of list.split(' ')) if (!genders.has(noun)) genders.set(noun, article);
for (const [noun, article] of genders) if (article !== 'die' && /(er|el|en|chen)$/.test(noun)) plurals.add(noun); // die Lehrer, die Fenster
const N_NOUNS = { Herr: 'Herrn', Kollege: 'Kollegen', Kunde: 'Kunden', Nachbar: 'Nachbarn', Student: 'Studenten', Junge: 'Jungen', Name: 'Namen', Mensch: 'Menschen', Patient: 'Patienten' };

const known = new Set([...Object.keys(GLOSSES), ...NAMES, ...forms.keys(), ...participles, ...infinitives, ...Object.keys(ADJECTIVES)]);
for (const w of VOCAB) for (const x of [w.de, ...Object.values(w.ex || {}).map((e) => e[0])].join(' ').match(/[\p{L}-]+/gu) || []) known.add(x);

// ---------- the text in pieces ----------
const WORD = /[\p{L}\d]+(?:[-'’][\p{L}\d]+)*/gu;
const lower = (w) => w.toLowerCase();
const MONTH = /^(\p{Ll}+|Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)$/u;
// Words with position, sentence, part between commas and the sign before them.
export function pieces(text) {
  let sentence = 0; let part = 0; let end = 0;
  return [...text.matchAll(WORD)].map((m) => {
    const gap = text.slice(end, m.index);
    const inNumber = /\d$/.test(text.slice(0, end)) && ((/^[.:,]$/.test(gap) && /^\d/.test(m[0])) || (gap === '. ' && MONTH.test(m[0]))); // 12:20, 6,50, 31. August
    if (end && !inNumber) {
      if (/[.!?:…\n]/.test(gap)) { sentence++; part++; } else if (/[,;–()„“"]|\s-\s/.test(gap)) part++;
    }
    const w = { word: m[0], low: lower(m[0]), at: m.index, end: m.index + m[0].length, sentence, part, gap: inNumber ? '' : gap, first: !end };
    end = w.end;
    return w;
  });
}
const INNER_DOT = '(?:(?<=\\d)\\.(?=[\\d,]|\\s(?:\\p{Ll}|Stock|Klasse|Samstag|Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember))|(?<=(?:^|[^\\p{L}])(?:z|B|bzw|ca|Nr|Str|Dr|usw))\\.(?=\\s?\\S))';
export const sentencesOf = (text) => [...text.matchAll(new RegExp(`(?:[^.!?\\n]|${INNER_DOT})+[.!?]*`, 'gu'))]
  .map((m) => ({ text: m[0].trim(), from: m.index + m[0].length - m[0].trimStart().length })).filter((s) => /\p{L}/u.test(s.text)).map((s) => ({ ...s, to: s.from + s.text.length }));

const SUBJECTS = set('ich du er wir man');
const personOf = (w) => ({ man: 'er', es: 'er' }[w] || w);
const JOINERS = set('weil dass wenn obwohl damit ob bevor nachdem falls sodass seitdem sobald solange');
const AND = set('und oder aber denn sondern');
const ADVERBS = set('heute morgen gestern dann danach deshalb deswegen trotzdem außerdem leider jetzt vielleicht natürlich zuerst schließlich hier dort manchmal normalerweise später bald endlich übermorgen vorgestern oft abends morgens nachmittags zurzeit momentan hoffentlich früher anschließend plötzlich daher darum');
const isForm = (w) => w && (w.word === w.low || w.first || /[.!?\n]/.test(w.gap)) && forms.has(w.low);
const isOnlyInfinitive = (w) => infinitives.has(w.low);
const fits = (w, person) => forms.get(w.low).has(person);

const ARTICLE = /^(d(er|ie|as|en|em)|(k?ein|mein|dein|sein|unser|ihr)(e|en|em|er)?)$/;
function verbPlace(words) {
  const found = [];
  const add = (a, b, note, rule) => found.push({ step: 'verb', id: note, from: a.at, to: b.end, note, rule });
  const parts = Object.values(words.reduce((all, w) => { (all[w.part] = all[w.part] || []).push(w); return all; }, {}));
  parts.forEach((all, n) => {
    const p = AND.has(all[0].low) && all.length > 1 ? all.slice(1) : all;
    const at = p.findIndex((w) => JOINERS.has(w.low));
    if (at === 0) {
      // 'weil ich habe keine Zeit': the verb stands right after the subject although more follows.
      const cut = p.findIndex((w, i) => i > 2 && AND.has(w.low));
      const clause = cut < 0 ? p : p.slice(0, cut);
      // The subject: a pronoun, a name, or 'mein Bruder'.
      const long = clause[1] && ARTICLE.test(clause[1].low) && clause[2]?.word !== clause[2]?.low;
      const subject = clause[long ? 2 : 1]; const verb = clause[long ? 3 : 2]; const last = clause.at(-1);
      const pronoun = subject && (SUBJECTS.has(subject.low) || ['sie', 'es', 'ihr'].includes(subject.low) || long || NAMES.includes(subject.word));
      const more = clause.at(-1) !== verb && !!verb;
      if (pronoun && more && isForm(verb) && !participles.has(verb.low) && !clause.slice(clause.indexOf(verb) + 1).some(isForm)) add(verb, verb, 'verb_last', p[0].low === 'ob' ? 'indirekt' : 'neben');
      else if (pronoun && more && isForm(verb) && !isOnlyInfinitive(verb) && !participles.has(verb.low) && !(isForm(last) && !isOnlyInfinitive(last)) && isOnlyInfinitive(last) && !infinitives.has(clause.at(-2).low) && fits(verb, SUBJECTS.has(subject.low) ? personOf(subject.low) : 'er')) add(verb, verb, 'verb_last', 'neben');
      // 'Wenn ich Zeit habe, ich komme': the main clause starts with its verb.
      const next = parts[n + 1];
      const opens = all[0].sentence !== parts[n - 1]?.[0].sentence;
      if (opens && next && next[0].sentence === all[0].sentence && SUBJECTS.has(next[0].low) && isForm(next[1]) && fits(next[1], personOf(next[0].low))) add(next[0], next[1], 'after_clause', 'nebenvor');
      return;
    }
    // 'Wir haben gekauft ein Auto', 'Ich muss kaufen ein Auto'
    p.forEach((w, i) => {
      const [second, third] = [p[i + 1], p[i + 2]];
      if (!isForm(w) || !third || second.word !== second.low || !(ARTICLE.test(third.low) || /^(nach|zu|mit)$/.test(third.low))) return;
      if (/^(hab(e|en|t)|hast|hat|bin|bist|ist|sind|seid)$/.test(w.low) && participles.has(second.low)) add(second, second, 'second_part', 'perfekt');
      if (/^(kann|können|muss|müssen|will|wollen|möchte|soll|darf|musst|kannst|willst)$/.test(w.low) && isOnlyInfinitive(second)) add(second, second, 'second_part', 'modal');
    });
    // 'Heute ich gehe', 'Am Montag ich habe'
    const subject = ADVERBS.has(p[0].low) ? 1 : /^(am|im|um|nach|seit|vor|in|mit|bei)$/.test(p[0].low) ? p.findIndex((w) => SUBJECTS.has(w.low)) : -1;
    if (subject > 0 && subject < 6 && p[subject] && p[subject + 1] && SUBJECTS.has(p[subject].low) && isForm(p[subject + 1]) && !p.slice(0, subject).some(isForm) && fits(p[subject + 1], personOf(p[subject].low))) add(p[subject], p[subject + 1], 'verb_second', 'inv');
    // 'Ich weiß nicht, wo ist der Bahnhof'
    const before = parts[n - 1];
    if (before && before[0].sentence === all[0].sentence && /^(wo|wann|wie|warum|was|wer|wohin|woher)$/.test(p[0].low) && p.length > 2 && isForm(p[1]) && !isForm(p.at(-1)) && !participles.has(p.at(-1).low)
      && /^(weiß|weißt|wissen|ahnung|sagen|erklären|fragen|frage|verstehe)$/.test([...before].reverse().find((w) => w.low !== 'nicht').low)) add(p[1], p[1], 'indirect', 'indirekt');
  });
  return found;
}

function verbForm(words) {
  const found = [];
  words.forEach((w, i) => {
    if (!SUBJECTS.has(w.low) || (w.word !== w.low && w.low !== 'ich' && words[i - 1]?.sentence === w.sentence)) return;
    const near = (x) => x && x.part === w.part && x.sentence === w.sentence;
    const [prev, next, after] = [words[i - 1], words[i + 1], words[i + 2]];
    if (near(next) && AND.has(next.low) || (near(prev) && AND.has(prev.low) && near(words[i - 2]) && !isForm(words[i - 2]))) return; // 'ich und Tom'
    const person = personOf(w.low);
    const part = words.filter((x) => near(x));
    const inClause = part.some((x) => JOINERS.has(x.low) || /^(als|wie|was|wo|wer|wann|warum|die|der|das|den|dem|denen|dessen|deren|während|bis|seit|da|je|wohin|woher)$/.test(x.low));
    if (near(prev) && isForm(prev) && fits(prev, person)) return; // 'Darf ich fragen'
    let verb = near(prev) && isForm(prev) && !participles.has(prev.low) ? prev : null;
    if (!verb && near(next) && isForm(next) && !(participles.has(next.low) && near(after))) verb = next;
    if (!verb || fits(verb, person)) return;
    // 'weil ich gehen muss', 'dass du gekommen bist': the finite verb comes later.
    if (inClause && (isOnlyInfinitive(verb) || participles.has(verb.low))) return;
    if (verb === prev && isOnlyInfinitive(prev) && part[0] !== prev) return;
    const infinitive = [...present].find(([inf, list]) => inf === verb.low || list.includes(verb.low));
    found.push({ step: 'form', id: 'verb_form', from: Math.min(w.at, verb.at), to: Math.max(w.end, verb.end), note: 'verb_form', fix: infinitive ? infinitive[1][PERSONS.indexOf(person)] : undefined, wrong: verb.word });
  });
  return found;
}

const ENDINGS = { // article ending → genders it can stand before (singular)
  ein: { '': 'der das', e: 'die', en: 'der', em: 'der das', er: 'die', es: 'der das' },
  d: { der: 'der die', die: 'die', das: 'das', den: 'der', dem: 'der das', des: 'der das' },
};
const POSSESSIVE = /^(k?ein|mein|dein|sein|unser|ihr)(|e|en|em|er|es)$/;
const DATIVE = set('mit bei von zu aus nach seit');
const AKK = set('für ohne durch gegen');
function articles(words) {
  const found = [];
  words.forEach((w, i) => {
    const before = words[i - 1]?.part === w.part ? words[i - 1] : null;
    const at = (k) => (words[i + k]?.part === w.part ? words[i + k] : null);
    if (before && ARTICLE.test(before.low)) return; // 'in der einen Hand'
    const own = POSSESSIVE.exec(w.low);
    const isArticle = ENDINGS.d[w.low] || own;
    if (!isArticle) return;
    const add = (b, note, rule, fix) => found.push({ step: 'article', id: note, from: (['gender', 'n_noun', 'object'].includes(note) ? w : before).at, to: b.end, note, rule, fix });
    // A preposition settles the case, whatever noun follows.
    const next = at(1);
    if (!next || /^(paar|bisschen|wenig|oder|und|uhr)$/.test(next.low)) return;
    if (before && before.word === before.low && !(before.low === 'nach' && /^(meinung|ansicht)$/.test(words[i - 2]?.low))) {
      const e = own ? own[2] : w.low;
      if (DATIVE.has(before.low) && (own ? ['', 'e', 'en'].includes(e) && !(e === 'en' && !/^k?ein$/.test(own[1])) && !(before.low === 'von' && next.word === next.low) : ['die', 'das'].includes(e)) && !(own?.[1] === 'ihr' && !e) && !(e === 'en' && own[1] === 'kein')) return void add(w, 'dative', 'dativ');
      if (AKK.has(before.low) && (own ? ['em'].includes(e) : ['dem', 'der'].includes(e))) return void add(w, 'accusative', 'akk');
    }
    // One adjective may stand between article and noun.
    const noun = next.word !== next.low ? next : ADJ.test(next.low) && !/^(d(er|ie|as|en|em|es)|(dies|jed|jen|welch|k?ein|mein|dein|sein|unser|ihr)(e|en|er|es|em)?)$/.test(next.low) && at(2)?.word !== at(2)?.low ? at(2) : null;
    if (!noun) return;
    const gender = genders.get(noun.word);
    const joined = words[i - 1]?.sentence === w.sentence && words[i - 1].part !== w.part; // ', der Geld hat'
    if (!own && (joined || (before && (JOINERS.has(before.low) || isForm(before) || SUBJECTS.has(before.low)) && w.low === 'das'))) return;
    if (N_NOUNS[noun.word] && /^(den|dem|.*ein(en|em)|(unser|ihr)(en|em))$/.test(w.low)) return void add(noun, 'n_noun', 'ndekl', N_NOUNS[noun.word]);
    // 'Ich habe ein Balkon': the thing somebody has is in the accusative.
    const part = words.filter((x) => x.part === w.part);
    if (gender === 'der' && before && TAKES_AKK.test(before.low) && (own ? !own[2] : w.low === 'der') && /^(ich|du|er|wir|man)$/.test(part[part.indexOf(before) - 1]?.low)) return void add(noun, 'object', 'akk', `${w.low === 'der' ? 'den' : `${w.low}en`}${noun !== next ? ' … ' : ' '}${noun.word}`);
    if (!gender || (plurals.has(noun.word) && !/^k?ein$/.test(w.low) && /(e|en|er|die|der|den)$/.test(w.low))) return;
    const fit = own ? ENDINGS.ein[own[2]] : ENDINGS.d[w.low];
    if (!fit.split(' ').includes(gender)) return void add(noun, 'gender', null, `${gender} ${noun.word}`);
    if (own && !own[2] && noun !== next && ((/es$/.test(next.low) && gender === 'der') || (/er$/.test(next.low) && gender === 'das' && !/(teu|sau|ung)er$/.test(next.low)))) add(noun, 'gender', 'adj', `${gender} ${noun.word}`);
  });
  return found;
}
const TAKES_AKK = /^(hab(e|en|t|)|hast|hat|hatten?|brauch(e|st|t|en)|such(e|st|t|en)|kauf(e|st|t|en)|nehm(e|en|t)|nimmt|nimmst|möchten?|bestell(e|t|en)|seh(e|en)|sieht|mach(e|st|t|en)|ess(e|en)|trink(e|st|t|en)|bekomm(e|st|t|en)|find(e|et|en)|kenn(e|st|t|en)|mag|mögen|besuch(e|st|t|en)|schreib(e|st|t|en))$/;
const ADJ = /^\p{Ll}{2,}(e|en|er|es|em)$/u;

// Words that differ by one letter, or by two letters that changed places.
function oneOff(a, b) {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (a[i] && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}
for (const inf of infinitives) if (/(en|ern|eln)$/.test(inf) && !NOT_VERBS.has(inf)) {
  praesens({ inf }).concat(partizip({ inf })).forEach((f) => known.add(f));
}
for (const { data } of LEVELS) for (const { text, lines = [] } of [...data.reading, ...data.listening]) for (const x of [text, ...lines.map((l) => l.t)].join(' ').match(/[\p{L}-]+/gu)) known.add(x);
genders.forEach((_, noun) => known.add(noun));
const longWords = [...known].filter((w) => w.length > 4);
const guesses = new Map();
function similar(word) {
  if (!guesses.has(word)) {
    const hits = longWords.filter((k) => lower(k).slice(0, 2).includes(lower(word)[0]) && (oneOff(k, word) || oneOff(k, lower(word))));
    // 'schönem' is not a mistake for 'schönen': only the ending differs.
    const start = (k) => lower(k).slice(0, Math.min(k.length, word.length) - 1);
    guesses.set(word, hits.length && !hits.some((k) => lower(word).startsWith(start(k))) ? hits[0] : null);
  }
  return guesses.get(word);
}
const capital = (w) => w[0].toUpperCase() + w.slice(1);
function spelling(words, text) {
  const found = [];
  words.forEach((w, i) => {
    if (/\d/.test(w.word)) return;
    const add = (note, fix, rule) => found.push({ step: 'spell', id: note, from: w.at, to: w.end, note, fix, rule });
    const start = (w.first && !text.slice(0, w.at).trim()) || /^(?:[.!?]+\s+|\s*\n\s*)$/.test(w.gap);
    if (start && w.word.length > 1 && !/^[@)]/.test(text.slice(w.end)) && w.word === w.low && !/\d\.\s*$/.test(text.slice(0, w.at)) && !/(z|B|bzw|ca|Nr|Str|usw|d|h)\.\s*$/.test(text.slice(0, w.at))) return void add('sentence_start', capital(w.word));
    if (/,\s*\n/.test(w.gap) && words[i - 1] && i < 8 && w.word === 'Ich') return void add('after_greeting', 'ich');
    if (w.word === 'Ich' && !w.first && !/[.!?\n:„"“–]/.test(w.gap)) return void add('small_ich', 'ich');
    if (w.word === w.low && w.word.length > 2 && !known.has(w.word) && genders.has(capital(w.word))) return void add('noun_capital', capital(w.word));
    if (w.word.length > 4 && !/['’]/.test(w.word) && !known.has(w.word) && !known.has(w.low) && !known.has(capital(w.low)) && !w.word.includes('-')) { const like = similar(w.word); if (like && !/^(frau|herrn?|familie)$/.test(words[i - 1]?.low)) add('typo', like); }
  });
  return found;
}

// du and Sie do not go together. `formal`: true for Sie, false for du, undefined when the text decides.
function tone(words, formal) {
  const du = words.filter((w) => /^(du|dich|dir|dein(e|en|em|er|es)?|euch|euer|eure[nmrs]?)$/.test(w.low));
  const polite = words.filter((w) => !w.first && !/[.!?:…„\n]/.test(w.gap) && /^(Sie|Ihnen|Ihr(e|en|em|er|es)?)$/.test(w.word));
  if (formal === undefined) formal = polite.length && du.length ? polite.length >= du.length : null;
  if (formal === null) return [];
  return (formal ? du : polite).map((w) => ({ step: 'tone', id: formal ? 'use_sie' : 'use_du', from: w.at, to: w.end, note: formal ? 'use_sie' : 'use_du' }));
}

const POLITE = ['formal', 'request', 'complaint'];
const FRIENDLY = ['email', 'note'];
const LETTER = [...POLITE, ...FRIENDLY, 'telc'];
export const isLetter = (kind) => LETTER.includes(kind);
export function findMistakes(text, { kind } = {}) {
  const words = pieces(text);
  const formal = POLITE.includes(kind) ? true : FRIENDLY.includes(kind) ? false : undefined;
  return [...verbPlace(words), ...verbForm(words), ...articles(words), ...spelling(words, text), ...(isLetter(kind) ? tone(words, formal) : [])].sort((a, b) => a.from - b.from);
}

// The first words of the sentences, when the same word starts too many of them.
export function sameStart(text) {
  const starts = sentencesOf(text).map((s) => ({ ...s, word: lower((s.text.match(/\p{L}+/u) || [''])[0]) }));
  const count = {}; starts.forEach((s) => { count[s.word] = (count[s.word] || 0) + 1; });
  const [word, n] = Object.entries(count).sort((a, b) => b[1] - a[1])[0] || [];
  return n > 2 && n / starts.length >= 0.5 ? starts.filter((s) => s.word === word) : [];
}
