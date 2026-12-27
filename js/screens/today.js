// Start screen "Heute": the plan for today, streak and the mistake notebook.
import { store } from '../store.js';
import { t, L } from '../i18n.js';
import { dueIds } from '../srs.js';
import { level } from '../../data/levels.js';
import { esc } from '../ui.js';
import { todayPlan, itemHref, itemLocked, itemStep } from '../game/plan.js';
import { openMistakes, mistakes } from '../game/mistakes.js';
import { stepTitle, unitLabel } from '../game/path-view.js';
import { xpToday, gameLevel } from '../game/progress.js';
import { icon } from '../icons.js';
import { landscape, tile, FLAME, STAR, KIND_ICON } from '../art.js';
import { talkingCouple, playMood, nextScene, MOODS } from '../couple.js';

function titles(item) {
  if (item.kind === 'review') return [t('review_today'), t('review_why')];
  if (item.kind === 'mistakes') return [t('mistakes'), t('mistakes_card')];
  if (item.sec) { const x = level(item.lvl).data[item.sec].find((i) => i.id === item.id); return [t('plan_' + item.skill), x.de]; }
  const { unit, step } = itemStep(item);
  if (item.kind === 'task') return [t('plan_' + item.skill), step.scene ? L(step.scene.title) : `${unit.de} · ${stepTitle(unit, step)}`];
  return [`${t('plan_lesson')} · ${unitLabel(unit)}`, stepTitle(unit, step)];
}

const COLOUR = { review: 'orange', mistakes: 'berry', lesson: 'vio', listen: 'teal', speak: 'berry' };
function itemHTML(item, now) {
  const [title, sub] = titles(item);
  const locked = itemLocked(item); const kind = item.skill || item.kind;
  const body = `${tile(item.done ? 'check' : locked ? 'lock' : KIND_ICON[kind], item.done ? 'done' : COLOUR[kind])}<span class="grow"><b>${esc(title)}</b><span class="plan-sub">${esc(locked ? t('plan_locked') : sub)}</span></span><span class="plan-min">${item.min} ${t('minutes')}</span>`;
  const cls = `plan-item ${item.done ? 'done' : now ? `now c-${COLOUR[kind]}` : ''}`;
  return `<li>${locked ? `<div class="${cls} waiting">${body}</div>` : `<a class="${cls}" href="${itemHref(item)}">${body}</a>`}</li>`;
}

// The couple on the bank of the Rhine; a tap on them, or on a mood, brings the next joke. Below them: what to do next.
function heroHTML(next, done) {
  const [title, sub] = next ? titles(next) : [t('plan_all_done'), t('plan_done_sub')];
  return `<div class="hero">${landscape('heute')}
    <div class="scene-top"><span class="pill" title="${t('streak')}">${FLAME}${store.streakNow()}</span><span class="pill" title="XP">${STAR}${xpToday()}</span></div>
    ${talkingCouple()}<button class="hero-tap" data-joke aria-label="${t('next_joke')}"></button></div>
    <div class="moods">${MOODS.map((m) => `<button data-mood="${m}">${t(`mood_${m}`)}</button>`).join('')}</div>
    <div class="next-up"><span class="scene-label">${esc(title)}</span><h1>${esc(sub)}</h1>
      <a class="btn game block" href="${next ? itemHref(next) : '#/path'}">${icon('play')} ${t(!next ? 'plan_more' : done ? 'continue' : 'plan_start')}</a></div>`;
}
export function clickToday(e) {
  const el = document.querySelector('.hero .couple');
  const mood = e.target.closest('[data-mood]');
  if (mood) { playMood(el, mood.dataset.mood); return true; }
  if (!e.target.closest('[data-joke]')) return false;
  nextScene(el);
  return true;
}

const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
function weekHTML() {
  const { days } = store.get().streak;
  const now = new Date(); const at = (now.getDay() + 6) % 7;
  return `<div class="week">${DAYS.map((name, i) => {
    const d = new Date(now); d.setDate(d.getDate() + i - at);
    const on = days[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`];
    return `<span class="${on ? 'on' : ''} ${i === at ? 'today' : ''}"><i>${FLAME}</i>${name}</span>`;
  }).join('')}</div>`;
}

export function viewToday() {
  const plan = todayPlan();
  const total = plan.items.reduce((n, i) => n + i.min, 0);
  const done = plan.items.filter((i) => i.done).reduce((n, i) => n + i.min, 0);
  const next = plan.items.find((i) => !i.done);
  const wrong = openMistakes().length; const due = dueIds().length;
  const reviewed = !plan.items.some((i) => i.kind === 'review' && !i.done);
  const card = (href, pic, title, sub, cls = '') => `<a class="review-card ${cls}" href="${href}">${pic}<span class="grow"><b>${title}</b><span>${sub}</span></span><span class="chev">${icon('chev')}</span></a>`;
  return `<section class="fade-in today lv-${gameLevel()}">${heroHTML(next, done)}
    ${store.get().settings.howtoSeen ? '' : card('#/howto', `${tile('compass', 'teal')}`, t('howto'), t('howto_hint'), 'howto-card')}
    <div class="section-title"><h2>${t('plan')}</h2><span class="muted small">${plan.items.filter((i) => i.done).length}/${plan.items.length}${next ? ` · ${t('plan_left').replace('{n}', total - done)}` : ''}</span></div>
    <ol class="plan">${plan.items.map((i) => itemHTML(i, i === next)).join('')}</ol>
    <div class="card week-card">${weekHTML()}<div class="today-stats"><span>${xpToday()} XP</span><a class="plan-change" href="#/settings">${plan.minutes} ${t('minutes')} · ${t('plan_change')}</a></div></div>
    ${reviewed && due ? card('#/play/review', tile('loop', 'orange'), `${t('review_rest')}: ${due}`, t('review_why')) : ''}
    ${mistakes().length ? card('#/mistakes', tile('notebook', 'berry'), `${t('mistakes')}${wrong ? `: ${wrong}` : ''}`, t(wrong ? 'mistakes_open_card' : 'mistakes_all_ok'), 'notebook-card') : ''}
  </section>`;
}
