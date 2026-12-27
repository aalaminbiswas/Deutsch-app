// Lessons that were left in the middle. After every answer the whole lesson is written down, so it goes on at the same place,
// with the same questions, the same score and the mistakes that still have to come back; also after the phone closed the app.
// localStorage: 'draft:lesson' = { 'unit/step': { at, share } }, small and read often; 'draft:lesson:unit/step' = the lesson itself.
// "draft:" keys are part of the backup. No DOM here, so it can be tested in Node.
const INDEX = 'draft:lesson';
const FORMAT = 1; // higher when saved lessons of older versions can no longer be played
const MOST = 12; // lessons kept, the newest ones: one takes up to about 100 KB
const keyOf = (id) => `${INDEX}:${id}`;

// ---------- a lesson as text ----------
// The exercises share objects (the right option IS the word that is asked for), so every object is written once and referred to
// by its number. Everything is stored, not looked up again: an update of the content in between cannot mix up a lesson.
export function pack(value) {
  const seen = new Map(); const list = [];
  const put = (x) => {
    if (typeof x === 'function') throw new Error('a lesson cannot hold functions');
    if (x === null || typeof x !== 'object') return x === undefined ? null : x;
    if (!seen.has(x)) {
      const n = list.push(null) - 1; seen.set(x, n);
      list[n] = x instanceof RegExp ? { r: [x.source, x.flags] } : Array.isArray(x) ? x.map(put) : { o: Object.entries(x).filter(([, v]) => v !== undefined).map(([k, v]) => [k, put(v)]) };
    }
    return [seen.get(x)]; // a reference; plain values stand for themselves
  };
  put(value);
  return JSON.stringify(list);
}
export function unpack(text) {
  const list = JSON.parse(text);
  const made = list.map((x) => (Array.isArray(x) ? [] : x.r ? new RegExp(...x.r) : {}));
  const get = (x) => (Array.isArray(x) ? made[x[0]] : x);
  list.forEach((x, i) => { if (Array.isArray(x)) x.forEach((v) => made[i].push(get(v))); else if (x.o) x.o.forEach(([k, v]) => { made[i][k] = get(v); }); });
  return made[0];
}

// ---------- on the phone ----------
const index = () => { try { return JSON.parse(localStorage.getItem(INDEX)) || {}; } catch { return {}; } };
// { at: when, share: how much is done, 0 to 1 }, or nothing
export const pausedAt = (id) => index()[id];
export const allPaused = index;

export function dropLesson(id) {
  const all = index(); if (!all[id]) return;
  delete all[id];
  localStorage.removeItem(keyOf(id)); localStorage.setItem(INDEX, JSON.stringify(all));
}
export function dropAllLessons() { Object.keys(index()).forEach(dropLesson); }

export function saveLesson(id, share, lesson) {
  const all = index(); delete all[id];
  Object.keys(all).reverse().sort((a, b) => all[b].at - all[a].at).slice(MOST - 1).forEach((old) => { delete all[old]; localStorage.removeItem(keyOf(old)); });
  all[id] = { at: Date.now(), share };
  try {
    localStorage.setItem(keyOf(id), pack({ ...lesson, format: FORMAT }));
    localStorage.setItem(INDEX, JSON.stringify(all));
    return true;
  } catch (e) { console.warn(e); dropLesson(id); return false; } // the phone is full: the lesson can still be played to its end
}
export function loadLesson(id) {
  if (!pausedAt(id)) return null;
  try {
    const lesson = unpack(localStorage.getItem(keyOf(id)));
    if (lesson.format === FORMAT && lesson.queue.length) return lesson;
  } catch (e) { console.warn(e); }
  dropLesson(id);
  return null;
}
