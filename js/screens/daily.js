// Daily words: goal, new words one at a time, learned words.
import { store } from '../store.js';
import { t } from '../i18n.js';
import { addCard, dueIds } from '../srs.js';
import { WORDS, CURATED, LEVEL_WORDS, wordById } from '../../data/words/index.js';
import { esc, bar, notFound } from '../ui.js';
import { wordHead, wordDetail } from './word.js';

const learnedMap = () => store.get().daily.learned;
const learnedToday = () => Object.values(learnedMap()).filter((d) => d === store.today()).length;
const dailyLevels = () => { const l = store.get().daily.levels; return l && l.length ? l : ['a2', 'b1', 'b2']; };
// New words: one from the curated list (verbs with all tenses, nouns, adjectives), then two from the level vocabulary,
// only from the levels the learner switched on.
const nextNewWord = () => {
  const lv = dailyLevels(); const L = learnedMap();
  const pick = (t) => CURATED.find((w) => w.t === t && lv.includes(w.lvl) && !L[w.id]);
  const k = Object.keys(L).filter((id) => !id.startsWith('lv:')).length;
  const order = ['v', 'n', 'v', 'a', 'n'];
  let cw; for (let i = 0; i < order.length && !cw; i++) cw = pick(order[(k + i) % order.length]);
  const c = cw ? [cw] : [];
  const l = LEVEL_WORDS.filter((w) => lv.includes(w.lvl) && !L[w.id]);
  const n = Object.keys(L).length;
  if (!c.length || !l.length) return c[0] || l[0];
  return n % 3 === 0 ? c[0] : l[0];
};
const dueWordIds = () => dueIds().filter((id) => id.startsWith('w:') && wordById(id.slice(2)));

export function viewDaily() {
  const d = store.get().daily;
  const done = learnedToday(); const goal = d.goal;
  const total = Object.keys(d.learned).length; const due = dueWordIds().length;
  const next = nextNewWord();
  const recent = Object.entries(d.learned).sort((a, b) => (a[1] < b[1] ? 1 : -1)).slice(0, 30).map(([id]) => wordById(id)).filter(Boolean);
  return `<section class="fade-in"><h1>${t('daily')}</h1><p class="muted">${t('daily_sub')}</p>
    <div class="card daily-hero"><div class="row" style="padding:0"><div class="grow"><div class="muted small">${t('new_today')}</div><div class="daily-count">${done} <span>/ ${goal}</span></div></div><div style="font-size:2.4rem">${done >= goal ? '🏆' : '🌱'}</div></div>
      ${bar(Math.min(100, (done / goal) * 100))}
      ${next ? `<a class="btn primary block" style="margin-top:14px" href="#/daily/learn">${done >= goal ? t('learn_more') : t('start_learning')} →</a>` : `<p class="muted">${t('all_learned')}</p>`}</div>
    <div class="grid grid-2" style="margin-top:12px">
      <a class="card tile" href="#/play/review" style="--tc:var(--c-listening)"><div class="ic">🔁</div><h3>${t('review')}</h3><div class="count">${due} ${t('review_due')}</div></a>
      <a class="card tile" href="#/flashcards" style="--tc:var(--c-vocab)"><div class="ic">🃏</div><h3>${t('flashcards')}</h3><div class="count">${t('all_cards')}</div></a>
    </div>
    <div class="card" style="margin-top:12px"><label class="lbl" style="margin-top:0">${t('daily_goal')}</label><div class="seg">${[5, 10, 15, 20].map((n) => `<button data-goal="${n}" class="${goal === n ? 'on' : ''}">${n}</button>`).join('')}</div>
      <label class="lbl">${t('word_levels')}</label><div class="seg">${['a2', 'b1', 'b2'].map((l) => `<button data-dlvl="${l}" class="${dailyLevels().includes(l) ? 'on' : ''}">${l.toUpperCase()} <span class="muted small">${WORDS.filter((w) => w.lvl === l).length}</span></button>`).join('')}</div></div>
    ${recent.length ? `<div class="section-title"><h2>${t('learned_words')} (${total})</h2></div><div class="chips">${recent.map((w) => `<a class="chip" href="#/daily/word/${encodeURIComponent(w.id)}">${esc(w.de)}</a>`).join('')}</div>` : ''}
  </section>`;
}

let moreUntil = 0;
export function viewLearn() {
  const done = learnedToday(); const goal = store.get().daily.goal;
  const w = nextNewWord();
  if (!w) return `<section class="fade-in"><div class="card empty"><div class="big">🎓</div>${t('all_learned')}</div></section>`;
  if (done >= Math.max(goal, moreUntil) && done > 0) {
    return `<section class="fade-in"><div class="card empty"><div class="big">🎉</div><h2>${t('goal_done')}</h2><p>${done} ${t('words')}</p>
      <div class="btn-row" style="justify-content:center"><button class="btn primary" data-more>${t('learn_more')}</button><a class="btn ghost" href="#/play/review">🔁 ${t('review')}</a></div></div></section>`;
  }
  return `<section class="fade-in"><div class="muted small" style="margin-bottom:8px">${t('new_today')}: ${done + 1} / ${Math.max(goal, moreUntil)}</div>
    ${wordHead(w)}${wordDetail(w)}
    <div class="sticky-cta"><button class="btn primary block" data-learned="${esc(w.id)}">${t('learned_next')}</button></div></section>`;
}

export function viewWord(id) {
  const w = wordById(id); if (!w) return notFound();
  return `<section class="fade-in">${wordHead(w)}${wordDetail(w)}</section>`;
}

export function clickDaily(e, render) {
  const { daily } = store.get();
  const learned = e.target.closest('[data-learned]');
  if (learned) { const id = learned.dataset.learned; daily.learned[id] = store.today(); addCard('w:' + id); store.touch(); store.save(); render(); window.scrollTo(0, 0); return true; }
  if (e.target.closest('[data-more]')) { moreUntil = learnedToday() + 5; render(); return true; }
  const lvl = e.target.closest('[data-dlvl]');
  if (lvl) {
    const on = new Set(dailyLevels()); const l = lvl.dataset.dlvl;
    if (!on.has(l)) on.add(l); else if (on.size > 1) on.delete(l);
    daily.levels = ['a2', 'b1', 'b2'].filter((x) => on.has(x)); store.save(); render(); return true;
  }
  const goal = e.target.closest('[data-goal]');
  if (!goal) return false;
  daily.goal = +goal.dataset.goal; store.save(); render();
  return true;
}
