// Simplified SM-2 spaced repetition.
import { store } from './store.js';

const DAY = 864e5;
const startOfDay = (ts = Date.now()) => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };

export function addCard(id) {
  const c = store.get().srs.cards;
  if (c[id]) return false;
  c[id] = { ease: 2.5, interval: 0, reps: 0, lapses: 0, due: startOfDay(), at: Date.now() };
  return true;
}
// Something went wrong outside the review: ask again tomorrow, whether the card is new or not.
export function askTomorrow(id) {
  const isNew = addCard(id);
  const c = store.get().srs.cards[id];
  if (!isNew) { c.lapses++; c.ease = Math.max(1.3, c.ease - 0.2); }
  Object.assign(c, { reps: 1, interval: 1, due: startOfDay() + DAY, at: Date.now() });
}
export function addCustom(word) {
  const s = store.get().srs;
  const id = 'u:' + Date.now().toString(36);
  s.custom.push({ id, ...word, at: Date.now() });
  addCard(id);
  store.save();
  return id;
}
export const findCustom = (de) => store.get().srs.custom.find((c) => c.de.trim().toLowerCase() === de.trim().toLowerCase());
// Its place in the review stays.
export function changeCustom(id, word) {
  Object.assign(store.get().srs.custom.find((c) => c.id === id), word);
  store.save();
}
export function dropCustom(id) {
  const { srs, mistakes } = store.get();
  srs.custom = srs.custom.filter((c) => c.id !== id);
  delete srs.cards[id]; delete mistakes[id];
  store.save();
}
export function dueIds() {
  const end = startOfDay() + DAY;
  return Object.entries(store.get().srs.cards).filter(([, c]) => c.due < end).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
}
// grade: 0 again, 1 hard, 2 good, 3 easy
export function review(id, grade) {
  const c = store.get().srs.cards[id];
  if (!c) return;
  if (grade === 0) { c.reps = 0; c.lapses++; c.interval = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = Date.now() + 10 * 60e3; }
  else {
    if (c.reps === 0) c.interval = grade === 3 ? 4 : grade === 1 ? 1 : 1;
    else if (c.reps === 1) c.interval = grade === 3 ? 6 : grade === 1 ? 2 : 3;
    else c.interval = Math.round(c.interval * (grade === 1 ? 1.2 : grade === 3 ? c.ease * 1.3 : c.ease));
    c.ease = Math.max(1.3, c.ease + (grade === 1 ? -0.15 : grade === 3 ? 0.15 : 0));
    c.reps++;
    c.due = startOfDay() + c.interval * DAY;
  }
  c.at = Date.now();
  store.touch();
  store.save();
}
