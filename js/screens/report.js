// "Progress report": how much of the level the learner has after finishing it, for the exam and for everyday life.
import { t, L } from '../i18n.js';
import REPORT from '../../data/report.js';
import { level, LEVELS, ALL_LEVELS } from '../../data/levels.js';
import { contentOf, progressOf } from '../report.js';
import { unitById } from '../game/units.js';
import { unitPassed, gameLevel } from '../game/progress.js';
import { esc, bar, md } from '../ui.js';
import { icon } from '../icons.js';

const PASS = 60;
const mid = (x) => (Array.isArray(x) ? (x[0] + x[1]) / 2 : x);
const range = (x) => (Array.isArray(x) ? `${x[0]}–${x[1]}%` : `${x}%`);
const share = (a, b) => Math.round((a / b) * 100);
const time = (d) => d.slice(11); // Berlin time, wherever the phone is
const date = (d, o) => new Date(d).toLocaleDateString('de-DE', o);
const title = (key) => `<div class="section-title"><h2>${t(key)}</h2></div>`;
const legend = () => `<div class="rep-legend"><span class="now">${t('rep_now')}</span><span class="goal">${t('rep_goal')}</span></div>`;

const big = (key, { now, goal }) => `<div class="card rep-big"><div class="rep-ring" style="--p:${now};--g:${goal}"><b>${now}%</b></div><h3>${t(key)}</h3><p class="muted small">${t(`${key}_sub`)}</p><p class="small">${t('rep_goal')}: <b>${goal}%</b></p></div>`;
const row = (name, now, goal, extra = '', pass = false) => `<div class="rep-row"><div class="rep-name"><b>${name}</b><span>${range(now)} <i>→ ${range(goal)}</i></span></div>
  <div class="rep-bar ${pass ? 'pass' : ''}"><i class="goal" style="width:${mid(goal)}%"></i><i style="width:${mid(now)}%"></i></div>${extra}</div>`;
const mine = (key, a, b) => `<div class="rep-mine"><b>${a}<span>/${b}</span></b>${t(key)}</div>`;

// All levels at a glance: everyday life next to the exam.
const compare = (current) => `<div class="card rep-levels">${legend()}${LEVELS.map(({ id, name }) => { const r = REPORT.levels[id]; return `<a href="#/report/${id}" class="lv-${id} ${id === current ? 'on' : ''}" ${id === current ? 'aria-current="true"' : ''}><b class="rep-lv">${name}</b><div>${row(`${icon('talk')} ${t('rep_daily')}`, r.life.now, r.life.goal)}${row(`${icon('cap')} ${t('rep_syllabus')}`, r.exam.now, r.exam.goal)}</div></a>`; }).join('')}<p class="muted small">${t('rep_compare_note')}</p></div>`;

// The work plan: what comes next and why, what is too much, and what is missing before everybody can use the app.
const names = (levels) => levels.map((id) => ALL_LEVELS.find((l) => l.id === id).name).join(' · ');
const item = (chip, text, small, cls = '') => `<div class="rep-plan"><span class="chip ${cls}">${chip}</span><div><b>${esc(text)}</b>${small ? `<small>${esc(small)}</small>` : ''}</div></div>`;
const point = (x) => `<div class="rep-check ${x.ok ? 'ok' : ''}">${icon(x.ok ? 'check' : 'clock')}<div>${esc(L(x.what))}${x.why ? `<small>${esc(L(x.why))}</small>` : ''}</div></div>`;
const planHTML = ({ teacher, product, next, extra }) => `${title('rep_next')}
    <div class="card"><p class="muted small">${t('rep_next_note')}</p>${next.map((x) => item(t(`rep_${x.state}`), L(x.what), `${names(x.levels)} · ${L(x.why)}`, x.state)).join('')}</div>
    ${title('rep_extra')}
    <div class="card"><p class="muted small">${t('rep_extra_note')}</p>${extra.map((x) => item(t(`rep_${x.state}`), L(x.what), L(x.why), x.state)).join('')}</div>
    ${title('rep_teacher')}
    <div class="card"><p class="muted small">${t('rep_views_note')}</p>${teacher.map(point).join('')}</div>
    ${title('rep_product')}
    <div class="card">${product.map(point).join('')}</div>`;

export function viewReport(id) {
  const lid = REPORT.levels[id] ? id : gameLevel();
  const r = REPORT.levels[lid]; const name = level(lid).name;
  const has = contentOf(lid); const me = progressOf(lid);
  const v = r.vocabulary;
  return `<section class="fade-in report lv-${lid}"><h1>${t('report')}</h1>
    <p class="rep-date">${icon('cal')} ${t('rep_updated')}: <b>${date(REPORT.updated, { day: '2-digit', month: '2-digit', year: 'numeric' })}, ${time(REPORT.updated)} Uhr</b></p>
    <p class="muted small">${t('rep_estimate')}</p>
    ${compare(lid)}
    ${planHTML(REPORT.plan)}
    <h2 class="rep-level-title">${t('rep_title').replace('{l}', name)}</h2>
    <div class="grid grid-2">${big('rep_covered', r.exam)}${big('rep_usable', r.usable)}</div>
    <div class="card">${md(L(r.summary))}</div>

    ${title('rep_me')}
    <div class="card"><div class="level-total"><b>${t('rep_path').replace('{l}', name)}: ${Math.round(me.share * 100)}%</b></div>${bar(me.share * 100, `lvl-${lid}`)}
      <div class="rep-mines">${mine('rep_units', me.units, has.units)}${mine('words', me.words, has.words)}${mine('grammar', me.grammar, has.grammar)}</div>
      <a class="btn primary block" href="#/">${t(me.share ? 'continue' : 'start')} →</a></div>

    ${title('rep_can')}
    <div class="card rep-can">${r.can.map((c) => { const done = unitPassed(unitById(c.unit)); return `<a href="#/unit/${c.unit}" class="${done ? 'done' : ''}"><i>${done ? icon('check') : ''}</i><span>${esc(L(c))}</span><em>${icon('chev')}</em></a>`; }).join('')}<p class="muted small">${t('rep_can_note')}</p></div>

    ${title('rep_exam')}
    <div class="card">${legend()}${r.marks.map((x) => row(`<span lang="de">${esc(x.de)}</span>`, x.now, x.goal, '', true)).join('')}
      <p class="muted small">${t('rep_pass').replace('{n}', PASS)}</p><div class="rep-notes">${r.examNotes.map((n) => md(L(n))).join('')}</div><a class="btn ghost block" href="#/pruefung/${lid}">${t('rep_measure')} →</a></div>

    ${title('rep_life')}
    <div class="card">${legend()}${r.situations.map((x) => row(esc(L(x.title)), x.now, x.goal, `<small>${t('rep_hard')}: ${esc(L(x.hard))}</small>`)).join('')}<p class="muted small">${t('rep_life_note')}</p></div>

    ${title('rep_standard')}
    <div class="card"><ul class="info-list"><li><b>${t('grammar')}:</b> ${t('rep_std_grammar').replace('{n}', has.grammar).replace('{t}', has.tasks).replace('{p}', r.grammarShare)}</li>
      <li><b>${t('words')}:</b> ${v ? t('rep_std_words').replace('{n}', has.words).replace('{c}', v.checked).replace('{m}', share(v.met, v.checked)).replace('{x}', share(v.taught, v.checked)) : t('rep_std_words_open').replace('{n}', has.words)}</li>
      <li><b>${t('rep_talk')}:</b> ${t('rep_std_stories').replace('{n}', has.stories)}</li>
      <li><b>${t('exam')}:</b> ${t(has.exams ? 'rep_std_exams' : 'rep_std_short').replace('{n}', has.exams || level(lid).data.exams.length)}</li></ul></div>

    ${title('rep_gaps')}
    <div class="card rep-gaps">${[...REPORT.plan.next.filter((x) => x.levels.includes(lid)).map((x) => ({ state: x.state, ...x.what })), ...r.gaps].map((g) => `<div><span class="chip ${g.state}">${t(`rep_${g.state}`)}</span><span>${esc(L(g))}</span></div>`).join('')}</div>

    <p class="muted small" style="margin-top:16px">${t('rep_terms')}</p></section>`;
}
