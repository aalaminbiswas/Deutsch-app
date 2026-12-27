// The words a learner can put into the review with "+" although no word list has them, and the sentences they come from.
// Used by scripts/audio/texts.mjs: the review reads both aloud.
import STORIES from '../data/stories/index.js';
import SCENES from '../data/scenes/index.js';
import TALKS from '../data/talks/index.js';
import UNITS from '../data/glosses/index.js';
import { LEVELS } from '../data/levels.js';
import { glossesOf } from '../js/game/gloss-lookup.js';
import { canKeep, ownHead } from '../js/game/keep.js';
import { sentencesOf } from '../js/german-checks.js';
import { filledText } from '../js/exam-score.js';
import { pageTexts, longTexts } from './page-texts.mjs';

const german = (x) => (Array.isArray(x) ? x[0] : null);
// { unit: [text] } with the texts of the lessons in which words can be tapped, by the list that has their meanings.
function lessonTexts() {
  const out = {};
  for (const id of Object.keys(UNITS)) {
    const beats = STORIES[id].scenes.flatMap((s) => [{ tell: s.recap }, ...s.beats, ...s.practice]);
    const scene = SCENES[id];
    out[id] = [...beats.flatMap((b) => [...[b.tell, b.line, b.truth, b.speak, b.build, b.write, b.model, b.reply && b.options[b.answer]].map(german), ...(b.real || []).slice(0, 2)]),
      ...(scene ? [...scene.lines.flatMap((l) => [l.t, l.std]), ...(scene.turns || []).map((x) => german(x.model)), german(scene.say)] : [])];
  }
  out.talks = Object.values(TALKS).flatMap((talk) => [...talk.help.map(german), ...talk.turns.flatMap((x) => [...x.hear.map((l) => l[1]), ...(x.say ? x.say.models : [x.pick.options[0]]).map(german)])]);
  const long = longTexts();
  out.general = [...Object.values(pageTexts()).flat(), ...long.texts, ...long.questions, ...long.options];
  return out;
}

export function keptWords() {
  const heads = new Set();
  for (const [list, texts] of Object.entries(lessonTexts())) for (const text of new Set(texts)) {
    if (!text) continue;
    for (const { base, en } of glossesOf(text, list)) if (en && canKeep(base)) { const head = ownHead(base); if (head) heads.add(head); }
  }
  return [...heads];
}

// Reading texts, letters and exam texts are recorded as a whole; for a kept word one sentence is enough.
export function longSentences() {
  const texts = LEVELS.flatMap(({ data }) => [...data.reading.map((r) => r.text), ...data.writing.map((w) => w.model),
    ...data.exams.flatMap((e) => e.sections).flatMap((s) => s.parts).flatMap((p) => [p.text && filledText(p), p.model])]);
  return [...new Set(texts.filter(Boolean).flatMap((x) => x.split('\n')).flatMap((line) => sentencesOf(line).map((s) => s.text.trim())))].filter((s) => /\p{L}.*\s.*\p{L}/u.test(s));
}
