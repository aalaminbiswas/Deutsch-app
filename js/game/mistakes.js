// The mistake notebook: every sentence, word and grammar task the learner got wrong, until it goes right.
// state.mistakes: key → { at, n, ok, given?, rule?, de?, bn?, en?, topic? }
//   key 's:<sentence>', 'g:<topic>:<sentence>' or the id of the word's review card ('w:…', 'u:…')
//   n = how often it went wrong, ok = when it went right again (0 = still open)
// The rule behind a wrong sentence gets a review card 'r:<rule>' and comes back from the next day on.
import { store } from '../store.js';
import { askTomorrow, dueIds } from '../srs.js';
import { UNITS } from './units.js';
import { unitOpen } from './progress.js';
import { drillsOf, isRuleCard } from './grammar.js';
import { shuffle, tokens } from './exercises.js';
import { diagnose, whyOf, allWhy, ruleById } from './why-data.js';

const MAX = 300;
const all = () => store.get().mistakes;

function put(key, data) {
  const list = all();
  list[key] = { ...list[key], ...data, at: Date.now(), n: (list[key]?.n || 0) + 1, ok: 0 };
  const keys = Object.keys(list);
  // Full: forget what is long solved first, then the oldest.
  if (keys.length > MAX) delete list[keys.sort((a, b) => !list[a].ok - !list[b].ok || list[a].at - list[b].at)[0]];
  store.save();
}
const ruleFor = (de, given) => (diagnose(de, given)?.rule || whyOf(de)?.rules[0] || '');

export function wrongSentence([de, bn, en], given = '') {
  const rule = ruleFor(de, given);
  if (rule) askTomorrow(`r:${rule}`);
  put(`s:${de}`, { de, bn, en, given, rule });
}
export const wrongDrill = (topic, d, given = '') => put(`g:${topic}:${d.de}`, { de: d.de, bn: d.meaning.bn, en: d.meaning.en, given, topic });
export const wrongWord = (card) => put(card, {});
export function wentRight(key) {
  const m = all()[key];
  if (m && !m.ok) { m.ok = Date.now(); store.save(); }
}
export function forget(key) { delete all()[key]; store.save(); }

export const mistakes = () => Object.entries(all()).map(([key, m]) => ({ key, ...m })).sort((a, b) => b.at - a.at);
export const openMistakes = () => mistakes().filter((m) => !m.ok);

// ---------- practice ----------
const sentence = (m, extra = {}) => ({ type: 'build', de: m.de, bn: m.bn, en: m.en, tiles: shuffle(tokens(m.de)), ...extra });
// `word` makes the exercise for a word card; the player knows how.
export function exerciseFor(m, word) {
  if (m.key.startsWith('s:')) return tokens(m.de).length > 1 ? sentence(m) : null;
  if (m.key.startsWith('g:')) { const drill = drillsOf(m.topic).find((d) => d.de === m.de); return drill ? { type: drill.kind, drill, topicId: m.topic } : null; }
  return word(m.key);
}

// Every sentence of the lessons that has an explanation, with its translation.
let known = null;
function translations() {
  if (known) return known;
  known = new Map();
  const add = ([de, bn, en]) => { if (bn && whyOf(de)) known.set(de, { de, bn, en }); };
  UNITS.forEach((u) => {
    u.story?.scenes.forEach((s) => [...s.beats, ...s.practice].forEach((b) => { if (b.build || b.write) add(b.build || b.write); }));
    u.dialog?.lines.forEach((l) => add(l.slice(1)));
    u.topics.forEach((g) => g.examples.forEach((e) => add([e.de, e.bn, e.en])));
    u.words.forEach((w) => { if (w.ex) add(w.ex); });
  });
  return known;
}
// What waits for review today. A sentence rule that only a locked level has sentences for waits until that level is open again.
let ruled = null;
const canAsk = (rule) => (ruled ||= new Set(allWhy().flatMap((e) => e.rules.slice(0, 2)))).has(rule) || openMistakes().some((m) => m.rule === rule);
export const dueNow = () => dueIds().filter((id) => !isRuleCard(id) || canAsk(id.slice(2)));

export const sentencesOf = (rule) => allWhy().filter((e) => e.rules.slice(0, 2).includes(rule)).map((e) => ({ ...translations().get(e.de), unit: e.unit })).filter((s) => s.de && tokens(s.de).length >= 3 && tokens(s.de).length <= 10);

// The review of a rule: first the sentence that went wrong, later other sentences built the same way.
export function ruleExercise(cardId, { reps = 0, lapses = 0 } = {}) {
  const id = cardId.slice(2);
  if (!ruleById(id)) return null;
  const review = { review: cardId, rule: id };
  const failed = openMistakes().filter((m) => m.rule === id && tokens(m.de).length > 1).pop();
  if (failed) return sentence(failed, review);
  const list = sentencesOf(id);
  const met = list.filter((s) => unitOpen(UNITS.find((u) => u.id === s.unit)));
  const from = met.length ? met : list;
  return from.length ? sentence(from[(reps + lapses) % from.length], review) : null;
}
