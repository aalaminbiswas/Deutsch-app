// Practice exams: intro, timed sections, result with explanations.
// A test in progress stays on the phone, so a call or a closed app does not lose an hour of work.
import { store } from '../store.js';
import { t, L } from '../i18n.js';
import { stop } from '../tts.js';
import { playOn } from '../play-button.js';
import { level } from '../../data/levels.js';
import { esc, toast, notFound } from '../ui.js';
import { words, help, listen, passage, textBox, transcript } from '../german.js';
import { levelLine } from '../level-progress.js';
import { scoreExam, total, passed, filledText } from '../exam-score.js';
import { startButton, runReview } from './write-check.js';
import { factsHTML, checklistHTML, bindChecklists } from '../selfcheck.js';
import { discardRecording } from '../game/recorder.js';
import { stopListening } from '../speech.js';
import { bindTalk, talkHTML } from '../game/speaking.js';
import { icon } from '../icons.js';

// { id, lid, phase: 'run' | 'result', todo: [section numbers], at, left (ms), answers, texts, plays, help }
// help: words can be tapped and sentences translated during the test too; off at first, as in the real exam
let run = null;
const keyOf = (id) => `draft:exam:${id}`; // "draft:" keys are part of the backup
const keep = () => { if (run) localStorage.setItem(keyOf(run.id), JSON.stringify(run)); };
const load = (id) => { try { return JSON.parse(localStorage.getItem(keyOf(id))); } catch { return null; } };
const examOf = (lid, eid) => level(lid)?.data.exams.find((e) => e.id === eid);
const points = (n) => String(Math.round(n * 10) / 10);
const block = (text) => `<div class="text-block">${esc(text)}</div>`;
const speaking = (section) => section.id === 'sprechen';

export function viewExam(lid, eid) {
  const ex = examOf(lid, eid);
  if (!ex) return notFound();
  if (run?.id !== eid) run = load(eid);
  if (!run) return introHTML(ex, lid);
  return run.phase === 'run' ? runHTML(ex) : resultHTML(ex);
}

function introHTML(ex, lid) {
  const mins = ex.sections.reduce((n, s) => n + s.minutes, 0);
  return `<section class="fade-in"><div class="chips" style="margin-bottom:8px"><span class="chip ${ex.provider}">${ex.provider === 'goethe' ? 'Goethe-Institut' : 'telc'}</span><span class="chip">${level(lid).name}</span></div>
    <h1>${esc(ex.de)}</h1><p class="muted">${t(ex.full ? 'exam_full_info' : 'exam_part_info')}</p>
    <div class="list">${ex.sections.map((s, i) => `<button class="card row" data-exam-start="${i}"><div class="num">${esc(s.name.slice(0, 2))}</div><div class="grow"><div class="title">${esc(s.name)}</div><div class="sub">${s.parts.length} Teile · ${s.minutes} ${t('minutes')}</div></div><span class="chev">${icon('chev')}</span></button>`).join('')}</div>
    <div class="btn-row"><button class="btn primary block" data-exam-start="all">${t('start_all')} · ${mins} ${t('minutes')}</button></div></section>`;
}

const playLabel = (part, key) => (part.plays ? `${icon('play')} ${t('play')} · ${Math.max(0, part.plays - (run.plays[key] || 0))}×` : `${icon('play')} ${t('play')}`);
const playButton = (part, key) => `<button class="btn ghost" data-exam-audio="${key}" ${part.plays && (run.plays[key] || 0) >= part.plays ? 'disabled' : ''}>${playLabel(part, key)}</button>`;

function questionHTML(part, q, key) {
  return `${q.audio ? playButton(part, key) : ''}<div class="q" data-eq="${key}"><div class="qtext">${run.help ? `<div data-tr>${words(q.q)}${help(q.q)}</div>` : esc(q.q)}</div><div class="opts ${part.short ? `short ${q.options.some((o) => o.length > 2) ? 'wide' : ''}` : ''}">${q.options.map((o, i) => `<button class="opt ${run.answers[key] === i ? 'sel' : ''}" data-eo="${i}">${esc(o)}</button>`).join('')}</div></div>`;
}
function taskHTML(section, part, key) {
  const text = run.texts[key] || '';
  return `<div class="card"><div class="de task" lang="de">${run.help ? passage(part.task) : esc(part.task)}</div></div>
    <textarea class="input" style="margin-top:10px" data-exam-text="${key}" placeholder="${t(speaking(section) ? 'your_notes' : 'your_text')}">${esc(text)}</textarea>
    ${speaking(section) ? talkHTML()
    : `<div class="chips" data-facts="${key}">${factsHTML(text, { words: part.words })}</div>`}`;
}
function runHTML(ex) {
  const si = run.todo[run.at]; const s = ex.sections[si];
  return `<section class="fade-in">
    <div class="timer" id="timer"><span>${esc(s.name)} · ${run.at + 1}/${run.todo.length}</span><span class="t" id="tleft">--:--</span></div>
    <button class="pill-btn exam-help" data-exam-help aria-pressed="${!!run.help}">${icon('globe')} ${t(run.help ? 'exam_help_on' : 'exam_help_off')}</button>
    ${s.parts.map((p, pi) => `<div style="margin-top:18px"><h2>${esc(p.title)}</h2><p class="muted">${esc(L(p.instr))}</p>
      ${p.text ? (run.help ? textBox(p.text, { sound: '' }) : block(p.text)) : ''}${p.audio ? playButton(p, `${si}-${pi}`) : ''}
      ${p.task ? taskHTML(s, p, `${si}-${pi}`) : ''}
      ${(p.questions || []).map((q, qi) => questionHTML(p, q, `${si}-${pi}-${qi}`)).join('')}
    </div>`).join('')}
    <div class="btn-row"><button class="btn primary block" data-exam-next>${run.at < run.todo.length - 1 ? t('next') + ' →' : t('finish')}</button></div>
    <div class="btn-row"><button class="btn ghost block" data-exam-reset>${t('exam_stop')}</button></div></section>`;
}

// ---------- result ----------
function answersHTML(part, key) {
  let right = 0;
  const rows = part.questions.map((q, qi) => {
    const a = run.answers[`${key}-${qi}`]; const ok = a === q.answer; if (ok) right++;
    return `<div class="exam-answer"><div class="qtext" data-tr>${ok ? icon('check') : icon('x')} ${words(q.q)}${help(q.q, { sound: listen(q.q) })}</div>
      <div class="small">${ok ? '' : `${a != null ? `<s>${esc(q.options[a])}</s> → ` : ''}`}<b>${passage(q.options[q.answer])}</b></div>
      ${q.explain ? `<div class="feedback">${esc(L(q.explain))}</div>` : ''}</div>`;
  }).join('');
  const lines = [...(part.audio || []), ...part.questions.flatMap((q) => q.audio || [])];
  const source = part.text ? textBox(part.text, { sound: filledText(part) }) : lines.length ? transcript(lines) : '';
  return `<details class="card exam-part"><summary><b>${esc(part.title)}</b> <span class="chip">${right}/${part.questions.length}</span></summary>
    ${source ? `<details><summary class="muted">${t(part.text ? 'show_text' : 'show_transcript')}</summary>${source}</details>` : ''}${rows}</details>`;
}
function ownTextHTML(section, part, key) {
  const text = (run.texts[key] || '').trim();
  return `<h3>${esc(part.title)}</h3>
    ${text ? `<div class="card"><b>${t(speaking(section) ? 'my_notes' : 'my_text')}</b>${block(text)}${speaking(section) ? '' : `<div class="chips">${factsHTML(text, { words: part.words, kind: part.check })}</div>`}</div>${speaking(section) || !part.check ? '' : `<div class="text-check" data-review="${key}">${startButton(text)}</div>`}` : ''}
    <details class="card" style="margin:10px 0"><summary><b>${t('model_answer')}</b></summary>${textBox(part.model)}</details>${checklistHTML(part.check, `${run.id}/${key}`, run.ticks?.[`${run.id}/${key}`])}`;
}
function resultHTML(ex) {
  const areas = scoreExam(ex, run.answers, run.todo); const { score, max } = total(areas);
  const pct = max ? Math.round((score / max) * 100) : 0; const ok = passed(ex, areas);
  const parts = (kind) => run.todo.flatMap((si) => ex.sections[si].parts.map((p, pi) => [ex.sections[si], p, `${si}-${pi}`])).filter(([, p]) => p[kind]);
  const free = parts('task'); const asked = parts('questions');
  return `<section class="fade-in exam-result"><h1>${t('result')}</h1>
    ${areas.length ? `<div class="card" style="text-align:center"><div class="score-ring" style="--p:${pct}"><span>${pct}%</span></div>
      <p class="muted">${ok ? t('passed') : t('failed')}</p>
      ${areas.map((a) => `<div class="row exam-area"><span class="grow">${esc(a.name)}</span><span class="muted small">${a.right}/${a.count} ${t('right')}</span><b>${points(a.points)}/${a.max}</b></div>`).join('')}
      <p class="muted small">${t(ex.provider === 'goethe' ? 'pass_goethe' : 'pass_telc')}</p>${levelLine(['a2', 'b1', 'b2'].find((l) => examOf(l, ex.id)))}</div>` : ''}
    ${free.length ? `<h2>${t('compare_yourself')}</h2>${free.map(([s, p, key]) => ownTextHTML(s, p, key)).join('')}` : ''}
    ${asked.length ? `<h2>Lösungen</h2><div class="list">${asked.map(([, p, key]) => answersHTML(p, key)).join('')}</div>` : ''}
    <div class="btn-row"><button class="btn primary block" data-exam-reset>${t('exam_again')}</button></div>
    <div class="btn-row"><a class="btn ghost block" href="#/pruefung/${run.lid}">← ${t('exam')}</a></div></section>`;
}

// ---------- running ----------
let timerId = null;
function startTimer(onEnd) {
  clearInterval(timerId);
  const mine = run; const end = Date.now() + run.left;
  const tick = () => {
    const el = document.getElementById('tleft'); if (!el || run !== mine) { clearInterval(timerId); return; }
    const left = Math.max(0, end - Date.now()); const sec = Math.floor(left / 1e3);
    el.textContent = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    document.getElementById('timer').classList.toggle('low', left < 60e3);
    run.left = left;
    if (sec % 5 === 0) keep();
    if (!left) { clearInterval(timerId); onEnd(); }
  };
  tick(); timerId = setInterval(tick, 1000);
}
const leaveSection = () => { clearInterval(timerId); stop(); discardRecording(); stopListening(); };

function nextSection(ex, render) {
  leaveSection();
  if (run.at < run.todo.length - 1) {
    run.at++; run.left = ex.sections[run.todo[run.at]].minutes * 60e3;
  } else {
    run.phase = 'result';
    const areas = scoreExam(ex, run.answers, run.todo);
    if (areas.length) store.saveExam(ex.id, { ...total(areas), sections: areas });
  }
  keep(); render(); window.scrollTo(0, 0);
}

export function bindExam([, lid, eid], render, root = document) {
  if (run?.id !== eid) return;
  bindChecklists(root, (id, ticked) => { run.ticks = { ...run.ticks, [id]: ticked }; keep(); });
  const ex = examOf(lid, eid);
  root.querySelectorAll('[data-review]').forEach((el) => {
    const key = el.dataset.review; const [si, pi] = key.split('-'); const part = ex.sections[si].parts[pi];
    el.querySelector('[data-review-start]').onclick = () => runReview(el, { task: { task: part.task, kind: part.check }, text: run.texts[key], save: (text) => { run.texts[key] = text; keep(); } });
  });
  if (run.phase !== 'run') return;
  bindTalk(root);
  root.querySelectorAll('[data-exam-text]').forEach((area) => {
    const key = area.dataset.examText; const [si, pi] = key.split('-');
    const facts = root.querySelector(`[data-facts="${key}"]`);
    area.oninput = () => {
      run.texts[key] = area.value; keep();
      if (facts) facts.innerHTML = factsHTML(area.value, { words: ex.sections[si].parts[pi].words });
    };
  });
  startTimer(() => { toast('Zeit ist um!'); nextSection(ex, render); });
}
export const stopTimer = () => clearInterval(timerId);
export function leaveExam() { if (run) { keep(); discardRecording(); } run = null; }

function play(ex, button) {
  if (button.classList.contains('playing')) { stop(); return; } // the listening counts as used, as in the real exam
  const key = button.dataset.examAudio; const [si, pi, qi] = key.split('-');
  const part = ex.sections[si].parts[pi]; const lines = qi === undefined ? part.audio : part.questions[qi].audio;
  if (part.plays) { run.plays[key] = (run.plays[key] || 0) + 1; keep(); }
  const mine = run;
  playOn(button, lines, { bar: false, onend: () => {
    if (run !== mine || !part.plays) return;
    button.innerHTML = playLabel(part, key); button.disabled = run.plays[key] >= part.plays;
  } });
}

export function clickExam(e, render) {
  const [, lid, eid] = location.hash.slice(2).split('/'); const ex = examOf(lid, eid);
  if (!ex) return false;
  const start = e.target.closest('[data-exam-start]');
  if (start) {
    const todo = start.dataset.examStart === 'all' ? ex.sections.map((_, i) => i) : [+start.dataset.examStart];
    run = { id: eid, lid, phase: 'run', todo, at: 0, left: ex.sections[todo[0]].minutes * 60e3, answers: {}, texts: {}, plays: {} };
    keep(); render(); window.scrollTo(0, 0); return true;
  }
  if (e.target.closest('[data-exam-reset]')) {
    if (run?.phase === 'run' && !confirm(t('exam_stop_sure'))) return true;
    leaveSection(); run = null; localStorage.removeItem(keyOf(eid)); render(); window.scrollTo(0, 0); return true;
  }
  if (run?.phase !== 'run') return false;
  if (e.target.closest('[data-exam-help]')) { run.help = !run.help; keep(); const y = window.scrollY; render(); window.scrollTo(0, y); return true; }
  const option = e.target.closest('[data-eo]');
  if (option) {
    const qEl = option.closest('[data-eq]'); qEl.querySelectorAll('.opt').forEach((x) => x.classList.toggle('sel', x === option));
    run.answers[qEl.dataset.eq] = +option.dataset.eo; keep();
    return true;
  }
  const audio = e.target.closest('[data-exam-audio]'); if (audio) { play(ex, audio); return true; }
  if (e.target.closest('[data-exam-next]')) { nextSection(ex, render); return true; }
  return false;
}
