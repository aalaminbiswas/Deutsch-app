// "Prüfung": how ready the learner is for Goethe and telc, practice exams, writing and speaking tasks.
import { store } from '../store.js';
import { t, L } from '../i18n.js';
import { LEVELS, level } from '../../data/levels.js';
import { esc, bar, notFound } from '../ui.js';
import { SKILLS, readiness } from '../exam-ready.js';
import { icon } from '../icons.js';
import { img } from '../art.js';

const PROVIDERS = [['telc', 'telc'], ['goethe', 'Goethe']];
const started = (id) => { try { return JSON.parse(localStorage.getItem(`draft:exam:${id}`))?.phase === 'run'; } catch { return false; } };

function readyHTML(lid) {
  const [telc, goethe] = PROVIDERS.map(([id]) => readiness(lid, id));
  const cell = (r) => {
    if (!r) return `<span class="ready-cell none">${t('ready_not_part')}</span>`;
    const pct = Math.round((r.share || 0) * 100);
    return `<a class="ready-cell ${r.share == null ? 'empty' : r.ok ? 'ok' : 'low'}" href="#/exam/${lid}/${r.exam}"><b>${r.share == null ? t('ready_open') : `${pct}%`}</b><span class="ready-bar"><i style="width:${pct}%"></i></span></a>`;
  };
  const sum = (all) => { const list = Object.values(all); return `${list.filter((r) => r.ok).length}/${list.length}`; };
  const rows = SKILLS.filter((s) => telc[s] || goethe[s]);
  return `<div class="card ready"><div class="ready-row ready-top"><span></span>${PROVIDERS.map(([id, name], i) => `<span class="chip ${id}">${name} ${level(lid).name} · ${sum([telc, goethe][i])}</span>`).join('')}</div>
    ${rows.map((s) => `<div class="ready-row"><span class="ready-skill" lang="de">${t('skill_' + s)}</span>${cell(telc[s])}${cell(goethe[s])}</div>`).join('')}
    <p class="muted small">${t('ready_info')}${rows.includes('schreiben') ? ` ${t('ready_self')}` : ''}</p></div>`;
}

function examCard(lid, ex) {
  const last = (store.get().exams[ex.id] || []).at(-1);
  const mins = ex.sections.reduce((n, x) => n + x.minutes, 0);
  return `<a class="card row" href="#/exam/${lid}/${ex.id}"><div class="grow"><div class="chips" style="margin-bottom:6px"><span class="chip ${ex.provider}">${ex.provider === 'goethe' ? 'Goethe' : 'telc'}</span><span class="chip">${icon('clock')} ${mins} ${t('minutes')}</span>${started(ex.id) ? `<span class="chip running">${t('exam_running')}</span>` : last ? `<span class="chip">${icon('check')} ${Math.round(last.score * 10) / 10}/${last.max}</span>` : ''}</div>
    <div class="title">${esc(ex.de)}</div><div class="sub">${ex.sections.map((x) => esc(x.name)).join(' · ')}</div></div><span class="chev">${icon('chev')}</span></a>`;
}
function taskCard(lid, w) {
  const c = store.get().selfcheck[w.id];
  return `<a class="card row" href="#/level/${lid}/writing/${w.id}"><div class="num">${w.type === 'speak' ? icon('talk') : icon('pen')}</div><div class="grow"><div class="title">${esc(w.de)}</div><div class="sub">${esc(L(w.title))}</div>${c ? bar((c.ticked / c.of) * 100) : ''}</div>${c ? `<span class="chip">${c.ticked}/${c.of}</span>` : ''}<span class="chev">${icon('chev')}</span></a>`;
}

export function viewExamHome(param) {
  const lid = param || store.get().settings.examLevel; const lv = level(lid);
  if (!lv) return notFound();
  const list = (title, items) => (items.length ? `<div class="section-title"><h2>${title}</h2></div><div class="list">${items.join('')}</div>` : '');
  const exams = (full) => lv.data.exams.filter((e) => !!e.full === full).map((e) => examCard(lid, e));
  const lists = lv.data.writing.some((w) => w.check) ? `, ${t('with_lists')}` : '';
  const tasks = (type) => lv.data.writing.filter((w) => (w.type === 'speak') === (type === 'speak')).map((w) => taskCard(lid, w));
  return `<section class="fade-in lv-${lid}"><div class="today-head"><h1>${t('exam')}</h1><div class="seg lvl-seg">${LEVELS.map((l) => `<button data-exam-level="${l.id}" class="${l.id === lid ? 'on' : ''}">${l.name}</button>`).join('')}</div></div>
    <div class="exam-hero">${img('cap')}<div><h2>${t('ready')}</h2><p>${t('ready_sub')}</p></div></div>${readyHTML(lid)}
    ${list(t('exams_full'), exams(true))}${list(t('exams_short'), exams(false))}
    ${list(t('task_write') + lists, tasks('write'))}${list(t('task_speak') + lists, tasks('speak'))}
    <a class="card row" href="#/info" style="margin-top:22px"><div class="num">${icon('cap')}</div><div class="grow"><div class="title">${t('info')}</div><div class="sub">${t('info_sub')}</div></div><span class="chev">${icon('chev')}</span></a></section>`;
}

export function clickExamHome(e, render) {
  const b = e.target.closest('[data-exam-level]');
  if (!b) return false;
  store.setting('examLevel', b.dataset.examLevel);
  if (location.hash === '#/pruefung') render(); else location.replace('#/pruefung');
  return true;
}
