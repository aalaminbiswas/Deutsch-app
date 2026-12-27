// Changing "my level" (js/my-level.js): the switch in the settings, and the page that stands in place of a locked level.
import { store } from './store.js';
import { t, lang } from './i18n.js';
import { toast } from './ui.js';
import { icon } from './icons.js';
import { myLevel, onlyLevel, openLevels, levelOf, isOpen } from './my-level.js';
import { ALL_LEVELS, LEVELS } from '../data/levels.js';
import { levelProgress } from './level-progress.js';
import { sheetsPassed } from './screens/cheats.js';

export const levelName = (choice) => (choice === 'all' ? t('all_levels') : choice.toUpperCase());

// Which level an address belongs to, if that level is locked.
const WITH_LEVEL = ['level', 'unit', 'play', 'exam', 'cheats', 'pruefung', 'report', 'locked'];
export function lockedLevel([page, id]) {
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
// Then the app starts again at the address `then`, with only this level.
export async function switchLevel(choice, then = location.hash) {
  if (busy || choice === myLevel) return;
  busy = true;
  toast(t('level_loading').replace('{l}', levelName(choice)));
  try { await fetchLevel(choice); } catch { busy = false; toast(t('level_failed')); return; }
  Object.assign(store.get().shares, shares());
  if (choice !== 'all') store.get().game.level = choice;
  store.setting('myLevel', choice);
  await tellOffline(choice);
  localStorage.removeItem('deutsch-app:heute'); // the start picture shows the plan of the other level
  sessionStorage.setItem(DONE, choice);
  history.replaceState(null, '', then || '#/');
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
  const kept = savedShare(lvl);
  const go = (choice, label, cls) => `<button class="btn ${cls} block" data-my-level="${choice}" data-then="${then}">${label}</button>`;
  const alone = lvl !== 'a1';
  return `<section class="fade-in"><div class="card empty locked-level"><div class="big">${icon('lock')}</div><h1>${t('level_locked').replace('{l}', nameOf(lvl))}</h1>
    <p>${t(alone ? 'level_locked_info' : 'level_locked_a1').replaceAll('{l}', nameOf(lvl)).replaceAll('{now}', nameOf(onlyLevel))}</p>
    ${kept ? `<p><b>${t('level_kept').replace('{l}', nameOf(lvl)).replace('{n}', Math.round(kept).toLocaleString(lang() === 'bn' ? 'bn' : 'en'))}</b></p>` : ''}
    ${alone ? go(lvl, t('level_open').replace('{l}', nameOf(lvl)), 'game') : ''}${go('all', t('level_open_all'), alone ? 'ghost' : 'game')}</div></section>`;
}
// The buttons for A2, B1 and B2 on a page. A locked one shows a lock and leads to the page above; `then` is where to go after opening it.
export const levelButtons = (current, attribute, then) => ALL_LEVELS.map(({ id, name }) => (isOpen(id)
  ? `<button data-${attribute}="${id}" class="${id === current ? 'on' : ''}">${name}</button>`
  : `<button class="shut" data-locked="${id}/${then}" aria-label="${t('level_locked').replace('{l}', name)}">${icon('lock')}${name}</button>`)).join('');

export function clickLevel(e) {
  const shut = e.target.closest('[data-locked]');
  if (shut) { location.hash = `#/locked/${shut.dataset.locked}`; return true; }
  const b = e.target.closest('[data-my-level]');
  if (!b) return false;
  switchLevel(b.dataset.myLevel, b.dataset.then || location.hash);
  return true;
}
