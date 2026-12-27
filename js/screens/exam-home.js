// "Prüfung": how ready the learner is for Goethe and telc, practice exams, writing and speaking tasks.
import { store } from '../store.js';
import { t, L } from '../i18n.js';
import { level } from '../../data/levels.js';
import { esc, bar, notFound } from '../ui.js';
import { SKILLS, readiness } from '../exam-ready.js';
import { icon } from '../icons.js';
import { cloud } from '../art.js';
import { simple } from '../look.js';
import { couple } from '../couple.js';
import { openOr } from '../my-level.js';
import { levelButtons } from '../switch-level.js';

const PROVIDERS = [['telc', 'telc'], ['goethe', 'Goethe']];
// The mountain: one camp for each skill, green once it is good enough for the exam. The switch shows the other exam.
let climb = 'telc';
const CAMPS = { lesen: [96, 398, 'book'], bausteine: [262, 352, 'puzzle'], hoeren: [128, 298, 'ear'], schreiben: [262, 248, 'pen'], sprechen: [150, 196, 'mic'] };
function mountainHTML(lid) {
  if (simple()) return ''; // the table below it has the same skills and links
  const ready = readiness(lid, climb); const camps = SKILLS.filter((s) => ready[s]);
  const way = [[40, 500], ...camps.map((s) => CAMPS[s]), [204, 92]].map(([x, y]) => `${x} ${y}`);
  const camp = (s) => { const [x, y, pic] = CAMPS[s]; const r = ready[s]; const pct = r.share == null ? '?' : `${Math.round(r.share * 100)}%`;
    return `<a class="camp ${r.ok ? 'ok' : ''}" style="left:${x / 4}%;top:${y / 5.4}%" href="#/exam/${lid}/${r.exam}"><span class="camp-dot">${icon(pic)}</span><span class="camp-name" lang="de">${t('skill_' + s)} ${pct}</span></a>`; };
  return `<div class="mountain"><svg viewBox="0 0 400 540" aria-hidden="true"><path d="M0 0h400v480H0z" fill="var(--sky1)"/><circle cx="330" cy="90" r="150" fill="var(--sky2)" opacity=".6"/>${cloud(24, 150, 0.8)}${cloud(300, 70, 0.7)}<path d="M-40 480L90 200l70 80 90-170 190 370z" fill="var(--river2)" opacity=".6"/><path d="M-20 480C40 380 130 180 204 92c70 90 150 250 220 388z" fill="#8f77d6"/><path d="M204 92c70 90 150 250 220 388H250c30-140 10-290-46-388z" fill="#1c123b" opacity=".16"/><path d="M204 92c20 24 38 50 54 78-18 12-24-6-40 4s-26 14-38 0-18 8-34 0c18-30 38-60 58-82z" fill="#fff"/><path d="M0 446c120-30 280-30 400 0v94H0z" fill="var(--land)"/>
    <path d="M${way.join('L')}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="2 16" stroke-linecap="round" stroke-linejoin="round"/><path d="M204 92V44" stroke="#6b3a22" stroke-width="5"/><path d="M206 44h48l-11 13 11 13h-48z" fill="var(--sun)"/></svg>
    <h2>${t('climb').replace('{lvl}', level(lid).name)}</h2><div class="seg climb-seg">${PROVIDERS.map(([id, name]) => `<button data-climb="${id}" class="${id === climb ? 'on' : ''}">${name}</button>`).join('')}</div>
    ${camps.map(camp).join('')}<div class="mountain-couple">${couple('still', 'data-play')}</div></div>`;
}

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
  const lid = param || openOr(store.get().settings.examLevel); const lv = level(lid);
  if (!lv) return notFound();
  const list = (title, items) => (items.length ? `<div class="section-title"><h2>${title}</h2></div><div class="list">${items.join('')}</div>` : '');
  const exams = (full) => lv.data.exams.filter((e) => !!e.full === full).map((e) => examCard(lid, e));
  const lists = lv.data.writing.some((w) => w.check) ? `, ${t('with_lists')}` : '';
  const tasks = (type) => lv.data.writing.filter((w) => (w.type === 'speak') === (type === 'speak')).map((w) => taskCard(lid, w));
  return `<section class="fade-in lv-${lid}"><div class="today-head"><h1>${t('exam')}</h1><div class="seg lvl-seg">${levelButtons(lid, 'exam-level', 'pruefung')}</div></div>
    ${mountainHTML(lid)}<div class="section-title"><h2>${t('ready')}</h2><span class="muted small">${t('ready_sub')}</span></div>${readyHTML(lid)}
    ${list(t('exams_full'), exams(true))}${list(t('exams_short'), exams(false))}
    ${list(t('task_write') + lists, tasks('write'))}${list(t('task_speak') + lists, tasks('speak'))}
    <a class="card row" href="#/info" style="margin-top:22px"><div class="num">${icon('cap')}</div><div class="grow"><div class="title">${t('info')}</div><div class="sub">${t('info_sub')}</div></div><span class="chev">${icon('chev')}</span></a></section>`;
}

export function clickExamHome(e, render) {
  const side = e.target.closest('[data-climb]');
  if (side) { climb = side.dataset.climb; render(); return true; }
  const b = e.target.closest('[data-exam-level]');
  if (!b) return false;
  store.setting('examLevel', b.dataset.examLevel);
  if (location.hash === '#/pruefung') render(); else location.replace('#/pruefung');
  return true;
}
