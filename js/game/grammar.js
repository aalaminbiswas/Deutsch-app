// Written grammar practice: checking answers, and the review cards of a topic.
import DRILLS from '../../data/drills.js';
import { norm, closeTypo } from './exercises.js';

export const drillsOf = (topicId) => DRILLS[topicId] || [];

// Two cards per topic, so that filling in a form and writing a whole sentence are both reviewed.
const KINDS = ['fill', 'turn'];
export const grammarCards = (topicId) => (DRILLS[topicId] ? KINDS.map((kind) => `g:${kind}:${topicId}`) : []);
export const isGrammarCard = (id) => id.startsWith('g:');
export const isRuleCard = (id) => id.startsWith('r:'); // a sentence rule from the mistake notebook
export const isWordCard = (id) => !isGrammarCard(id) && !isRuleCard(id);

// A different task each time the card comes back, also after a mistake.
export function drillFor(cardId, { reps = 0, lapses = 0 } = {}) {
  const [, kind, topicId] = cardId.split(':');
  const list = drillsOf(topicId).filter((d) => d.kind === kind);
  return list.length ? { type: kind, drill: list[(reps + lapses) % list.length], review: cardId } : null;
}
export const drillLesson = (topic) => drillsOf(topic.id).map((drill) => ({ type: drill.kind, drill, topic }));

// Endings are what is being practised, so the form must be exact. Only a word that was already
// on the screen may have a slip in it.
export function checkDrill(text, d) {
  const got = norm(text).split(' ');
  const answers = d.kind === 'fill' ? [...d.answers, ...d.answers.map((a) => d.text.replace('___', a))] : d.answers;
  const shown = new Set(norm(`${d.given || d.text} ${d.task ? d.task.en.replace(/\*/g, '') : ''}`).split(' '));
  let typo = null;
  for (const match of answers) {
    const want = norm(match).split(' ');
    if (got.join(' ') === want.join(' ')) return { ok: true, match };
    if (got.length !== want.length) continue;
    const off = want.map((w, i) => [w, got[i]]).filter(([w, g]) => w !== g);
    if (off.length === 1 && off.every(([w, g]) => shown.has(w) && w.at(-1) === g.at(-1) && closeTypo(w, g))) typo = typo || { ok: true, typo: true, match };
  }
  return typo || { ok: false };
}
