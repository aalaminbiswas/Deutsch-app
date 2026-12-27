// "My level" (Settings): only the chosen levels are loaded and shown, the others are locked.
// This is read once, when the app starts; js/switch-level.js changes it and starts the app again. Saved progress is never touched.
// The vocabulary lists and the written grammar practice of all levels stay loaded, because words and rules
// that were learned in another level still come back in the review.
// No imports here: the lists in data/ and the first file of the live site (scripts/start.js) use it too.
export const LEVEL_IDS = ['a1', 'a2', 'b1', 'b2'];
const WITH_PATH = ['a2', 'b1', 'b2']; // A1 has cheat sheets only, so one of these must be open too

// A choice is written 'all' or as the ids of the open levels: 'a2', 'a2+b1'.
export function choiceOf(ids) {
  const open = LEVEL_IDS.filter((id) => ids.includes(id));
  return open.length === LEVEL_IDS.length || !open.some((id) => WITH_PATH.includes(id)) ? 'all' : open.join('+');
}
export const openLevels = (choice = myLevel) => (choice === 'all' ? LEVEL_IDS : choice.split('+'));
function saved() {
  try { return choiceOf(JSON.parse(localStorage.getItem('deutsch-app:v1')).settings.myLevel.split('+')); } catch { return 'all'; } // nothing saved yet, or not in a browser
}
// buildLevel: scripts/level-sentences.mjs asks for one level, also for A1.
export const myLevel = globalThis.buildLevel || saved();
export const isOpen = (id) => openLevels().includes(id);
export const openPaths = WITH_PATH.filter(isOpen); // open levels with lessons and exams
// The level a page shows: the one chosen there before, if it is open.
export const openOr = (id) => (openPaths.includes(id) ? id : openPaths[0]);
// 'b1-v-arzt' → 'b1'. All ids of units, topics, texts, exams and cheat sheets begin with their level.
export const levelOf = (id) => /^(a1|a2|b1|b2)(?=-|$)/.exec(id || '')?.[1] || null;
// The part of a list { id: … } that belongs to the open levels.
export const ofLevel = (list) => (myLevel === 'all' ? list : Object.fromEntries(Object.entries(list).filter(([id]) => isOpen(levelOf(id)))));
