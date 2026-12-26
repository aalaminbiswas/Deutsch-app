// The path as a list of units, each with its steps (levels inside the unit).
import { LEVELS } from '../../data/levels.js';
import { PATH, PHRASES } from '../../data/path.js';
import DIALOGS from '../../data/dialogs/index.js';
import STORIES from '../../data/stories/index.js';
import TALKS from '../../data/talks/index.js';
import SCENES from '../../data/scenes/index.js';
import { EXAMPLES, wordByHead } from '../../data/words/index.js';
import { plainWord } from '../ui.js';
import { isPhrase } from './exercises.js';
import { drillsOf } from './grammar.js';

const WORDS_PER_LESSON = 5;

// A word as the game uses it: taken from the theme, linked to its one review card.
function gameWord([de, en, bn, ex]) {
  const head = plainWord(de);
  const w = wordByHead(head);
  return { card: 'w:' + w.id, id: w.id, t: w.t, de, head, en, bn, ex: ex ? [ex, ...(EXAMPLES[ex] || ['', ''])] : null };
}

// A side story stands between two numbered units and has no number itself.
export const isSide = (themeId) => /-s-/.test(themeId);

function makeUnit(lv, [themeId, ...topicIds], index) {
  const theme = lv.data.vocab.find((v) => v.id === themeId);
  const words = theme.words.map(gameWord);
  const topics = topicIds.map((id) => lv.data.grammar.find((g) => g.id === id));
  const dialog = DIALOGS[themeId] || null;
  const daily = SCENES[themeId] || null;
  const dailyWords = (daily?.words || []).map((head) => words.find((w) => w.head === head)); // taught in the everyday scene
  const read = words.filter((w) => !dailyWords.includes(w));
  const lessons = [];
  for (let i = 0; i < read.length; i += WORDS_PER_LESSON) lessons.push({ key: `w${lessons.length + 1}`, kind: 'words', words: read.slice(i, i + WORDS_PER_LESSON) });
  lessons.forEach((s, i) => { s.warm = lessons.slice(0, i).reverse().flatMap((x) => x.words.filter((w) => !isPhrase(w.head)).slice(0, 2)).slice(0, 3); });
  const grammar = topics.map((g, i) => ({ key: `g${i + 1}`, kind: 'grammar', topic: g }));
  // Grammar comes between the word lessons, so new words and rules alternate.
  const story = STORIES[themeId] || null;
  const scenes = (story?.scenes || []).map((scene, i) => ({ key: `c${i + 1}`, kind: 'story', first: i === 0, scene, words: scene.words.map((head) => words.find((w) => w.head === head)) }));
  // Each scene starts by recalling single words from earlier ones: the last scene first, then older ones.
  scenes.forEach((s, i) => { s.warm = scenes.slice(0, i).reverse().flatMap((x) => x.words.filter((w) => !isPhrase(w.head))).slice(0, 2); });
  const steps = story ? [...scenes.slice(0, 2), ...grammar, ...scenes.slice(2)] : [...lessons.slice(0, 2), ...grammar, ...lessons.slice(2)];
  // Writing the rule comes later than learning it: recalling after a break makes it stick.
  topics.forEach((g, i) => { if (drillsOf(g.id).length) steps.push({ key: `d${i + 1}`, kind: 'drill', topic: g }); });
  if (dialog && !story) steps.push({ key: 'talk', kind: 'talk', dialog });
  if (daily) steps.push({ key: 'l1', kind: daily.mode, scene: daily, words: dailyWords });
  if (story) steps.push({ key: 'h1', kind: 'hear' }, { key: 's1', kind: 'say' });
  if (TALKS[themeId]) steps.push({ key: 'r1', kind: 'live', talk: TALKS[themeId] });
  steps.push({ key: 'boss', kind: 'boss' });
  const numbered = PATH[lv.id].filter(([id]) => !isSide(id));
  return { id: themeId, lvl: lv.id, place: index, side: isSide(themeId), n: numbered.findIndex(([id]) => id === themeId) + 1, of: numbered.length, de: theme.de, title: theme.title, words, topics, dialog, story, steps,
    phrases: lv.data.redemittel.find((r) => r.id === PHRASES[themeId]) || null };
}

export const UNITS = LEVELS.flatMap((lv) => PATH[lv.id].map((u, i) => makeUnit(lv, u, i)));
export const unitsOf = (lvl) => UNITS.filter((u) => u.lvl === lvl);
export const unitById = (id) => UNITS.find((u) => u.id === id);
