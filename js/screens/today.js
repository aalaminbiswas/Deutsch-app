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

const KIND_ICON = { review: '🔁', mistakes: '📓', lesson: '📖', listen: '🎧', speak: '🗣️' };

function titles(item) {
  if (item.kind === 'review') return [t('review_today'), t('review_why')];
  if (item.kind === 'mistakes') return [t('mistakes'), t('mistakes_card')];
  if (item.sec) { const x = level(item.lvl).data[item.sec].find((i) => i.id === item.id); return [t('plan_' + item.skill), x.de]; }
  const { unit, step } = itemStep(item);
  if (item.kind === 'task') return [t('plan_' + item.skill), step.scene ? L(step.scene.title) : `${unit.de} · ${stepTitle(unit, step)}`];
  return [`${t('plan_lesson')} · ${unitLabel(unit)}`, stepTitle(unit, step)];
}

function itemHTML(item, now) {
  const [title, sub] = titles(item);
  const locked = itemLocked(item);
  const body = `<span class="plan-mark">${item.done ? '✓' : KIND_ICON[item.skill || item.kind]}</span><span class="grow"><b>${esc(title)}</b><span>${esc(locked ? t('plan_locked') : sub)}</span></span><span class="plan-min">${item.min} ${t('minutes')}</span>`;
  const cls = `plan-item ${item.done ? 'done' : now ? 'now' : ''}`;
  return `<li>${locked ? `<div class="${cls} waiting">${body}</div>` : `<a class="${cls}" href="${itemHref(item)}">${body}</a>`}</li>`;
}

const DAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
function weekHTML() {
  const { days } = store.get().streak;
  const now = new Date(); const at = (now.getDay() + 6) % 7;
  return `<div class="week">${DAYS.map((name, i) => {
    const d = new Date(now); d.setDate(d.getDate() + i - at);
    const on = days[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`];
    return `<span class="${on ? 'on' : ''} ${i === at ? 'today' : ''}"><i>${on ? '✓' : ''}</i>${name}</span>`;
  }).join('')}</div>`;
}

export function viewToday() {
  const plan = todayPlan();
  const total = plan.items.reduce((n, i) => n + i.min, 0);
  const done = plan.items.filter((i) => i.done).reduce((n, i) => n + i.min, 0);
  const next = plan.items.find((i) => !i.done);
  const wrong = openMistakes().length; const due = dueIds().length;
  const reviewed = !plan.items.some((i) => i.kind === 'review' && !i.done);
  const date = new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
  return `<section class="fade-in today lv-${gameLevel()}">
    <div class="today-head"><div><div class="muted small" lang="de">${date}</div><h1>${t(next ? 'home_hello' : 'plan_all_done')}</h1></div><span class="chip">${gameLevel().toUpperCase()}</span></div>
    ${store.get().settings.howtoSeen ? '' : `<a class="review-card howto-card" href="#/howto"><span class="review-icon">🧭</span><span class="grow"><b>${t('howto')}</b><span>${t('howto_hint')}</span></span><span class="chev">›</span></a>`}
    <div class="card hero">
      <div class="plan-top"><div class="plan-ring" style="--p:${total ? Math.round((done / total) * 100) : 100}"><span>${plan.items.filter((i) => i.done).length}/${plan.items.length}</span></div>
        <div class="grow"><b>${t('plan')}</b><div class="muted">${next ? t('plan_left').replace('{n}', total - done) : t('plan_done_sub')}</div></div></div>
      ${weekHTML()}
      <div class="today-stats"><span>🔥 ${store.streakNow()} ${t('streak')}</span><span>⚡ ${xpToday()} XP</span></div>
      <a class="btn game block" href="${next ? itemHref(next) : '#/path'}">${t(!next ? 'plan_more' : done ? 'continue' : 'plan_start')} →</a>
    </div>
    <div class="section-title"><h2>${t('plan')}</h2><a class="muted small plan-change" href="#/settings">${plan.minutes} ${t('minutes')} · ${t('plan_change')}</a></div>
    <ol class="plan">${plan.items.map((i) => itemHTML(i, i === next)).join('')}</ol>
    ${reviewed && due ? `<a class="review-card" href="#/play/review"><span class="review-icon">🔁</span><span class="grow"><b>${t('review_rest')}: ${due}</b><span>${t('review_why')}</span></span><span class="chev">›</span></a>` : ''}
    ${mistakes().length ? `<a class="review-card notebook-card" href="#/mistakes"><span class="review-icon">📓</span><span class="grow"><b>${t('mistakes')}${wrong ? `: ${wrong}` : ''}</b><span>${t(wrong ? 'mistakes_open_card' : 'mistakes_all_ok')}</span></span><span class="chev">›</span></a>` : ''}
  </section>`;
}
