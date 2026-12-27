// The learning path, and the guide page of a unit.
import { t, L, lang } from '../i18n.js';
import { esc, say, artClass } from '../ui.js';
import { levelLine } from '../level-progress.js';
import { unitsOf, unitById } from './units.js';
import { stepState, stepResult, unitOpen, unitPassed, allUnitsOpen, currentStep, gameLevel, setGameLevel } from './progress.js';
import { pausedAt } from './paused.js';
import { icon } from '../icons.js';
import { banner, unitIcon } from '../art.js';
import { couple } from '../couple.js';
import { simple } from '../look.js';
import { mapSVG, mapHeight, stopAt, riversOf, BOAT, GONDOLA, cars } from './map.js';
import { startTraffic } from './traffic.js';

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

const pausedStep = (unit, step) => pausedAt(`${unit.id}/${step.key}`);

function stepHTML(unit, step, here) {
  const state = stepState(unit, step);
  const res = stepResult(unit, step); const half = pausedStep(unit, step);
  return `<li><button class="step ${state} ${here ? 'here' : ''}" data-node="${unit.id}/${step.key}"><span class="step-dot">${icon(state === 'done' ? 'check' : state === 'locked' ? 'lock' : STEP_ICON[step.kind])}</span>
    <span class="grow">${esc(stepTitle(unit, step))}</span>${half ? `<span class="step-half">${Math.round(half.share * 100)}%</span>` : ''}${res ? stars(res.stars) : here ? `<span class="step-go">${t(half ? 'continue' : 'start')}</span>` : ''}</button></li>`;
}

const doneSteps = (u) => u.steps.filter((s) => stepState(u, s) === 'done').length;

// One stop on the map: a big button with a ring that fills up with the steps, and the name beside it.
function stopHTML(u, i, all, cur) {
  const { x, y } = stopAt(i, all.length); const height = mapHeight(all.length);
  const now = cur?.unit === u; const passed = unitPassed(u); const open = unitOpen(u);
  const done = doneSteps(u);
  const state = passed ? 'passed' : now ? 'now' : open ? 'open' : 'locked';
  return `<button class="stop ${state} ${u.side ? 'side' : ''} ${x < 200 ? 'left' : 'right'}" style="left:${x / 4}%;top:${(y / height) * 100}%;--done:${Math.round((done / u.steps.length) * 100)}" data-unit="${u.id}">
    <span class="stop-dot">${icon(passed ? 'check' : open ? unitIcon(u.id) : 'lock')}</span><span class="stop-name">${esc(unitName(u))}</span></button>`;
}
const unitName = (u) => L(u.story ? u.story.title : u.title);

// Where the couple stands: beside the stop, on the side with more room.
const besideStop = (i, n) => { const { x, y } = stopAt(i, n); return { x: x + (x > 200 ? -88 : 88), y: y + 14 }; };
const placeCouple = (at, n) => `left:${at.x / 4}%;top:${(at.y / mapHeight(n)) * 100}%`;

// The simple look: the same units one below the other, without the map.
function unitRow(u, cur) {
  const state = unitPassed(u) ? 'passed' : cur?.unit === u ? 'now' : unitOpen(u) ? 'open' : 'locked'; const done = doneSteps(u);
  return `<button class="unit-row ${state}" data-unit="${u.id}"><span class="unit-mark">${icon(state === 'passed' ? 'check' : state === 'locked' ? 'lock' : unitIcon(u.id))}</span>
    <span class="grow"><b>${esc(unitName(u))}</b><span class="muted small">${unitLabel(u)} · <span lang="de">${esc(u.de)}</span></span></span><span class="muted small">${done}/${u.steps.length}</span></button>`;
}

export function viewPath() {
  const lvl = gameLevel();
  const cur = currentStep(lvl);
  const all = unitsOf(lvl); const n = all.length;
  const here = cur ? all.indexOf(cur.unit) : n - 1;
  // One boat is enough: on the river nearest to the learner.
  const y = stopAt(here, n).y; const river = riversOf(n).sort((a, b) => Math.abs(a - y) - Math.abs(b - y))[0];
  return `<section class="path lv-${lvl}">
    <div class="path-top"><h1>${t('path_title')}</h1>
      <div class="seg lvl-seg">${['a2', 'b1', 'b2'].map((l) => `<button data-glvl="${l}" class="${l === lvl ? 'on' : ''}">${l.toUpperCase()}</button>`).join('')}</div>
      ${levelLine(lvl)}
    </div>
    ${simple() ? `<div class="unit-list">${cur ? '' : `<p>${t('level_done')}</p>`}${all.map((u) => unitRow(u, cur)).join('')}</div>` : `<div class="map" style="aspect-ratio:400/${mapHeight(n)}">${mapSVG(n)}${cur ? '' : `<div class="map-done">${t('level_done')}</div>`}
      ${river ? `<div class="boat" style="top:${(river / mapHeight(n)) * 100}%">${BOAT}</div>` : ''}
      ${cars(n).map(([ax, ay, bx, by], i) => `<div class="gondola" style="left:${ax / 4}%;top:${(ay / mapHeight(n)) * 100}%;--dx:${(bx - ax) / 4};--dy:${(by - ay) / 4};animation-delay:${i % 2 * -4}s">${GONDOLA}</div>`).join('')}
      ${all.map((u, i) => stopHTML(u, i, all, cur)).join('')}
      <div class="map-couple couple-box" data-at="${here}" style="${placeCouple(besideStop(here, n), n)}" aria-hidden="true"><div class="couple-talk"></div>${couple('still', 'data-play')}</div></div>`}
  </section>
  <div class="sheet" id="stepSheet" hidden></div>`;
}

// The steps of a unit come up from below. The step that is next has its own big button.
function openUnit(root, unit) {
  const cur = currentStep(unit.lvl);
  const next = cur?.unit === unit ? cur.step : unit.steps.find((s) => stepState(unit, s) !== 'done' && stepState(unit, s) !== 'locked');
  const sheet = root.querySelector('#stepSheet');
  sheet.className = `sheet lv-${unit.lvl}`;
  sheet.innerHTML = `<div class="sheet-body unit-sheet" role="dialog" aria-label="${esc(unitName(unit))}"><div class="unit-top"><div class="grow"><div class="muted small">${unitLabel(unit)}${unit.side ? '' : ` / ${unit.of}`} · <span lang="de">${esc(unit.de)}</span></div><h2>${esc(unitName(unit))}</h2></div><button class="icon-btn" data-close aria-label="${t('go_back')}">${icon('x')}</button></div>
    <ol class="steps">${unit.steps.map((s) => stepHTML(unit, s, s === next)).join('')}</ol>
    <div class="unit-foot">${next ? `<a class="btn game block" href="#/play/${unit.id}/${next.key}">${icon('play')} ${t(pausedStep(unit, next) ? 'continue' : 'start')}</a>` : ''}<a class="btn block" href="#/unit/${unit.id}">${icon('words')} ${t('guide')}</a></div></div>`;
  sheet.hidden = false;
  const here = sheet.querySelector('.step.here'); const list = sheet.querySelector('.steps');
  if (here) list.scrollTop = here.offsetTop - list.clientHeight / 2;
}

// For a chapter that is started before the one ahead of it: what happened there. Its own first scene goes on from here.
function storySoFar(unit) {
  const before = unitsOf(unit.lvl).slice(0, unit.place).reverse().find((u) => !u.side);
  if (unit.side || !before?.story || unitPassed(before)) return '';
  const [, bn, en] = before.story.scenes[0].recap || [];
  return `<p class="muted small"><b>${t('story_so_far')}:</b> ${esc(L(bn ? { bn, en } : before.story.about))}</p>`;
}

function openSheet(root, unit, step) {
  const state = stepState(unit, step); const half = pausedStep(unit, step);
  const sheet = root.querySelector('#stepSheet');
  const words = step.words ? step.words.map((w) => w.head).join(' · ') : '';
  const about = state === 'locked' ? t(unitOpen(unit) ? 'locked_step' : 'locked_unit') : step.kind === 'boss' ? t(allUnitsOpen() ? 'boss_info_open' : 'boss_info') : step.kind === 'drill' ? t('drill_info') : ['hear', 'say'].includes(step.kind) ? t(`${step.kind}_info`) : step.kind === 'live' ? L(step.talk.about) : step.kind === 'talk' ? L(step.dialog.title) : step.scene?.where ? L(step.scene.where) : words;
  sheet.className = `sheet lv-${unit.lvl}`;
  sheet.innerHTML = `<div class="sheet-body"><div class="muted small">${unitLabel(unit)} · ${esc(unit.de)}</div><h2>${esc(stepTitle(unit, step))}</h2>${step.first && state !== 'locked' ? `${storySoFar(unit)}<p>${esc(L(unit.story.about))}</p>` : ''}<p>${esc(about)}</p>
    ${state === 'locked' ? '' : `<a class="btn game block" href="#/play/${unit.id}/${step.key}">${half ? `${t('continue')} (${Math.round(half.share * 100)}%)` : state === 'done' ? t('play_again') : t('start')}</a>`}<button class="btn block" data-back="${unit.id}">${t('go_back')}</button></div>`;
  sheet.hidden = false;
}

// The couple hops along to the stop that was tapped, then its steps open.
function walkTo(root, i, n, then) {
  const el = root.querySelector('.map-couple');
  if (!el || +el.dataset.at === i || matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(+el.dataset.at - i) > 6) { then(); return; }
  el.dataset.at = i;
  el.classList.add('hopping'); el.style.cssText = placeCouple(besideStop(i, n), n);
  setTimeout(() => { el.classList.remove('hopping'); if (el.isConnected) then(); }, 620);
}

// Glides to the unit the learner is in, which then bounces once. The couple comes back too, if it was sent to another stop.
export function showCurrent(root, { arrive = false } = {}) {
  const at = root.querySelector('[data-unit].now') || root.querySelector('[data-unit]:last-of-type');
  if (!at) return;
  root.querySelector('#stepSheet').hidden = true;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = window.scrollY + at.getBoundingClientRect().top - window.innerHeight * 0.6;
  if (arrive) { // the last bit of the way is seen, from whichever side has room for it
    const most = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, calm ? top : top + ARRIVE_FROM <= most ? top + ARRIVE_FROM : top - ARRIVE_FROM);
  }
  if (calm) { window.scrollTo(0, top); return; }
  requestAnimationFrame(() => window.scrollTo({ top, behavior: 'smooth' }));
  setTimeout(() => at.querySelector('.stop-dot')?.animate?.([{ scale: 1 }, { scale: 1.22 }, { scale: 0.95 }, { scale: 1 }], 520), Math.abs(top - window.scrollY) > 2000 ? 1100 : 550); // a long way takes longer
  const all = unitsOf(gameLevel()); const here = all.findIndex((u) => u.id === at.dataset.unit);
  walkTo(root, here, all.length, () => {});
}
const ARRIVE_FROM = 600; // pixels

export function bindPath(root, rerender) {
  const all = unitsOf(gameLevel());
  showCurrent(root, { arrive: true });
  if (!simple()) startTraffic(root.querySelector('.map'), all.length);
  root.querySelector('.path').addEventListener('click', (e) => {
    const l = e.target.closest('[data-glvl]');
    if (l) { setGameLevel(l.dataset.glvl); rerender(); return; }
    const stop = e.target.closest('[data-unit]');
    if (stop) { const unit = unitById(stop.dataset.unit); walkTo(root, all.indexOf(unit), all.length, () => openUnit(root, unit)); }
  });
  root.querySelector('#stepSheet').addEventListener('click', (e) => {
    const node = e.target.closest('[data-node]');
    if (node) { const [uid, key] = node.dataset.node.split('/'); const unit = unitById(uid); openSheet(root, unit, unit.steps.find((s) => s.key === key)); return; }
    const back = e.target.closest('[data-back]');
    if (back) { openUnit(root, unitById(back.dataset.back)); return; }
    if (e.target.id === 'stepSheet' || e.target.closest('[data-close]')) e.currentTarget.hidden = true;
  });
  document.onkeydown = (e) => { const sheet = root.querySelector('#stepSheet'); if (e.key === 'Escape' && sheet) sheet.hidden = true; };
}

export function viewUnit(id) {
  const u = unitById(id);
  if (!u) return `<div class="card empty">404</div>`;
  const tr = (x) => (lang() === 'bn' ? x.bn : x.en);
  return `<section class="fade-in lesson lv-${u.lvl}">${banner(u.id)}<div class="muted small">${u.lvl.toUpperCase()} · ${unitLabel(u)}</div><h1>${esc(u.de)}</h1><p class="muted">${esc(L(u.title))}</p>
    ${u.story ? `<div class="card" style="margin-bottom:12px"><h2>${esc(L(u.story.title))}</h2><p style="margin:0">${esc(L(u.story.about))}</p></div>` : ''}
    ${u.topics.map((g) => `<a class="card row" style="margin-bottom:10px" href="#/level/${u.lvl}/grammar/${g.id}"><div class="grow"><div class="title">${esc(g.de)}</div><div class="sub">${t('grammar')} · ${esc(L(g.title))}</div></div><span class="chev">${icon('chev')}</span></a>`).join('')}
    ${u.phrases ? `<h2>${t('redemittel')}</h2><div class="card">${u.phrases.phrases.map((p) => `<div class="ex-line">${say(p[0].replace(/…/g, ''))}<div><div class="de">${esc(p[0])}</div><div class="tr">${esc(lang() === 'bn' ? p[2] : p[1])}</div></div></div>`).join('')}</div>` : ''}
    <h2>${t('vocab')}</h2><div class="list">${u.words.map((w) => `<div class="card word-row">${say(w.head)}<div class="grow"><div class="w ${artClass(w.de)}">${esc(w.de)}</div><div class="m">${esc(tr(w))}</div></div></div>`).join('')}</div></section>`;
}
