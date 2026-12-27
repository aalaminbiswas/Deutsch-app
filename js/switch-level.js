// Changing "my level" (js/my-level.js): the switch in the settings, and the page that stands in place of a locked level.
import { store } from './store.js';
import { t, lang } from './i18n.js';
import { toast } from './ui.js';
import { icon } from './icons.js';
import { LEVEL_IDS, myLevel, openLevels, choiceOf, levelOf, isOpen } from './my-level.js';
import { ALL_LEVELS, LEVELS } from '../data/levels.js';
import { levelProgress } from './level-progress.js';
import { sheetsPassed } from './screens/cheats.js';

export const levelName = (choice) => (choice === 'all' ? t('all_levels') : choice.toUpperCase().replaceAll('+', ' + '));

// Which level an address belongs to, if that level is locked.
const WITH_LEVEL = ['level', 'unit', 'play', 'exam', 'cheats', 'pruefung', 'report', 'locked'];
export function lockedLevel([page, id, sec]) {
  if (page === 'level' && sec === 'vocab') return null; // words are open in every level
  const lvl = WITH_LEVEL.includes(page) ? levelOf(id) : null;
  return lvl && !isOpen(lvl) ? lvl : null;
}

// How far the locked levels are, in percent: written down before a level is locked, because its content is not loaded then.
const shares = () => Object.fromEntries([...LEVELS.map((lv) => [lv.id, levelProgress(lv).pct]), ...(isOpen('a1') ? [['a1', sheetsPassed('a1').reduce((a, b) => (a / b) * 100)]] : [])]);
export const savedShare = (lvl) => store.get().shares[lvl] || 0;

// On the live site every level has its own files (scripts/build.mjs). They are fetched before the change, so that it also
// works without internet afterwards; if that fails, everything stays as it is.
async function fetchLevel(choice) {
  if (!globalThis.levelPacks) return;
  await Promise.all(openLevels(choice).flatMap((id) => [`js/levels/${id}.json`, `js/levels/${id}-texts.json`]).map(async (file) => {
    const res = await fetch(file);
    if (!res.ok) throw new Error(`${file}: ${res.status}`);
    await res.json(); // a page instead of the file: no internet
  }));
}
// The service worker (sw.js) cannot read localStorage: this tells it which levels to keep for offline use.
export async function tellOffline(choice = myLevel) {
  try { await (await caches.open('my-level')).put('./my-level', new Response(choice)); } catch { /* no offline use here */ }
}

const DONE = 'level-changed';
let busy = false;
// Then the app starts again at the address `then`, with only these levels. `show`: the level that was just opened, shown first.
export async function switchLevel(choice, then = location.hash, show = null) {
  if (busy || choice === myLevel) return;
  busy = true;
  toast(t('level_loading').replace('{l}', levelName(choice)));
  try { await fetchLevel(choice); } catch { busy = false; toast(t('level_failed')); return; }
  Object.assign(store.get().shares, shares());
  if (show && show !== 'a1') store.get().game.level = show;
  store.setting('myLevel', choice);
  await tellOffline(choice);
  localStorage.removeItem('deutsch-app:heute'); // the start picture shows the plan of the other level
  sessionStorage.setItem(DONE, choice);
  history.replaceState(history.state, '', then || '#/');
  location.reload();
}
export function sayChanged() {
  const choice = sessionStorage.getItem(DONE); if (!choice) return;
  sessionStorage.removeItem(DONE);
  toast(t(choice === 'all' ? 'level_all_now' : 'level_now').replace('{l}', levelName(choice)));
}

// ---------- in place of a locked level ----------
const nameOf = (lvl) => ALL_LEVELS.find((l) => l.id === lvl)?.name || lvl.toUpperCase();
export function viewLocked(lvl, then = '') {
  const kept = savedShare(lvl); const name = nameOf(lvl);
  const go = (choice, label, cls) => `<button class="btn ${cls} block" data-my-level="${choice}" data-show="${lvl}" data-then="${then}">${label}</button>`;
  const both = choiceOf([...openLevels(), lvl]);
  return `<section class="fade-in"><div class="card empty locked-level"><div class="big">${icon('lock')}</div><h1>${t('level_locked').replace('{l}', name)}</h1>
    <p>${t('level_locked_info').replace('{now}', levelName(myLevel))}</p>
    ${kept ? `<p><b>${t('level_kept').replace('{l}', name).replace('{n}', Math.round(kept).toLocaleString(lang() === 'bn' ? 'bn' : 'en'))}</b></p>` : ''}
    ${go(both, t('level_open_too').replace('{l}', name).replace('{all}', levelName(both)), 'game')}${lvl === 'a1' ? '' : go(lvl, t('level_open_only').replace('{l}', name), 'ghost')}${both === 'all' ? '' : go('all', t('level_open_all'), 'ghost')}
    ${lvl === 'a1' ? '' : `<a class="btn ghost block" href="#/level/${lvl}/vocab">${icon('cards')} ${t('level_words_open').replace('{l}', name)}</a>`}</div></section>`;
}
// ---------- in the settings: every level on or off; the change is made with the button below ----------
const switchButton = (ids) => {
  const lessons = ids.some((id) => id !== 'a1'); const choice = lessons ? choiceOf(ids) : myLevel;
  if (!lessons) return `<p class="small">${t('level_need_one')}</p>`;
  return choice === myLevel ? '' : `<button class="btn game block" data-my-level="${choice}">${t('level_apply').replace('{l}', levelName(choice))}</button>`;
};
export const levelSwitches = () => `<div class="level-switches">${LEVEL_IDS.map((id) => `<button role="switch" aria-checked="${isOpen(id)}" data-level-switch="${id}"><b>${id.toUpperCase()}</b><span>${t(isOpen(id) ? 'on' : 'off')}</span></button>`).join('')}</div><div data-level-go></div>`;
function flip(b) {
  const on = b.getAttribute('aria-checked') !== 'true';
  b.setAttribute('aria-checked', on); b.querySelector('span').textContent = t(on ? 'on' : 'off');
  const ids = [...b.parentElement.querySelectorAll('[aria-checked="true"]')].map((x) => x.dataset.levelSwitch);
  b.parentElement.nextElementSibling.innerHTML = switchButton(ids);
}

// The buttons for A2, B1 and B2 on a page. A locked one shows a lock and leads to the page above; `then` is where to go after opening it.
export const levelButtons = (current, attribute, then) => ALL_LEVELS.map(({ id, name }) => (isOpen(id)
  ? `<button data-${attribute}="${id}" class="${id === current ? 'on' : ''}">${name}</button>`
  : `<button class="shut" data-locked="${id}/${then}" aria-label="${t('level_locked').replace('{l}', name)}">${icon('lock')}${name}</button>`)).join('');

export function clickLevel(e) {
  const shut = e.target.closest('[data-locked]');
  if (shut) { location.hash = `#/locked/${shut.dataset.locked}`; return true; }
  const flipped = e.target.closest('[data-level-switch]');
  if (flipped) { flip(flipped); return true; }
  const b = e.target.closest('[data-my-level]');
  if (!b) return false;
  switchLevel(b.dataset.myLevel, b.dataset.then || location.hash, b.dataset.show);
  return true;
}
