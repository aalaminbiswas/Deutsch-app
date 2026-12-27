// The word tab: the garden of learned words, the next round of cards, own words, and the settings for new words.
import { store } from '../store.js';
import { t } from '../i18n.js';
import { addCustom } from '../srs.js';
import { WORDS, wordById } from '../../data/words/index.js';
import { STAGES, garden, dueWords, newWords, learnedToday, dailyLevels } from '../game/round.js';
import { esc, bar, notFound, toast } from '../ui.js';
import { wordHead, wordDetail } from './word.js';
import { icon } from '../icons.js';
import { landscape, tile } from '../art.js';
import { talkingCouple } from '../couple.js';
import { onlyLevel } from '../my-level.js';

const ROWS = [[2, 6], [1, 8], [0, 9]]; // stage and most plants per row, the flowers at the back
const settings = () => {
  const { goal } = store.get().daily;
  return `<details class="card word-settings"><summary>${t('word_settings')}</summary>
    <label class="lbl">${t('daily_goal')}</label><div class="seg">${[5, 10, 15, 20].map((n) => `<button data-goal="${n}" class="${goal === n ? 'on' : ''}">${n}</button>`).join('')}</div>
    <label class="lbl">${t('word_levels')}</label>${onlyLevel ? `<p class="muted small">${t('word_levels_only').replace('{l}', onlyLevel.toUpperCase())}</p>` : `<div class="seg">${['a2', 'b1', 'b2'].map((l) => `<button data-dlvl="${l}" class="${dailyLevels().includes(l) ? 'on' : ''}">${l.toUpperCase()} <span class="muted small">${WORDS.filter((w) => w.lvl === l).length}</span></button>`).join('')}</div>`}</details>`;
};
const link = (href, pic, colour, title, sub) => `<a class="card row word-link" href="${href}">${tile(pic, colour)}<div class="grow"><div class="title">${title}</div><div class="sub">${sub}</div></div><span class="chev">${icon('chev')}</span></a>`;

export function viewDaily() {
  const { goal } = store.get().daily;
  const done = learnedToday();
  const beds = garden(); const total = beds.flat().length;
  const due = dueWords().length;
  const more = due || newWords(1).length;
  const own = store.get().srs.custom.length;
  return `<section class="fade-in words-home"><h1>${t('garden')}</h1>
    <a class="garden${total ? '' : ' empty-bed'}" href="#/daily/garden" aria-label="${t('garden_all')}">${landscape('garten', 'garden-pic')}${total ? '' : talkingCouple('small')}
      ${total ? `<div class="plants" aria-hidden="true">${ROWS.map(([stage, n]) => `<div class="bed bed-${stage}">${beds[stage].slice(0, n).map(() => `<span>${STAGES[stage]}</span>`).join('')}</div>`).join('')}</div>` : `<p>${t('garden_empty')}</p>`}</a>
    <div class="garden-counts">${STAGES.map((plant, i) => `<div>${plant}<b>${beds[i].length}</b><span>${t(`stage_${i}`)}</span></div>`).join('')}</div>
    <div class="card round-card"><div class="row" style="padding:0"><div class="grow"><b>${t('new_today')}: ${done} / ${goal}</b><div class="muted small">${due ? t('round_due').replace('{n}', due) : t('round_no_due')}</div></div>${tile(done >= goal ? 'trophy' : 'cards', done >= goal ? 'teal' : 'berry')}</div>
      ${bar(Math.min(100, (done / goal) * 100))}
      ${more ? `<a class="btn game block" href="#/play/words">${icon('play')} ${t('round_start')}</a><div class="muted small round-note">${t('round_info')}</div>` : `<p class="muted">${t('all_learned')}</p>`}</div>
    ${link('#/daily/garden', 'tree', 'teal', t('garden_all'), `${total} ${t('words')}`)}
    ${link('#/daily/own', 'pen', 'vio', t('add_word'), own ? `${own} ${t('words')}` : t('own_words_sub'))}
    ${settings()}</section>`;
}

const chip = (w) => (w.card.startsWith('u:') ? `<span class="chip" lang="de">${esc(w.head)}</span>` : `<a class="chip" lang="de" href="#/daily/word/${encodeURIComponent(w.id)}">${esc(w.head)}</a>`);
export function viewGarden() {
  const beds = garden();
  return `<section class="fade-in"><h1>${t('garden_all')}</h1><p class="muted">${t('garden_info')}</p>
    ${[2, 1, 0].map((s) => `<h2>${STAGES[s]} ${t(`stage_${s}`)} (${beds[s].length})</h2>${beds[s].length ? `<div class="chips">${beds[s].map((w) => chip(w)).join('')}</div>` : `<p class="muted small">${t(`stage_${s}_none`)}</p>`}`).join('')}</section>`;
}

export function viewOwn() {
  const { custom } = store.get().srs;
  return `<section class="fade-in"><h1>${t('add_word')}</h1>
    <form class="card" id="addWord"><label class="lbl" for="own-de">Deutsch</label><input class="input" id="own-de" name="de" required lang="de" autocapitalize="off" placeholder="z. B. die Erfahrung, -en">
      <label class="lbl" for="own-meaning">${t('meaning')}</label><input class="input" id="own-meaning" name="meaning" required>
      <label class="lbl" for="own-ex">${t('own_example')}</label><input class="input" id="own-ex" name="ex" lang="de">
      <div class="btn-row"><button class="btn primary block">${t('save')}</button></div></form>
    ${custom.length ? `<h2 style="margin-top:20px">${t('own_words')} (${custom.length})</h2><div class="list">${[...custom].reverse().map((c) => `<div class="card word-row"><div class="grow"><div class="w" lang="de">${esc(c.de)}</div><div class="m">${esc(c.meaning)}</div></div></div>`).join('')}</div>` : ''}</section>`;
}
export function bindOwn(root, render) {
  const form = root.querySelector('#addWord');
  form.onsubmit = (e) => {
    e.preventDefault();
    const data = new FormData(form); const get = (k) => data.get(k).trim();
    if (!get('de') || !get('meaning')) return;
    addCustom({ de: get('de'), meaning: get('meaning'), ex: get('ex') });
    toast(t('added')); render();
  };
}

export function viewWord(id) {
  const w = wordById(id); if (!w) return notFound();
  return `<section class="fade-in">${wordHead(w)}${wordDetail(w)}</section>`;
}

export function clickDaily(e, render) {
  const { daily } = store.get();
  const redraw = () => { store.save(); render(); document.querySelector('.word-settings').open = true; };
  const lvl = e.target.closest('[data-dlvl]');
  if (lvl) {
    const on = new Set(dailyLevels()); const l = lvl.dataset.dlvl;
    if (!on.has(l)) on.add(l); else if (on.size > 1) on.delete(l);
    daily.levels = ['a2', 'b1', 'b2'].filter((x) => on.has(x)); redraw(); return true;
  }
  const goal = e.target.closest('[data-goal]');
  if (!goal) return false;
  daily.goal = +goal.dataset.goal; redraw();
  return true;
}
