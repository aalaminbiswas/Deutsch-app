// The learning path, and the guide page of a unit.
import { t, L, lang } from '../i18n.js';
import { esc, say, artClass } from '../ui.js';
import { levelLine } from '../level-progress.js';
import { unitsOf, unitById } from './units.js';
import { stepState, stepResult, unitOpen, unitPassed, allUnitsOpen, currentStep, gameLevel, setGameLevel } from './progress.js';
import { icon } from '../icons.js';
import { img, unitArt } from '../art.js';

// Each kind of step has its own line icon.
const STEP_ICON = { words: 'words', listen: 'ear', read: 'speaker', phone: 'phone', chat: 'chat', story: 'book', grammar: 'grammar', drill: 'drill', hear: 'ear', say: 'mic', live: 'group', talk: 'talk', boss: 'trophy' };
export const stepTitle = (unit, step) => {
  const base = t('step_' + step.kind);
  if (step.kind === 'words') return `${base} ${step.key.slice(1)}`;
  if (step.talk) return `${base}: ${L(step.talk.title)}`;
  if (step.scene) return L(step.scene.title);
  if (step.kind === 'grammar' || step.kind === 'drill') return `${base}: ${step.topic.de}`;
  return base;
};
export const unitLabel = (unit) => (unit.side ? t('side_story') : `${t('unit')} ${unit.n}`);
const stars = (n) => `<span class="stars" aria-label="${n}/3">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}">${icon('star')}</i>`).join('')}</span>`;

function stepHTML(unit, step, here) {
  const state = stepState(unit, step);
  const res = stepResult(unit, step);
  return `<li><button class="step ${state} ${here ? 'here' : ''}" data-node="${unit.id}/${step.key}"><span class="step-dot">${icon(state === 'done' ? 'check' : state === 'locked' ? 'lock' : STEP_ICON[step.kind])}</span>
    <span class="grow">${esc(stepTitle(unit, step))}</span>${res ? stars(res.stars) : here ? `<span class="step-go">${t('start')}</span>` : ''}</button></li>`;
}

const doneSteps = (u) => u.steps.filter((s) => stepState(u, s) === 'done').length;
const segments = (u, here) => `<div class="unit-segs" aria-hidden="true">${u.steps.map((s) => `<i class="${stepState(u, s) === 'done' ? 'done' : s === here ? 'now' : ''}"></i>`).join('')}</div>`;

// The unit being learned is a big picture; the others are one line each. A tap opens the steps of a unit.
function unitHTML(u, cur) {
  const now = cur?.unit === u;
  const title = esc(L(u.story ? u.story.title : u.title)); const passed = unitPassed(u);
  const label = `${unitLabel(u)}${now && !u.side ? ` / ${u.of}` : ''} · <span lang="de">${esc(u.de)}</span>`;
  const play = now ? `<a class="unit-play" href="#/play/${u.id}/${cur.step.key}" aria-label="${t('start')}">${icon('play')}</a>` : '';
  return `<div class="unit ${now ? 'now open' : ''} ${unitOpen(u) ? '' : 'locked'} ${passed ? 'passed' : ''}" data-unit="${u.id}">
    <div class="unit-head"><button class="unit-tap" data-open aria-expanded="${now}"><span class="unit-art">${img(unitArt(u.id))}</span>
      <span class="unit-text"><span class="unit-no">${label}</span><b class="unit-title">${title}</b>${now ? '' : `<span class="unit-count">${passed ? icon('check') : ''}${doneSteps(u)}/${u.steps.length}</span>`}</span>
      <span class="unit-more">${icon('down')}</span></button>${play}${now ? segments(u, cur.step) : ''}</div>
    <div class="unit-body"><ol class="steps">${u.steps.map((s) => stepHTML(u, s, now && cur.step === s)).join('')}</ol><a class="unit-guide" href="#/unit/${u.id}">${icon('words')} ${t('guide')}</a></div></div>`;
}

export function viewPath() {
  const lvl = gameLevel();
  const cur = currentStep(lvl);
  return `<section class="path lv-${lvl}">
    <div class="path-top"><h1>${t('path_title')}</h1>
      <div class="seg lvl-seg">${['a2', 'b1', 'b2'].map((l) => `<button data-glvl="${l}" class="${l === lvl ? 'on' : ''}">${l.toUpperCase()}</button>`).join('')}</div>
      ${levelLine(lvl)}
    </div>
    <div class="path-list">${cur ? '' : `<div class="card empty">${img('cup', 'big-art')}<div>${t('level_done')}</div></div>`}
      ${unitsOf(lvl).map((u) => unitHTML(u, cur)).join('')}</div>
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
  root.querySelector('.unit.now')?.scrollIntoView({ block: 'start' });
  root.querySelector('.path').addEventListener('click', (e) => {
    const l = e.target.closest('[data-glvl]');
    if (l) { setGameLevel(l.dataset.glvl); rerender(); return; }
    const head = e.target.closest('[data-open]');
    if (head) { head.setAttribute('aria-expanded', head.closest('.unit').classList.toggle('open')); return; }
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
  return `<section class="fade-in lesson lv-${u.lvl}">${img(unitArt(u.id), 'unit-head-pic')}<div class="muted small">${u.lvl.toUpperCase()} · ${unitLabel(u)}</div><h1>${esc(u.de)}</h1><p class="muted">${esc(L(u.title))}</p>
    ${u.story ? `<div class="card" style="margin-bottom:12px"><h2>${esc(L(u.story.title))}</h2><p style="margin:0">${esc(L(u.story.about))}</p></div>` : ''}
    ${u.topics.map((g) => `<a class="card row" style="margin-bottom:10px" href="#/level/${u.lvl}/grammar/${g.id}"><div class="grow"><div class="title">${esc(g.de)}</div><div class="sub">${t('grammar')} · ${esc(L(g.title))}</div></div><span class="chev">${icon('chev')}</span></a>`).join('')}
    ${u.phrases ? `<h2>${t('redemittel')}</h2><div class="card">${u.phrases.phrases.map((p) => `<div class="ex-line">${say(p[0].replace(/…/g, ''))}<div><div class="de">${esc(p[0])}</div><div class="tr">${esc(lang() === 'bn' ? p[2] : p[1])}</div></div></div>`).join('')}</div>` : ''}
    <h2>${t('vocab')}</h2><div class="list">${u.words.map((w) => `<div class="card word-row">${say(w.head)}<div class="grow"><div class="w ${artClass(w.de)}">${esc(w.de)}</div><div class="m">${esc(tr(w))}</div></div></div>`).join('')}</div></section>`;
}
