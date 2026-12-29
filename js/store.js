// Local progress storage. One versioned JSON object in localStorage.
// Every record carries timestamps so a future login/cloud sync can merge it.
const KEY = 'deutsch-app:v1';
const SCHEMA = 1;

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function fresh() {
  return {
    schema: SCHEMA,
    deviceId: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()),
    createdAt: Date.now(),
    updatedAt: Date.now(),
    settings: { lang: 'bn', theme: 'auto', look: 'game', speed: 1, dailyGoal: 20, openUnits: true, planMinutes: 30, examLevel: 'b1', howtoSeen: false, speech: true, myLevel: 'all' }, // myLevel: see js/my-level.js
    done: {},        // lessonId -> { at, score? }
    quiz: {},        // lessonId -> { best, last, at }
    srs: { cards: {}, custom: [] }, // cardId -> { ease, interval, due, reps, lapses, at }
    exams: {},       // examId -> [{ at, score, max, sections }]
    shares: {},      // level -> percent finished, written down when it is locked: see js/switch-level.js
    streak: { last: null, count: 0, best: 0, days: {} }, // days: date -> activity count
    daily: { goal: 5, learned: {}, levels: ['b1', 'b2'], tenses: {} }, // word rounds: wordId -> date learned; levels = an earlier choice, now only the first level shown on the path; tenses = verb -> how many tenses after the present were shown
    selfcheck: {},   // task id or 'exam/section-part' -> { ticked, of, at }
    sounds: {},      // pronunciation game: group -> { best (percent), tries, at }
    tests: {},       // cheat sheet or library topic -> { best, last (percent), tries, passedAt, wrong: [question], n, at }: see js/big-test.js
    plan: null,      // today's plan: see js/game/plan.js
    mistakes: {}, // notebook: see js/game/mistakes.js
    game: { level: null, xp: 0, days: {}, steps: {} }, // path: days = date -> XP, steps = "unit/step" -> { stars, at }
  };
}

function migrate(s) {
  const f = fresh();
  const out = { ...f, ...s };
  out.settings = { ...f.settings, ...(s.settings || {}) };
  if ('rate' in out.settings) { if (out.settings.rate === 0.7) out.settings.speed = 0.75; delete out.settings.rate; } // the speeds had other names
  out.srs = { ...f.srs, ...(s.srs || {}) };
  out.streak = { ...f.streak, ...(s.streak || {}) };
  out.daily = { ...f.daily, ...(s.daily || {}) };
  out.selfcheck = { ...(s.selfcheck || {}) };
  out.tests = { ...(s.cheats || {}), ...(s.tests || {}) }; // called cheats for a short time
  delete out.cheats;
  delete out.steps; // the place in the story cards of a sheet, which are gone
  out.sounds = { ...(s.sounds || {}) };
  out.shares = { ...(s.shares || {}) };
  out.mistakes = { ...(s.mistakes || {}) };
  out.game = { ...f.game, ...(s.game || {}) };
  out.schema = SCHEMA;
  return out;
}

let state;
let written = null; // what this window saved or read last
try { written = localStorage.getItem(KEY); state = migrate(JSON.parse(written) || {}); }
catch { state = fresh(); }

const listeners = new Set();
export const store = {
  get: () => state,
  save() {
    state.updatedAt = Date.now();
    try { const raw = JSON.stringify(state); localStorage.setItem(KEY, raw); written = raw; } catch (e) { console.warn(e); }
    listeners.forEach((fn) => fn(state));
  },
  on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  setting(k, v) { state.settings[k] = v; this.save(); },

  // ---- activity & streak ----
  touch() {
    const t = today();
    const s = state.streak;
    if (s.last !== t) {
      const y = new Date(); y.setDate(y.getDate() - 1);
      const yd = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
      s.count = s.last === yd ? s.count + 1 : 1;
      s.last = t;
      s.best = Math.max(s.best, s.count);
    }
    s.days[t] = (s.days[t] || 0) + 1;
  },
  streakNow() {
    const s = state.streak;
    if (!s.last) return 0;
    const diff = Math.round((new Date(today()) - new Date(s.last)) / 864e5);
    return diff <= 1 ? s.count : 0;
  },
  todayCount: () => state.streak.days[today()] || 0,

  // ---- lessons ----
  isDone: (id) => !!state.done[id],
  markDone(id, done = true) {
    if (done) state.done[id] = { at: Date.now() }; else delete state.done[id];
    this.touch(); this.save();
  },
  saveQuiz(id, score, max) {
    const prev = state.quiz[id];
    state.quiz[id] = { best: Math.max(prev?.best || 0, score), last: score, max, at: Date.now() };
    if (score / max >= 0.6) state.done[id] = state.done[id] || { at: Date.now() };
    this.touch(); this.save();
  },
  saveSelfcheck(id, ticked, of) {
    state.selfcheck[id] = { ticked, of, at: Date.now() };
    this.touch(); this.save();
  },
  saveTest(id, data) {
    state.tests[id] = { ...state.tests[id], ...data, at: Date.now() };
    if (data.passedAt) state.done[id] = state.done[id] || { at: Date.now() };
    this.touch(); this.save();
  },
  saveSound(id, percent) {
    const before = state.sounds[id];
    state.sounds[id] = { best: Math.max(before?.best || 0, percent), tries: (before?.tries || 0) + 1, at: Date.now() };
    this.touch(); this.save();
  },
  saveExam(id, result) {
    (state.exams[id] = state.exams[id] || []).push({ at: Date.now(), ...result });
    this.touch(); this.save();
  },

  // ---- backup ----
  // Texts the learner wrote live under their own keys; a backup carries them too.
  exportJSON: () => JSON.stringify({ ...state, texts: Object.fromEntries(Object.entries(localStorage).filter(([k]) => /^(draft|sent):/.test(k))) }, null, 2),
  snapshot(name) { try { localStorage.setItem(`${KEY}:${name}`, JSON.stringify(state)); } catch (e) { console.warn(e); } },
  importJSON(text) {
    const data = JSON.parse(text);
    if (typeof data !== 'object' || !data.settings) throw new Error('invalid');
    const { texts, ...rest } = data;
    Object.entries(texts || {}).forEach(([k, v]) => { if (/^(draft|sent):/.test(k)) localStorage.setItem(k, String(v)); });
    state = migrate(rest);
    this.save();
  },
  reset() {
    Object.keys(localStorage).filter((k) => /^(draft|sent):/.test(k)).forEach((k) => localStorage.removeItem(k)); // texts, half-done lessons, tests and exams
    state = fresh(); this.save();
  },
  // The app can be open twice (two tabs, or a tab next to the installed app). Without this, the window that saves last
  // would wipe out what was done in the other one. True if there was something newer.
  sync() {
    let raw; try { raw = localStorage.getItem(KEY); } catch { return false; }
    if (!raw || raw === written) return false;
    try { state = migrate(JSON.parse(raw)); } catch { return false; }
    written = raw;
    return true;
  },
  today,
};
