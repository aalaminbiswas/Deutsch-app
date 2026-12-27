// Translations of German sentences outside the stories: tests, texts, exams. No DOM here, so it can be tested in Node.
// The format of the data is explained in data/sentences/index.js. On the live site they arrive with the long texts
// (js/game/story-text.js), a moment after the app itself.
import SENTENCES from '../data/sentences/index.js';
import { LEVELS } from '../data/levels.js';
import { EXAMPLES } from '../data/words/index.js';
import STEPS from '../data/steps/index.js';
import CHEATS from '../data/cheats/index.js';
import { sentencesOf } from './german-checks.js';

let written = SENTENCES;
export const setSentences = (all) => { written = all; };

// What is written around a sentence and is not part of it: '(Sie) …', '{লিনা~Lina}', '– …', 'ich · bin → …', quotation marks.
const plain = (s) => s.replace(/[„“”"]/g, '').replace(/^[\s–\-=/→:]+/, '').replace(/\s+/g, ' ').replace(/ ([.,?!])/g, '$1').trim();
const bare = (text) => text.replace(/\{[^{}]*\}/g, '').replace(/^.*·.*→\s*/, '').replace(/\s*\([^)]*\)/g, '').replace(/\[\w+\|([^\]]+)\]/g, '$1');
export const sentencesIn = (text) => sentencesOf(bare(text)).map((s) => plain(s.text)).filter((s) => /\p{L}/u.test(s));

// Sentences that stand somewhere in the lessons with their translation.
let taught = null;
function lessons() {
  if (taught) return taught;
  taught = {};
  const add = (de, bn, en) => { const list = sentencesIn(de); if (list.length === 1) taught[list[0]] ??= [bn, en]; };
  CHEATS.forEach((c) => c.examples.forEach((e) => add(...e)));
  LEVELS.forEach(({ data }) => { data.grammar.forEach((g) => g.examples.forEach((e) => add(e.de, e.bn, e.en))); data.redemittel.forEach((r) => r.phrases.forEach(([de, en, bn]) => add(de, bn, en))); });
  Object.entries(EXAMPLES).forEach(([de, [bn, en]]) => add(de, bn, en));
  return taught;
}
// The lines of the story lessons, which arrive with the long texts.
let told = null;
function stories() {
  if (told || !Object.keys(STEPS).length) return told;
  told = {};
  Object.values(STEPS).flat().forEach((card) => card.lines?.forEach(([de, bn, en]) => { const list = sentencesIn(de.replace('___', card.ask?.options[0])); if (list.length === 1) told[list[0]] ??= [bn, en].map((x) => x.replaceAll('**', '')); }));
  return told;
}
const find = (list, key) => (list && Object.hasOwn(list, key) ? list[key] : null);
const one = (s) => find(written, s) || find(lessons(), s) || find(stories(), s);

// [Bengali, English] of a whole text, or null if a sentence of it has no translation.
export function translationOf(text) {
  const found = sentencesIn(text).map(one);
  return found.length && found.every(Boolean) ? [0, 1].map((i) => found.map((x) => x[i]).join(' ')) : null;
}

// The sentences of a text as they were recorded; none if it is not made of whole sentences ('warten auf + Akk.').
const WHOLE = (s) => /[.?!]$/.test(s) && !/\+|\b(Akk|Dat|Nom|Gen|Adj|Präp)\.$|…|=|_/.test(s);
export function spokenOf(text) {
  const list = sentencesIn(text);
  return list.every(WHOLE) ? list : [];
}

// A line of a longer text in pieces that are shown and translated one by one: [{ text, tr: [Bengali, English] | null }].
// Together the pieces are the whole line. A line that only makes sense as a whole stays in one piece.
const GOES_ON = /^[^\p{L}\d]*\p{Ll}/u; // „Bitte kommen Sie!“ sagt er.
export function piecesOf(line) {
  const pieces = [];
  const parts = sentencesOf(line);
  parts.forEach((s, i) => {
    const text = line.slice(i ? s.from : 0, parts[i + 1]?.from); const tr = translationOf(s.text); const last = pieces.at(-1);
    if (last && !tr && (GOES_ON.test(text) || /\d\.\s*$/.test(last.text))) last.text += text; else pieces.push({ text, tr });
  });
  const whole = pieces.length > 1 && !pieces.every((p) => p.tr) && translationOf(line);
  return whole ? [{ text: line, tr: whole }] : pieces.length ? pieces : [{ text: line, tr: null }];
}
