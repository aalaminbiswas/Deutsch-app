// The learning path, and the guide page of a unit.
import { store } from '../store.js';
import { t, L, lang } from '../i18n.js';
import { esc, say, bar, artClass } from '../ui.js';
import { unitsOf, unitById } from './units.js';
import { stepState, stepResult, unitOpen, unitPassed, allUnitsOpen, currentStep, xpToday, gameLevel, setGameLevel } from './progress.js';

const ICON = {
  words: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6"/>',
  listen: '<path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2-1h1v7H6a2 2 0 0 1-2-2zM20 14a2 2 0 0 0-2-1h-1v7h1a2 2 0 0 0 2-2z"/>',
  read: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>',
  phone: '<path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/>',
  chat: '<path d="M4 5h16v11H11l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  story: '<path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"/>',
  grammar: '<path d="M4 6h7v5H4zM13 13h7v5h-7zM13 6h7v5h-7zM4 13h7v5H4z"/>',
  drill: '<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4M12 20h8"/>',
  hear: '<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-5 2"/><path d="M10 10a2 2 0 0 1 4 0c0 1-1 1.5-1.5 2.5"/>',
  say: '<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6"/>',
  live: '<path d="M3 5h10v7H8l-3 3v-3H3z"/><path d="M16 9h5v7h-2v3l-3-3h-5v-1"/><path d="M6 8.5h4"/>',
  talk: '<path d="M4 5h11v8H9l-3 3v-3H4z"/><path d="M18 9h2v8h-2v3l-3-3h-4"/>',
  boss: '<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3 5M17 6h3c0 3-1 5-3 5M12 14v4M8 20h8"/>',
  lock: '<path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;
export const stepTitle = (unit, step) => {
  const base = t('step_' + step.kind);
  if (step.kind === 'words') return `${base} ${step.key.slice(1)}`;
  if (step.talk) return `${base}: ${L(step.talk.title)}`;
  if (step.scene) return L(step.scene.title);
  if (step.kind === 'grammar' || step.kind === 'drill') return `${base}: ${step.topic.de}`;
  return base;
};
export const unitLabel = (unit) => (unit.side ? t('side_story') : `${t('unit')} ${unit.n}`);
const stars = (n) => `<span class="stars" aria-label="${n}/3">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;

// Horizontal offset of the nodes, so the path winds from side to side.
const BEND = [0, 34, 52, 34, 0, -34, -52, -34];

function nodeHTML(unit, step, i, here) {
  const state = stepState(unit, step);
  const res = stepResult(unit, step);
  return `<li class="node-row" style="--x:${BEND[i % BEND.length]}px">
    <button class="node ${step.kind} ${state} ${here ? 'here' : ''}" data-node="${unit.id}/${step.key}" aria-label="${esc(stepTitle(unit, step))}">
      ${here ? `<span class="node-flag">${t('start')}</span>` : ''}${icon(state === 'locked' ? 'lock' : step.kind)}</button>
    ${res ? stars(res.stars) : ''}</li>`;
}

export function viewPath() {
  const lvl = gameLevel();
  const cur = currentStep(lvl);
  const units = unitsOf(lvl);
  const passed = units.filter(unitPassed).length;
  let i = 0;
  return `<section class="path lv-${lvl}">
    <div class="path-top">
      <div class="seg lvl-seg">${['a2', 'b1', 'b2'].map((l) => `<button data-glvl="${l}" class="${l === lvl ? 'on' : ''}">${l.toUpperCase()}</button>`).join('')}</div>
      <div class="path-stats"><span title="${t('streak')}">🔥 ${store.streakNow()}</span><span title="XP">⚡ ${xpToday()} XP</span></div>
      ${bar((passed / units.length) * 100, 'lvl-' + lvl)}
    </div>
    ${cur ? '' : `<div class="card empty">${t('level_done')}</div>`}
    ${units.map((u) => `<div class="unit ${unitOpen(u) ? '' : 'locked'} ${unitPassed(u) ? 'passed' : ''}">
      <a class="unit-head" href="#/unit/${u.id}"><div class="grow"><div class="unit-no">${unitLabel(u)}${u.side ? '' : ` / ${u.of}`}${unitPassed(u) ? ' ✓' : ''}</div><div class="unit-title">${esc(u.de)}</div><div class="unit-sub">${esc(L(u.story ? u.story.title : u.title))}</div></div><span class="unit-guide">${t('guide')}</span></a>
      <ol class="nodes">${u.steps.map((s) => nodeHTML(u, s, i++, cur && cur.unit === u && cur.step === s)).join('')}</ol></div>`).join('')}
  </section>
  <div class="sheet" id="stepSheet" hidden></div>`;
}

// For a chapter that is started before the one ahead of it: what happened there. Its own first scene goes on from here.
function storySoFar(unit) {
  const before = unitsOf(unit.lvl).slice(0, unit.place).reverse().find((u) => !u.side);
  if (unit.side || !before?.story || unitPassed(before)) return '';
  const [, bn, en] = before.story.scenes[0].recap || [];
  return `<p class="muted small"><b>${t('story_so_far')}:</b> ${esc(L(bn ? { bn, en } : before.story.about))}</p>`;
}

function openSheet(root, unit, step) {
  const state = stepState(unit, step);
  const sheet = root.querySelector('#stepSheet');
  const words = step.words ? step.words.map((w) => w.head).join(' · ') : '';
  const about = state === 'locked' ? t(unitOpen(unit) ? 'locked_step' : 'locked_unit') : step.kind === 'boss' ? t(allUnitsOpen() ? 'boss_info_open' : 'boss_info') : step.kind === 'drill' ? t('drill_info') : ['hear', 'say'].includes(step.kind) ? t(`${step.kind}_info`) : step.kind === 'live' ? L(step.talk.about) : step.kind === 'talk' ? L(step.dialog.title) : step.scene?.where ? L(step.scene.where) : words;
  sheet.className = `sheet lv-${unit.lvl}`;
  sheet.innerHTML = `<div class="sheet-body"><div class="muted small">${unitLabel(unit)} · ${esc(unit.de)}</div><h2>${esc(stepTitle(unit, step))}</h2>${step.first && state !== 'locked' ? `${storySoFar(unit)}<p>${esc(L(unit.story.about))}</p>` : ''}<p>${esc(about)}</p>
    ${state === 'locked' ? `<button class="btn ghost block" data-close>OK</button>` : `<a class="btn game block" href="#/play/${unit.id}/${step.key}">${state === 'done' ? t('play_again') : t('start')}</a>`}</div>`;
  sheet.hidden = false;
}

export function bindPath(root, rerender) {
  root.querySelector('.node.here')?.scrollIntoView({ block: 'center' });
  root.querySelector('.path').addEventListener('click', (e) => {
    const l = e.target.closest('[data-glvl]');
    if (l) { setGameLevel(l.dataset.glvl); rerender(); return; }
    const n = e.target.closest('[data-node]');
    if (!n) return;
    const [uid, key] = n.dataset.node.split('/');
    const unit = unitById(uid);
    openSheet(root, unit, unit.steps.find((s) => s.key === key));
  });
  root.querySelector('#stepSheet').addEventListener('click', (e) => { if (e.target.id === 'stepSheet' || e.target.closest('[data-close]')) e.currentTarget.hidden = true; });
}

export function viewUnit(id) {
  const u = unitById(id);
  if (!u) return `<div class="card empty">404</div>`;
  const tr = (x) => (lang() === 'bn' ? x.bn : x.en);
  return `<section class="fade-in lesson lv-${u.lvl}"><div class="muted small">${u.lvl.toUpperCase()} · ${unitLabel(u)}</div><h1>${esc(u.de)}</h1><p class="muted">${esc(L(u.title))}</p>
    ${u.story ? `<div class="card" style="margin-bottom:12px"><h2>${esc(L(u.story.title))}</h2><p style="margin:0">${esc(L(u.story.about))}</p></div>` : ''}
    ${u.topics.map((g) => `<a class="card row" style="margin-bottom:10px" href="#/level/${u.lvl}/grammar/${g.id}"><div class="grow"><div class="title">${esc(g.de)}</div><div class="sub">${t('grammar')} · ${esc(L(g.title))}</div></div><span class="chev">›</span></a>`).join('')}
    ${u.phrases ? `<h2>${t('redemittel')}</h2><div class="card">${u.phrases.phrases.map((p) => `<div class="ex-line">${say(p[0].replace(/…/g, ''))}<div><div class="de">${esc(p[0])}</div><div class="tr">${esc(lang() === 'bn' ? p[2] : p[1])}</div></div></div>`).join('')}</div>` : ''}
    <h2>${t('vocab')}</h2><div class="list">${u.words.map((w) => `<div class="card word-row">${say(w.head)}<div class="grow"><div class="w ${artClass(w.de)}">${esc(w.de)}</div><div class="m">${esc(tr(w))}</div></div></div>`).join('')}</div></section>`;
}
