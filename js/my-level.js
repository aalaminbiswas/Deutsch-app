// "My level" (Settings): with one level chosen only that level is loaded and shown, the others are locked.
// This is read once, when the app starts; js/switch-level.js changes it and starts the app again. Saved progress is never touched.
// The vocabulary lists and the written grammar practice of all levels stay loaded, because words and rules
// that were learned in another level still come back in the review.
// No imports here: the lists in data/ and the first file of the live site (scripts/start.js) use it too.
export const CHOICES = ['a2', 'b1', 'b2', 'all'];
export const LEVEL_IDS = ['a1', 'a2', 'b1', 'b2']; // A1 has cheat sheets only and cannot be chosen alone

function saved() {
  try { return JSON.parse(localStorage.getItem('deutsch-app:v1')).settings.myLevel; } catch { return 'all'; } // nothing saved yet, or not in a browser
}
// buildLevel: scripts/level-sentences.mjs asks for one level, also for A1.
export const myLevel = globalThis.buildLevel || (CHOICES.includes(saved()) ? saved() : 'all');
export const onlyLevel = myLevel === 'all' ? null : myLevel;
export const isOpen = (id) => !onlyLevel || id === onlyLevel;
export const openLevels = (choice = myLevel) => (choice === 'all' ? LEVEL_IDS : [choice]);
// 'b1-v-arzt' → 'b1'. All ids of units, topics, texts, exams and cheat sheets begin with their level.
export const levelOf = (id) => /^(a1|a2|b1|b2)(?=-|$)/.exec(id || '')?.[1] || null;
// The part of a list { id: … } that belongs to the open levels.
export const ofLevel = (list) => (onlyLevel ? Object.fromEntries(Object.entries(list).filter(([id]) => isOpen(levelOf(id)))) : list);
