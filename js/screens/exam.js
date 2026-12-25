// Mock exams: intro, timed sections, result with explanations.
import { store } from '../store.js';
import { t, L } from '../i18n.js';
import { speak } from '../tts.js';
import { level } from '../../data/levels.js';
import { esc, toast, notFound } from '../ui.js';

let examState = null;
export function viewExam(lid, eid) {
  const lv = level(lid); const ex = lv && lv.data.exams.find((e) => e.id === eid);
  if (!ex) return notFound();
  if (!examState || examState.id !== eid) examState = { id: eid, lid, phase: 'intro', sec: 0, answers: {}, results: [] };
  const st = examState;
  if (st.phase === 'intro') {
    return `<section class="fade-in"><div class="chips" style="margin-bottom:8px"><span class="chip ${ex.provider}">${ex.provider === 'goethe' ? 'Goethe-Institut' : 'telc'}</span><span class="chip">${lv.name}</span></div>
      <h1>${esc(ex.de)}</h1>
      <div class="list">${ex.sections.map((s) => `<div class="card row"><div class="num">${esc(s.name.slice(0, 2))}</div><div class="grow"><div class="title">${esc(s.name)}</div><div class="sub">${s.parts.length} Teile · ${s.minutes} ${t('minutes')}</div></div></div>`).join('')}</div>
      <div class="btn-row"><button class="btn primary block" data-exam-start>${t('start_test')}</button></div></section>`;
  }
  if (st.phase === 'run') {
    const s = ex.sections[st.sec];
    return `<section class="fade-in">
      <div class="timer" id="timer"><span>${esc(s.name)} · ${st.sec + 1}/${ex.sections.length}</span><span class="t" id="tleft">--:--</span></div>
      ${s.parts.map((p, pi) => `<div style="margin-top:18px"><h2>${esc(p.title)}</h2><p class="muted">${esc(L(p.instr))}</p>
        ${p.text ? `<div class="text-block">${esc(p.text)}</div>` : ''}
        ${p.audio ? `<button class="btn ghost" data-exam-audio="${pi}">▶ ${t('play')}</button>` : ''}
        ${p.task ? `<div class="card"><div class="de">${esc(p.task)}</div></div><textarea class="input" style="margin-top:10px" placeholder="${t('your_text')}"></textarea>` : ''}
        ${(p.questions || []).map((q, qi) => `<div class="q" data-eq="${pi}-${qi}"><div class="qtext">${esc(q.q)}</div><div class="opts">${q.options.map((o, oi) => `<button class="opt ${st.answers[`${st.sec}-${pi}-${qi}`] === oi ? 'sel' : ''}" data-eo="${oi}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
      </div>`).join('')}
      <div class="btn-row"><button class="btn primary block" data-exam-next>${st.sec < ex.sections.length - 1 ? t('next') + ' →' : t('finish')}</button></div></section>`;
  }
  // result
  let score = 0, max = 0;
  const rows = [];
  ex.sections.forEach((s, si) => s.parts.forEach((p, pi) => (p.questions || []).forEach((q, qi) => {
    max++; const a = st.answers[`${si}-${pi}-${qi}`]; const ok = a === q.answer; if (ok) score++;
    rows.push(`<div class="card" style="margin-bottom:10px"><div class="chips"><span class="chip">${esc(s.name)} · ${esc(p.title)}</span></div>
      <div class="qtext" style="margin-top:8px">${ok ? '✅' : '❌'} ${esc(q.q)}</div>
      <div class="small">${ok ? '' : `${a != null ? `<s>${esc(q.options[a])}</s> → ` : ''}`}<b>${esc(q.options[q.answer])}</b></div>
      ${q.explain ? `<div class="feedback">${esc(L(q.explain))}</div>` : ''}</div>`);
  })));
  const models = ex.sections.flatMap((s) => s.parts.filter((p) => p.model).map((p) => `<details class="card" style="margin-bottom:10px"><summary><b>${esc(s.name)} · ${esc(p.title)}</b> – ${t('model_answer')}</summary><div class="text-block" style="margin-top:10px">${esc(p.model)}</div></details>`));
  const pct = max ? Math.round((score / max) * 100) : 0;
  return `<section class="fade-in"><h1>${t('result')}</h1><div class="card" style="text-align:center">
    <div class="score-ring" style="--p:${pct}"><span>${pct}%</span></div><b>${score} / ${max}</b><p class="muted">${pct >= 60 ? t('passed') : t('failed')}</p></div>
    ${models.length ? `<h2>${t('model_answer')}</h2>${models.join('')}` : ''}
    <h2>Lösungen</h2>${rows.join('')}
    <div class="btn-row"><a class="btn ghost block" href="#/level/${lid}/exam">←</a></div></section>`;
}

let timerId = null;
function startTimer(minutes, onEnd) {
  clearInterval(timerId);
  const end = Date.now() + minutes * 60e3;
  const tick = () => {
    const el = document.getElementById('tleft'); if (!el) { clearInterval(timerId); return; }
    const left = Math.max(0, end - Date.now());
    el.textContent = `${String(Math.floor(left / 60e3)).padStart(2, '0')}:${String(Math.floor((left % 60e3) / 1e3)).padStart(2, '0')}`;
    document.getElementById('timer').classList.toggle('low', left < 60e3);
    if (!left) { clearInterval(timerId); onEnd(); }
  };
  tick(); timerId = setInterval(tick, 1000);
}

function nextExamSection(ex, render) {
  clearInterval(timerId);
  if (examState.sec < ex.sections.length - 1) { examState.sec++; render(); window.scrollTo(0, 0); return; }
  examState.phase = 'result';
  let score = 0, max = 0;
  ex.sections.forEach((s, si) => s.parts.forEach((p, pi) => (p.questions || []).forEach((q, qi) => { max++; if (examState.answers[`${si}-${pi}-${qi}`] === q.answer) score++; })));
  store.saveExam(ex.id, { score, max });
  render(); window.scrollTo(0, 0);
}

export function bindExam([, lid, eid], render) {
  if (examState?.phase !== 'run') return;
  const ex = level(lid).data.exams.find((e) => e.id === eid);
  startTimer(ex.sections[examState.sec].minutes, () => { toast('⏱ Zeit ist um!'); nextExamSection(ex, render); });
}
export const stopTimer = () => clearInterval(timerId);
export function leaveExam() { examState = null; }

export function clickExam(e, render) {
  if (e.target.closest('[data-exam-start]')) { examState.phase = 'run'; render(); window.scrollTo(0, 0); return true; }
  const option = e.target.closest('[data-eo]');
  if (option) {
    const qEl = option.closest('[data-eq]'); qEl.querySelectorAll('.opt').forEach((x) => x.classList.remove('sel')); option.classList.add('sel');
    examState.answers[`${examState.sec}-${qEl.dataset.eq}`] = +option.dataset.eo;
    return true;
  }
  const exam = () => level(examState.lid).data.exams.find((x) => x.id === examState.id);
  const audio = e.target.closest('[data-exam-audio]');
  if (audio) { speak(exam().sections[examState.sec].parts[+audio.dataset.examAudio].audio); return true; }
  if (e.target.closest('[data-exam-next]')) { nextExamSection(exam(), render); return true; }
  return false;
}
