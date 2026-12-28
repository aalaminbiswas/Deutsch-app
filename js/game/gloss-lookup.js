// Finds the English meaning of every word in a sentence. No DOM here, so it can be tested in Node.
// The format of the data is explained in data/glosses/index.js.
import UNITS, { TALKS, GENERAL, WORDS, INFINITIVES, ADJECTIVES, PHRASES, SEPARABLE, PREFIXES, NAMES } from '../../data/glosses/index.js';

const LISTS = { ...UNITS, talks: TALKS, general: GENERAL }; // whose sentences the meanings belong to
const WORD = /['’]?[\p{L}\d]+(?:['’-][\p{L}\d]+)*/gu;
const names = new Set(NAMES);
const plain = (w) => w.replace('’', "'");
const small = (w) => w === w.toLowerCase();

const DATE_GOES_ON = /^(\p{Ll}+|Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)$/u;

// The words of a text with their position, sentence number and part between commas.
export function split(text) {
  let sentence = 0; let part = 0; let end = 0;
  return [...text.matchAll(WORD)].map((m) => {
    const between = text.slice(end, m.index);
    if (/^[.:,]$/.test(between) && /\d$/.test(text.slice(0, end)) && /^\d/.test(m[0])) { /* 12:20 and 6,50 are one number */ } else if (between === '. ' && /\d$/.test(text.slice(0, end)) && DATE_GOES_ON.test(m[0])) { /* 31. August */ } else if (/[.!?:…]/.test(between)) { sentence++; part++; } else if (/[,;–]/.test(between)) part++;
    const first = !end || /[.!?:…„]/.test(between);
    end = m.index + m[0].length;
    return { text: m[0], word: plain(m[0]), at: m.index, end, sentence, part, first };
  });
}

// 'nach dem [Weg]' → what to look for, and which of the words get the meaning.
function compile([pattern, meaning]) {
  const parts = []; let inside = false; let gap = false;
  for (const raw of pattern.split(' ')) {
    if (raw === '…') { gap = true; continue; }
    if (raw.startsWith('[')) inside = true;
    parts.push({ word: raw.replace(/[[\]]/g, ''), marked: inside, gap });
    gap = false;
    if (raw.endsWith(']')) inside = false;
  }
  if (!parts.some((p) => p.marked)) parts.forEach((p) => { p.marked = true; });
  return { parts, meaning };
}
const compiled = new Map();
const phrasesOf = (unitId) => {
  if (!compiled.has(unitId)) compiled.set(unitId, [...Object.entries(LISTS[unitId]), ...Object.entries(PHRASES)].map(compile));
  return compiled.get(unitId);
};
const fits = (want, { word }) => (want === '*N' ? !small(word) : want === word || (small(want) && want === word.toLowerCase()));

// Where a phrase starting at word i is found, as positions of its words, or null.
function find(parts, words, i) {
  if (!fits(parts[0].word, words[i])) return null;
  const at = [i];
  for (const p of parts.slice(1)) {
    const from = at[at.length - 1];
    let j = from + 1;
    if (p.gap) while (words[j] && words[j].part === words[from].part && !fits(p.word, words[j])) j++;
    const next = words[j];
    if (!next || next.sentence !== words[from].sentence || (p.gap && next.part !== words[from].part) || !fits(p.word, next)) return null;
    at.push(j);
  }
  return at;
}

const entry = (meaning, shown) => {
  const [base, en] = meaning.includes(' = ') ? meaning.split(' = ') : [shown, meaning];
  return { base, en };
};

// ---------- verbs in several parts: 'ruft … an', 'freut sich', 'melde mich … an' ----------
const REFLEXIVE = new Set(['mich', 'dich', 'sich', 'uns', 'euch']);
const AFTER_PREFIX = new Set(['und', 'oder', 'aber', 'als', 'wie']);
const verbs = Object.entries(SEPARABLE).map(([base, [en, apart, whole = '']]) => {
  const bare = base.replace('sich ', '');
  return { base, en, reflexive: bare !== base, prefix: PREFIXES.find((p) => bare.startsWith(p)), apart: apart.split(' ').filter(Boolean), whole: whole.split(' ').filter(Boolean) };
}).sort((a, b) => b.reflexive - a.reflexive || !!b.prefix - !!a.prefix);
const verbsOf = new Map(); // verb form → the verbs it can belong to
for (const v of verbs) for (const f of new Set([...v.apart, ...v.whole])) verbsOf.set(f, [...(verbsOf.get(f) || []), v]);

function verbParts(words, i) {
  const form = words[i].word.toLowerCase();
  if (!small(words[i].word) && !words[i].first) return null;
  const clause = words.map((_, k) => k).filter((k) => words[k].part === words[i].part && !words[k].en);
  const isLast = (k) => words[k + 1]?.part !== words[k].part || AFTER_PREFIX.has(words[k + 1].word);
  for (const v of verbsOf.get(form) || []) {
    const near = clause.filter((k) => REFLEXIVE.has(words[k].word.toLowerCase())).sort((a, b) => (words[b].word === 'sich') - (words[a].word === 'sich') || Math.abs(a - i) - Math.abs(b - i));
    if (v.reflexive && !near.length) continue;
    const self = v.reflexive ? [near[0]] : [];
    if (v.whole.includes(form)) return { v, at: [i, ...self] };
    const nextVerb = clause.find((k) => k > i && (verbsOf.get(words[k].word) || []).some((x) => x.prefix === v.prefix && x.apart.includes(words[k].word))) ?? Infinity;
    const prefix = clause.find((k) => k > i && k < nextVerb && words[k].word === v.prefix && isLast(k));
    if (v.apart.includes(form) && prefix) return { v, at: [i, ...self, prefix] };
  }
  return null;
}

// ---------- small words whose meaning follows from their neighbours ----------
const own = (list, w) => (Object.hasOwn(list, w) ? list[w] : null);
const isVerb = (w) => INFINITIVES.has(w) || w === 'tut' || INFINITIVES.has((own(WORDS, w) || '').split(' = ')[0]);
const isPlural = (w) => w === 'sind' || (/n$/.test(w) && !/^(bin|kann|gewann|begann)$/.test(w) && isVerb(w));
const adjective = (w) => {
  for (const stem of [w, w.replace(/e[nrsm]?$/, '')]) if (own(ADJECTIVES, stem)) return ADJECTIVES[stem];
  return null;
};
const alone = (words, i) => words[i - 1]?.part !== words[i].part && words[i + 1]?.part !== words[i].part;
const inPart = (words, i, form) => words.some((w) => w.part === words[i].part && form.test(w.word));
const TOO = new Set(['spät', 'viel', 'viele', 'groß', 'klein', 'kurz', 'lange', 'laut', 'früh', 'teuer', 'schwer', 'scharf']);
const PLACES = new Set(['Köln', 'Deutschland', 'Bangladesch', 'Kanada', 'Italien', 'Neapel']);
const ARTICLES = new Set(['der', 'die', 'das', 'den', 'dem']);

const PEOPLE_ONLY = /^(sagt|fragt|ruft|lacht|lächelt|nickt|schreibt|flüstert|antwortet|erklärt|erzählt|denkt|weiß|will|meint|seufzt|glaubt|heißt|winkt)$/i;

const AS_IF = /^(hätte?n?|wäre?n?|säße|könnten?|wollten?|würden?|müssten?|gäbe|sei)$/; // 'als hätte er'

// 'wird gebucht' is a passive, 'wird lieben' the future; otherwise werden means to become.
const MODAL = /^(darf|dürfen|dürfte|kann|können|könnte|muss|müssen|musste|soll|sollen|sollten?|will|wollen|möchte)$/i;
const isParticiple = (w) => !INFINITIVES.has(w) && (/^\p{Ll}{0,6}ge\p{Ll}+(t|en)$/u.test(w) || /^(be|ver|ent|er|zer|emp|unter|über|wieder)\p{Ll}+(t|en)$/u.test(w) || /iert$/.test(w)) && !adjective(w);
function becoming(words, i) {
  const clause = words.filter((w) => w.part === words[i].part && w !== words[i]);
  const last = clause.at(-1)?.word || '';
  const form = words[i].word.toLowerCase();
  if (form === 'werden' && words[i - 1]?.part === words[i].part && isParticiple(words[i - 1].word)) return clause.some((w) => MODAL.test(w.word)) ? 'werden = be' : 'werden = are (being)';
  if (isParticiple(last)) {
    if (form === 'werden' && clause.some((w) => MODAL.test(w.word))) return 'werden = be';
    return { wird: 'werden = is (being)', werden: 'werden = are (being)', werde: 'werden = am (being)', werd: 'werden = am (being)' }[form] || 'werden = are (being)';
  }
  return INFINITIVES.has(last) && last !== 'werden' ? 'werden = will' : null;
}

const RULES = {
  werden: becoming, wird: becoming, wirst: becoming, werde: becoming, werd: becoming, werdet: becoming,
  sie: (words, i) => {
    const clause = words.filter((w) => w.part === words[i].part);
    const before = clause.slice(0, clause.indexOf(words[i])).filter((w) => !/^(und|aber|denn|oder)$/i.test(w.word));
    const [prev, next] = [before.at(-1), clause[clause.indexOf(words[i]) + 1]].map((w) => w?.word.toLowerCase());
    if (before.some((w) => /^(ich|du|er|wir|man|sie)$/i.test(w.word))) return 'her, it';
    if (prev && isPlural(prev)) return 'they';
    if (before.some((w) => names.has(w.word))) return 'her, it';
    const she = clause.some((w) => PEOPLE_ONLY.test(w.word)) ? 'she' : 'she, it';
    if (prev && isVerb(prev)) return she;
    // At the start the verb follows, in 'weil sie … haben' it comes last.
    return isPlural(before.length ? clause.at(-1).word : next || '') ? 'they' : she;
  },
  ihr: (words, i) => ([words[i - 1], words[i + 1]].some((w) => w && /^(seid|habt|kommt|wollt|könnt|geht|macht|müsst|sollt|dürft|werdet|wart|hattet|wärt|hättet|wisst|könntet|solltet|wolltet|möchtet)$/i.test(w.word)) || (/^(\p{Ll}+[^s])t$/u.test(words[i + 1]?.word || '') && isVerb(words[i + 1].word) && words[i + 1].part === words[i].part && (words[i].first || words[i - 1]?.part !== words[i].part)) ? 'you (all)' : null),
  zu: (words, i) => (TOO.has(words[i + 1]?.word) ? 'too' : null),
  nach: (words, i) => {
    const next = words[i + 1]?.word || '';
    if (inPart(words, i, /^riecht$/)) return 'of';
    if (inPart(words, i, /^klingt$/i)) return 'like';
    if (inPart(words, i, /^(greift|griff|sucht|gesucht)$/)) return 'for';
    if (inPart(words, i, /^(fragt|fragen|gefragt|fragte|Frage)$/) && !words[i].first) return 'about';
    if (names.has(next) || PLACES.has(next)) return 'to';
    return /^(de[mnr]|eine[mnr]|zwei|drei|vier|fünf|fünfhundert|zehn|zwanzig|dreißig)$/.test(next) ? 'after' : null;
  },
  auf: (words, i) => (words[i + 1]?.part === words[i].part && inPart(words, i, /^(schau|schaut|schauen|zeigt)$/i) ? 'at' : null),
  wie: (words, i) => (!words[i].first && /^(ein|eine|einen|einem|zu|früher|immer)$/.test(words[i + 1]?.word) ? 'like' : null),
  gegen: (words, i) => (/^(\d+|mittag|abend|mitternacht|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|halb)$/i.test(words[i + 1]?.word || '') ? 'around' : 'against'),
  gehört: (words, i) => (inPart(words, i, /^(hat|habe|haben|hab|hast|haste|habt|hatte|hatten|hätte|schon|wurde|nie)$/i) ? null : 'gehören = belongs'),
  denn: (words, i) => (words[i - 1]?.part === words[i].part ? '(friendly tone in questions)' : null),
  unter: (words, i) => (/^(de[mnr]|die|das|jede[mnr]|(ein|[mds]ein|ihr)e?[mnr]?)$/i.test(words[i + 1]?.word) ? 'under' : /^(\d+|null)$/.test(words[i + 1]?.word || '') ? null : 'under'),
  dran: (words, i) => (inPart(words, i, /^(bin|bist|ist|sind|war|waren)$/) && !inPart(words, i, /^(nichts|gedacht)$/) ? "next (someone's turn)" : null),
  damit: (words, i) => (words[i - 1]?.part === words[i].part ? 'with it' : null),
  doch: (words, i) => (alone(words, i) ? 'yes (after a "no")' : words[i].first ? 'but' : null),
  so: (words, i) => (alone(words, i) ? 'right, well' : null),
  gern: (words, i) => (alone(words, i) ? 'with pleasure' : null),
  ja: (words, i) => (small(words[i].word) && words[i - 1]?.part === words[i].part && words[i + 1]?.part === words[i].part && !/^(na|oh|ach|aber|und|oder|also)$/i.test(words[i - 1].word) ? '(after all)' : null),
  oder: (words, i) => (i && alone(words, i) ? 'right?' : null),
  morgen: (words, i) => (words[i].first && words[i + 1]?.sentence !== words[i].sentence ? 'good morning' : null),
  sein: (words, i) => (words[i + 1]?.part !== words[i].part ? 'to be' : null),
  als: (words, i) => {
    if (AS_IF.test(words[i + 1]?.word)) return 'as if';
    if (i && words[i - 1].part !== words[i].part && words[i - 1].sentence === words[i].sentence && words.some((w) => w.part === words[i - 1].part && /^(mehr|weniger|schneller)$/.test(w.word))) return 'than';
    if (!i || words[i - 1].part !== words[i].part) return !words[i + 1] ? null : small(words[i + 1].word) || names.has(words[i + 1].word) ? 'when' : null;
    return words.slice(0, i).some((w) => /^(mehr|lieber|besser|\p{Ll}+er)$/u.test(w.word) && w.part === words[i].part && !['immer', 'hier', 'der', 'er', 'wieder'].includes(w.word)) ? 'than' : null;
  },
};
// 'die drei', 'die zweite', 'die 231': 'the', also without a noun
const PARTICIPLE = /^(ge|ver|be|er|ent|zer|aus|auf|ein)\p{L}+[tn]e[nrsm]?$/u;
const NUMBERS = /^(zwei|drei|vier|fünf|(erste|zweite|dritte|letzte|nächste|sechste|meiste|dreie?)[nrsm]?|\d+)$/;
const PREPOSITION = /^(in|an|auf|mit|von|aus|bei|für|zu|über|unter|nach|durch|ohne)$/;
function article(words, i) {
  let j = i + 1;
  while (words[j]?.part === words[i].part && small(words[j].word) && (!isVerb(words[j].word) || PARTICIPLE.test(words[j].word)) && (adjective(words[j].word) || PARTICIPLE.test(words[j].word) || /^(beiden|ersten?|zweiten?|dritten?|letzten?|nächsten?|ganzen?|vielen|langen?|zwei|drei|vier|fünf|neun|zwölf|vierzig|vorletzten?|vierten?|fünften?|sechsten?|siebte|zehnten?|\p{L}+zigsten?|anderen?|gleichen?|einen|meisten|elf|zehn|\p{L}+zwanzig|\d+)$/u.test(words[j].word))) j++;
  const next = words[j];
  if (NUMBERS.test(words[i + 1]?.word) && words[i + 1].part === words[i].part) return 'the';
  if (next && next.part === words[i].part && !small(next.word) && !['Sie', 'Ihnen'].includes(next.word)) return 'the';
  if (j > i + 1 && adjective(words[i + 1].word) && words[i].word.toLowerCase() !== 'das') return 'the';
  const after = words[i + 1];
  if (!words[i].first && words[i - 1] && words[i - 1].part !== words[i].part && after && !isVerb(after.word)) return 'who, which, that';
  const [before, start] = [words[i - 1], words[i - 2]]; // ', in dem er …'
  if (words[i].word !== 'das' && before && start && before.part === words[i].part && start.part !== words[i].part && start.sentence === words[i].sentence && PREPOSITION.test(before.word) && after?.part === words[i].part) return 'which, whom';
  if (words[i].word.toLowerCase() === 'die' && after?.part === words[i].part && isPlural(after.word)) return 'they, those';
  return { das: 'that, this', die: 'she, it, they', der: 'he, it', den: 'him, it', dem: 'him, it' }[words[i].word.toLowerCase()];
}
function byNeighbours(words, i) {
  const w = words[i];
  if (!small(w.word) && !w.first) return null;
  const word = w.word.toLowerCase();
  if (ARTICLES.has(word)) return article(words, i);
  return own(RULES, word)?.(words, i) || null;
}

// Outside the stories nobody has checked every sentence by hand, so these rules are more careful.
const UNIT_OF_TIME = /^(\d{1,2}|halb|viertel|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|wie)$/i;
const AMOUNT = /^(\d{1,3}|eine[mnr]?|eineinhalb|einigen|vielen|langem|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf|vierzehn|zwanzig|dreißig|Stunden|Tagen|Wochen|Monaten|Jahren)$/i;
const ZU_INSIDE = /^(ein|an|ab|auf|aus|herein|heraus|hin|mit|vor|zu|zurück|weg)zu\p{Ll}+n$/u; // anzurufen
const together = (words, i) => (words[i + 1]?.part === words[i].part ? words[i + 1].word : '');
const politeIn = (words, i) => words.some((w) => w !== words[i] && w.sentence === words[i].sentence && !w.first && /^(Sie|Ihnen|Ihr(e[mnrs]?)?)$/.test(w.word));
const GENERAL_RULES = {
  am: (words, i) => (/^[a-zäöüß]+ten$/.test(together(words, i)) && /^(Januar|Februar|März|April|Mai|Ju[nl]i|August|\w+ber)$/.test(words[i + 2]?.word || '') ? 'on the' : null),
  sie: (words, i) => {
    const meaning = words[i].first || small(words[i].word) ? RULES.sie(words, i) : null;
    if (small(words[i].word) || meaning !== 'they') return meaning;
    return politeIn(words, i) ? 'you (polite)' : 'you (polite), they';
  },
  ihr: (words, i) => {
    const next = together(words, i);
    const known = RULES.ihr(words, i);
    if (known || next === 'euch' || (!next && /^und$/i.test(words[i - 1]?.word || ''))) return 'you (all)';
    const noun = !!next && (!small(next) || (/(e|es|er)$/.test(next) && !/^(die|eine|keine|viele|diese|der|alle)$/.test(next) && words[i + 2] && !small(words[i + 2].word)));
    if (!noun) return null;
    return words[i].first ? 'your (polite); her, their' : small(words[i].word) ? 'her, their' : null;
  },
  ihre: (words, i) => (words[i].first ? 'your (polite); her, their' : 'her, their'),
  ihrer: (words, i) => (words[i].first ? 'your (polite); her, their' : 'her, their'),
  um: (words, i) => {
    const next = together(words, i);
    if (UNIT_OF_TIME.test(next)) return 'at (time)';
    if (words.some((w, k) => k > i && w.sentence === words[i].sentence && w.part - words[i].part < 2 && (w.word === 'zu' || ZU_INSIDE.test(w.word))) && words[i - 1]?.part !== words[i].part) return 'in order to';
    if (words.slice(i + 1, i + 3).some((w) => /^(Haus|Tisch|Schultern|Ecke|ihn)$/.test(w.word))) return 'around';
    return next === 'etwa' ? 'by' : next ? 'for, about' : null;
  },
  laut: (words, i) => {
    const next = together(words, i);
    return next && !/^(zu|so|etwas|sehr)$/i.test(words[i - 1]?.word || '') && !/^(und|oder|für|ist|genug|sein)$/.test(next) && !isVerb(next) ? 'according to' : null;
  },
  schwer: (words, i) => (words.some((w) => /^(Paket|Kiste|Tasche|Taschen|Koffer|sehen|Sofa|wiegt)$/.test(w.word)) ? 'heavy' : 'hard, difficult'),
  nach: (words, i) => (/^\d+$/.test(together(words, i)) ? 'after' : RULES.nach(words, i)),
  doch: (words, i) => (i && words[i - 1].part !== words[i].part && words[i - 1].sentence === words[i].sentence && together(words, i) ? 'but' : RULES.doch(words, i)),
  seit: (words, i) => (AMOUNT.test(together(words, i)) ? 'for (until now)' : together(words, i) ? 'since' : null),
  rund: (words, i) => (/^um$/.test(together(words, i)) ? null : /^(\d.*|ein|eine|elf|zwei|drei)$/.test(together(words, i)) ? 'about, roughly' : null),
  neue: (words, i) => (together(words, i) ? 'new' : null),
  feste: () => 'fixed',
  sollte: () => 'sollen = should',
  sollten: () => 'sollen = should',
  vor: (words, i) => {
    if (!together(words, i)) return 'before; in front of';
    if (/^(Minuten|Stunden|Tagen|Wochen|Monaten|Jahren)$/.test(words[i + 2]?.word || '') && small(words[i + 1].word)) return 'ago';
    return words.slice(i + 1, i + 4).some((w) => w.sentence === words[i].sentence && /^(Restaurant|Radio|Eingang|Bildschirm|Kino|Kindergarten|Hauptausgang|Tür|Wohnungstür|Haus|Schulen|Schule|Bahnhof|ihm|mir|uns|dir)$/.test(w.word)) ? 'in front of' : 'before';
  },
};
// 'Frau Lange', 'Dr. Berg', 'Birgit Sommer': a family name, not the word 'long' or 'mountain'
const surname = (words, i) => {
  const before = words[i - 1];
  if (!before || small(words[i].word) || /^(Dr|Doktor|Ärztin)$/.test(words[i].word)) return false;
  return before.word === 'Dr' || (before.part === words[i].part && /^(Herrn?|Frau|Pfarrer|Petra|Birgit)$/.test(before.word));
};
const NOT_BEFORE_A_NOUN = /^(von|ihnen|den|einen|meinen|seinen|ihren|unseren|deinen|gegen|neben|zwischen|sie|die|eine|keine|meine|ihre|seine)$/;
// 'der persönliche Kontakt': an unknown word with an ending between the article and a noun is an adjective.
const beforeNoun = (words, i) => {
  const [next, noun] = [words[i + 1], words[i + 2]];
  return !!noun && noun.part === words[i].part && small(next.word) && /e[nrsm]?$/.test(next.word) && !small(noun.word) && !isVerb(next.word) && !NOT_BEFORE_A_NOUN.test(next.word) && !['Sie', 'Ihnen'].includes(noun.word);
};
function generalRule(words, i) {
  const w = words[i];
  if (!small(w.word) && !w.first && w.word !== w.word.toUpperCase()) return null;
  const word = w.word.toLowerCase();
  if (ARTICLES.has(word) && (words.length === 1 || beforeNoun(words, i))) return 'the';
  return own(GENERAL_RULES, word)?.(words, i) || null;
}

export const hasGlosses = (unitId) => unitId in LISTS;

// One item per word: { text, at, end, base, en, group }. Words of one phrase share the group;
// names and numbers have no meaning (en is undefined).
export function glossesOf(text, unitId) {
  const words = split(text);
  for (const { parts, meaning } of phrasesOf(unitId)) {
    for (let i = 0; i < words.length; i++) {
      const found = find(parts, words, i);
      if (!found) continue;
      const mine = found.filter((_, k) => parts[k].marked);
      if (mine.some((k) => words[k].en)) continue;
      const shown = mine.map((k, n) => (n && k !== mine[n - 1] + 1 ? '… ' : '') + words[k].text).join(' ');
      mine.forEach((k) => Object.assign(words[k], entry(meaning, shown), { group: mine[0] }));
    }
  }
  words.forEach((w, i) => {
    const found = !w.en && verbParts(words, i);
    if (found) found.at.forEach((k) => Object.assign(words[k], { base: found.v.base, en: found.v.en, group: i }));
  });
  words.forEach((w, i) => {
    if (w.en || names.has(w.word) || /^\d+$/.test(w.word)) return;
    if (unitId === 'general' && surname(words, i)) return;
    // Only at the start of a sentence a capital letter says nothing about the word.
    const [a, b] = w.first ? [w.word.toLowerCase(), w.word] : [w.word, w.word.toLowerCase()];
    const meaning = (unitId === 'general' && generalRule(words, i)) || byNeighbours(words, i) || own(WORDS, a) || own(WORDS, b) || adjective(a) || adjective(b);
    if (meaning) Object.assign(w, entry(meaning, w.text), { group: i });
    else w.missing = true;
  });
  return words;
}
