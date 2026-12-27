// Every German text of the pages outside the lessons of the Lernweg on which words can be tapped and sentences are translated.
// Used by the tests (each word has a meaning, each sentence a translation) and by scripts/audio/texts.mjs (each sentence a recording).
import { LEVELS } from '../data/levels.js';
import CHEATS from '../data/cheats/index.js';
import STEPS from '../data/steps/index.js';
import { sentencesOfLesson, blocksOf, askedSentence, answered } from '../js/step-sentences.js';
import DRILLS from '../data/drills.js';
import { WORDS } from '../data/words/index.js';
import { testOf, solved } from '../js/big-test.js';
import { spokenOf, piecesOf } from '../js/sentences.js';

const uncoloured = (s) => s.replace(/\[\w+\|([^\]]+)\]/g, '$1');
const NOT_GERMAN = /[\u0980-\u09ff]/;
const asked = (q) => q.q.replace('___', q.options[q.answer]);

// { page: [text] }; a gap is filled with the right answer.
// 'questions' are heard sentence by sentence; the texts of the other pages were recorded as a whole.
export function pageTexts() {
  const topics = LEVELS.flatMap(({ data }) => data.grammar);
  const test = (id, written) => testOf(id).filter((q) => !q.done === written).map((q) => solved(q).replace(/\s*\{[^{}]*\}/g, ''));
  const pages = {
    grammar: topics.flatMap((g) => [...g.examples.map((e) => e.de), ...test(g.id, false), ...(DRILLS[g.id] || []).flatMap((d) => [d.de, d.given, d.model?.de])]),
    questions: [...topics.flatMap((g) => [...g.exercises.map(asked), ...test(g.id, true)]), ...CHEATS.flatMap((c) => [...c.examples.map(([de]) => uncoloured(de)), ...c.quiz.map(asked), ...test(c.id, true)]), ...Object.values(STEPS).flatMap((lesson) => [...sentencesOfLesson(lesson).map(([de]) => uncoloured(de)), ...blocksOf(lesson).filter((b) => b.ask && askedSentence(b)).map(answered)])],
    phrases: LEVELS.flatMap(({ data }) => data.redemittel.flatMap((r) => r.phrases.map(([de]) => de))),
    words: WORDS.flatMap((w) => Object.values(w.ex || {}).map(([de]) => de)),
  };
  return Object.fromEntries(Object.entries(pages).map(([page, texts]) => [page, texts.filter((x) => x && !NOT_GERMAN.test(x.replace(/\([^)]*\)/g, '')))]));
}

// Reading, listening, writing and practice exams: { texts: longer texts, questions: their questions, options: what can be chosen }.
export function longTexts() {
  const texts = []; const questions = []; const options = [];
  const ask = (list = []) => list.forEach((q) => { questions.push(q.q); options.push(...q.options); (q.audio || []).forEach((l) => texts.push(l.t)); });
  for (const { data } of LEVELS) {
    for (const item of [...data.reading, ...data.listening]) {
      texts.push(...(item.lines ? item.lines.map((l) => l.t) : [item.text])); ask(item.questions);
      for (const q of testOf(item.id)) { questions.push(solved(q)); options.push(...(q.options || [])); }
    }
    for (const w of data.writing) texts.push(w.task, w.model);
    for (const part of data.exams.flatMap((e) => e.sections).flatMap((s) => s.parts)) { texts.push(...[part.text, part.task, part.model, ...(part.audio || []).map((l) => l.t)].filter(Boolean)); ask(part.questions); }
  }
  return { texts, questions, options };
}
export const piecesIn = (text) => text.split('\n').filter((line) => line.trim()).flatMap(piecesOf);
export const pageSentences = (texts) => [...new Set(texts.flatMap((x) => x.split('\n')).flatMap(spokenOf))];
