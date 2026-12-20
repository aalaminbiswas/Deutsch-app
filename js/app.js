import { store } from './store.js';
import { t, L, lang } from './i18n.js';
import { speak, stop, ttsAvailable } from './tts.js';
import { addCard, addCustom, dueIds, review, nextLabel } from './srs.js';
import { conjugate, PERSONS } from './conjugate.js';
import { LEVELS, SECTIONS, level } from '../data/levels.js';
import VERBS from '../data/verbs.js';
import INFO from '../data/info.js';
import { WORDS, CURATED, LEVEL_WORDS, wordById } from '../data/words/index.js';

const app = document.getElementById('app');

// ---------- helpers ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (s) => esc(s).split(/\n{2,}/).map((p) => `<p>${p.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>')}</p>`).join('');
const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a class="lnk" href="$2" target="_blank" rel="noopener">$1</a>');
// Small Markdown renderer for info pages: ##, ###, -, 1., | tables |, **bold**, [links](url)
function mdPage(src) {
  const out = []; const lines = src.split('\n'); let i = 0;
  while (i < lines.length) {
    const l = lines[i].trim();
    if (!l) { i++; continue; }
    if (l.startsWith('### ')) { out.push(`<h3>${inline(l.slice(4))}</h3>`); i++; continue; }
    if (l.startsWith('## ')) { out.push(`<h2>${inline(l.slice(3))}</h2>`); i++; continue; }
    if (l.startsWith('|')) {
      const rows = []; while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(lines[i].trim()); i++; }
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const body = rows.filter((r, k) => k !== 1 || !/^\|[\s:|-]+\|$/.test(r));
      out.push(`<div class="tbl-wrap info-tbl"><table class="tbl"><thead><tr>${cells(body[0]).map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.slice(1).map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^(- |\d+\. )/.test(l)) {
      const ordered = /^\d+\. /.test(l); const items = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^(- |\d+\. )/, '')); i++; }
      out.push(`<${ordered ? 'ol' : 'ul'} class="info-list">${items.map((x) => `<li>${inline(x)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }
    const para = []; while (i < lines.length && lines[i].trim() && !/^(#|\||- |\d+\. )/.test(lines[i].trim())) { para.push(lines[i].trim()); i++; }
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('');
}
const say = (text) => (ttsAvailable() ? `<button class="say" data-say="${esc(text)}" aria-label="Anhören">🔊</button>` : '');
const bar = (pct, cls = '') => `<div class="bar ${cls}"><i style="width:${Math.round(pct)}%"></i></div>`;
const toast = (msg) => { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800); };
const artClass = (w) => { const m = /^(der|die|das)\s/.exec(w); return m ? `art-${m[1]}` : ''; };
const plainWord = (w) => w.split(',')[0].trim();
const secTitle = (id) => t(id);
const itemsOf = (lv, sec) => (sec === 'exam' ? lv.data.exams : lv.data[sec]) || [];

function sectionProgress(lv, sec) {
  const items = itemsOf(lv, sec);
  if (!items.length) return 0;
  const s = store.get();
  const done = items.filter((i) => (sec === 'exam' ? (s.exams[i.id] || []).length : s.done[i.id])).length;
  return (done / items.length) * 100;
}
function levelProgress(lv) {
  const all = SECTIONS.flatMap((s) => itemsOf(lv, s.id).map((i) => [s.id, i.id]));
  if (!all.length) return 0;
  const s = store.get();
  return (all.filter(([sec, id]) => (sec === 'exam' ? (s.exams[id] || []).length : s.done[id])).length / all.length) * 100;
}
function countLabel(lv, sec) {
  const items = itemsOf(lv, sec);
  if (sec === 'vocab') return `${items.reduce((n, th) => n + th.words.length, 0)} ${t('words')}`;
  return `${items.length} ${t(SECTIONS.find((s) => s.id === sec).unit)}`;
}

// ---------- quiz component ----------
// questions: [{q, options, answer, explain?}]
function quizHTML(id, questions) {
  if (!questions?.length) return '';
  return `<div class="quiz" data-quiz="${esc(id)}">
    ${questions.map((q, qi) => `<div class="q" data-q="${qi}">
      <div class="qtext">${qi + 1}. ${esc(q.q)}</div>
      <div class="opts">${q.options.map((o, oi) => `<button class="opt" data-o="${oi}">${esc(o)}</button>`).join('')}</div>
      <div class="fb"></div></div>`).join('')}
    <button class="btn primary block" data-check>${t('check')}</button>
    <div class="quiz-result"></div>
  </div>`;
}
function bindQuiz(root, id, questions, onScore) {
  const quiz = root.querySelector(`[data-quiz="${CSS.escape(id)}"]`);
  if (!quiz) return;
  const picks = {};
  let checked = false;
  quiz.addEventListener('click', (e) => {
    const o = e.target.closest('.opt');
    if (o && !checked) {
      const qEl = o.closest('.q'); const qi = +qEl.dataset.q;
      qEl.querySelectorAll('.opt').forEach((b) => b.classList.remove('sel'));
      o.classList.add('sel'); picks[qi] = +o.dataset.o;
    }
    if (e.target.closest('[data-check]') && !checked) {
      checked = true;
      let score = 0;
      questions.forEach((q, qi) => {
        const qEl = quiz.querySelector(`[data-q="${qi}"]`);
        const opts = qEl.querySelectorAll('.opt');
        opts[q.answer].classList.add('correct');
        if (picks[qi] === q.answer) score++;
        else if (picks[qi] != null) opts[picks[qi]].classList.add('wrong');
        if (q.explain) qEl.querySelector('.fb').innerHTML = `<div class="feedback">${esc(L(q.explain))}</div>`;
      });
      const btn = quiz.querySelector('[data-check]'); btn.textContent = '↻'; btn.dataset.retry = '1';
      quiz.querySelector('.quiz-result').innerHTML = `<p class="muted" style="text-align:center;margin-top:10px"><b>${score} / ${questions.length}</b></p>`;
      onScore && onScore(score, questions.length);
      return;
    }
    if (e.target.closest('[data-retry]')) { render(); }
  });
}

// ---------- views ----------
function homeDailyCard() {
  const done = learnedToday(); const goal = store.get().daily.goal; const due = dueWordIds().length;
  const w = nextNewWord();
  return `<a class="card daily-home" href="#/daily" style="margin-top:12px">
    <div class="row" style="padding:0"><div class="grow"><div class="muted small">📚 ${t('daily')} · ${done}/${goal}</div>
    ${w && done < goal ? `<div class="big-word ${artClass(w.de)}" style="font-size:1.4rem">${esc(w.de)}</div><div class="muted small">${t('word_of_day')} →</div>` : `<div class="title" style="font-weight:800">${done >= goal ? t('goal_done') : t('start_learning')}</div>`}
    </div>${due ? `<span class="chip">🔁 ${due}</span>` : ''}</div>${bar(Math.min(100, (done / goal) * 100))}</a>`;
}
function viewHome() {
  const s = store.get();
  const due = dueIds().length;
  return `<section class="fade-in">
    <div class="card hero">
      <div class="muted small">Hallo! 👋</div>
      <h1>${t('home_hello')}</h1>
      <div class="hero-stats">
        <div class="stat"><b>🔥 ${store.streakNow()}</b><span>${t('streak')}</span></div>
        <div class="stat"><b>🃏 ${due}</b><span>${t('due')}</span></div>
        <div class="stat"><b>✅ ${store.todayCount()}</b><span>${t('today_done')}</span></div>
      </div>
    </div>
    ${homeDailyCard()}
    <div class="section-title"><h2>${t('levels')}</h2></div>
    <div class="grid">
      ${LEVELS.map((lv) => {
        const p = levelProgress(lv);
        return `<a class="card level-card ${lv.id}" href="#/level/${lv.id}">
          <span class="chip tag">${Math.round(p)}%</span>
          <div class="lvl">${lv.name}</div>
          <div class="lvl-sub"><b>${esc(lv.de)}</b> · ${esc(L(lv.desc))}</div>
          ${bar(p, 'lvl-' + lv.id)}
        </a>`;
      }).join('')}
    </div>
    <div class="section-title"><h2>${t('tools')}</h2></div>
    <div class="grid grid-2">
      <a class="card tile" href="#/info" style="--tc:var(--c-exam)"><div class="ic">🎓</div><h3>${t('info')}</h3><div class="count">${INFO.length} ${t('pages')}</div></a>
      <a class="card tile" href="#/flashcards" style="--tc:var(--c-vocab)"><div class="ic">🃏</div><h3>${t('flashcards')}</h3><div class="count">${Object.keys(s.srs.cards).length}</div></a>
      <a class="card tile" href="#/verbs" style="--tc:var(--c-grammar)"><div class="ic">🔁</div><h3>${t('verbs')}</h3><div class="count">${VERBS.length}</div></a>
      <a class="card tile" href="#/search" style="--tc:var(--c-reading)"><div class="ic">🔍</div><h3>${t('search')}</h3><div class="count">A2–B2</div></a>
    </div>
  </section>`;
}

function viewLevel(id) {
  const lv = level(id); if (!lv) return notFound();
  return `<section class="fade-in">
    <div class="card level-card ${lv.id}">
      <div class="lvl">${lv.name}</div>
      <div class="lvl-sub"><b>${esc(lv.de)}</b> · ${esc(L(lv.title))}</div>
      ${bar(levelProgress(lv), 'lvl-' + lv.id)}
    </div>
    <div class="section-title"><h2>${t('syllabus')}</h2></div>
    <div class="grid grid-auto">
      ${SECTIONS.map((sec) => sec.id === 'exam' ? `<a class="card tile wide" href="#/level/${lv.id}/exam" style="--tc:${sec.color}">
        <div class="ic">${sec.icon}</div>
        <div class="grow"><h3>${secTitle(sec.id)}</h3><div class="chips" style="margin:4px 0 8px"><span class="chip goethe">Goethe</span><span class="chip telc">telc</span><span class="chip">${countLabel(lv, sec.id)}</span></div>
        ${bar(sectionProgress(lv, sec.id), 'lvl-' + lv.id)}</div><span class="chev">›</span>
      </a>` : `<a class="card tile" href="#/level/${lv.id}/${sec.id}" style="--tc:${sec.color}">
        <div class="ic">${sec.icon}</div>
        <h3>${secTitle(sec.id)}</h3>
        <div class="count">${countLabel(lv, sec.id)}</div>
        ${bar(sectionProgress(lv, sec.id), 'lvl-' + lv.id)}
      </a>`).join('')}
    </div>
  </section>`;
}

function viewSection(lid, sec) {
  const lv = level(lid); if (!lv) return notFound();
  const items = itemsOf(lv, sec);
  const s = store.get();
  const head = `<h1>${lv.name} · ${secTitle(sec)}</h1>`;
  if (!items.length) return `<section class="fade-in">${head}<div class="card empty"><div class="big">🛠️</div>${t('coming')}</div></section>`;
  if (sec === 'exam') {
    return `<section class="fade-in">${head}<a class="card row" href="#/info" style="margin-bottom:12px"><div class="num">🎓</div><div class="grow"><div class="title">${t('info')}</div><div class="sub">${t('info_sub')}</div></div><span class="chev">›</span></a><div class="list">${items.map((ex) => {
      const runs = s.exams[ex.id] || []; const last = runs[runs.length - 1];
      const mins = ex.sections.reduce((n, x) => n + x.minutes, 0);
      return `<a class="card row" href="#/exam/${lid}/${ex.id}">
        <div class="grow"><div class="chips" style="margin-bottom:6px"><span class="chip ${ex.provider}">${ex.provider === 'goethe' ? 'Goethe' : 'telc'}</span><span class="chip">⏱ ${mins} ${t('minutes')}</span>${last ? `<span class="chip">✓ ${last.score}/${last.max}</span>` : ''}</div>
        <div class="title">${esc(ex.de)}</div><div class="sub">${ex.sections.map((x) => x.name).join(' · ')}</div></div><span class="chev">›</span></a>`;
    }).join('')}</div></section>`;
  }
  return `<section class="fade-in">${head}<div class="list">${items.map((it, i) => {
    const sub = sec === 'vocab' ? `${it.words.length} ${t('words')} · ${L(it.title)}` : L(it.title);
    const chips = sec === 'writing' ? `<span class="chip">${it.type === 'speak' ? '🗣️ Sprechen' : '✍️ Schreiben'}</span> ` : '';
    return `<a class="card row" href="#/level/${lid}/${sec}/${it.id}">
      <div class="num ${s.done[it.id] ? 'done' : ''}">${s.done[it.id] ? '✓' : i + 1}</div>
      <div class="grow"><div class="title">${esc(it.de)}</div><div class="sub">${chips}${esc(sub)}</div></div><span class="chev">›</span></a>`;
  }).join('')}</div></section>`;
}

function doneButton(id) {
  const d = store.isDone(id);
  return `<button class="btn ${d ? 'ghost' : 'primary'} block" data-done="${esc(id)}">${d ? '✓ ' + t('done') : t('mark_done')}</button>`;
}

function viewItem(lid, sec, iid) {
  const lv = level(lid); if (!lv) return notFound();
  const it = itemsOf(lv, sec).find((x) => x.id === iid); if (!it) return notFound();
  const top = `<div class="chips" style="margin-bottom:8px"><span class="chip">${lv.name}</span><span class="chip">${secTitle(sec)}</span></div><h1>${esc(it.de)}</h1><p class="muted">${esc(L(it.title))}</p>`;
  let body = '';
  if (sec === 'grammar') {
    body = `<div class="card explain">${md(L(it.explain))}</div>
      ${it.table ? `<div class="tbl-wrap" style="margin-top:12px"><table class="tbl"><thead><tr>${it.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${it.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
      <h2>${t('examples')}</h2>
      <div class="card">${it.examples.map((e) => `<div class="ex-line">${say(e.de)}<div><div class="de">${esc(e.de)}</div><div class="tr">${esc(L(e))}</div></div></div>`).join('')}</div>
      ${it.tip ? `<div class="tip" style="margin-top:12px">💡 ${esc(L(it.tip))}</div>` : ''}
      <h2>${t('practice')}</h2>${quizHTML(it.id, it.exercises)}`;
  } else if (sec === 'vocab') {
    body = `<button class="btn ghost block" data-addall="${esc(it.id)}">＋ ${t('add_cards')}</button>
      <div class="list" style="margin-top:12px">${it.words.map((w) => `<div class="card word-row">${say(plainWord(w[0]))}
        <div class="grow"><div class="w ${artClass(w[0])}">${esc(w[0])}</div><div class="m">${esc(lang() === 'bn' ? w[2] : w[1])}</div>${w[3] ? `<div class="m">„${esc(w[3])}" ${say(w[3])}</div>` : ''}</div></div>`).join('')}</div>`;
  } else if (sec === 'reading') {
    body = `<div class="card"><div class="text-block">${esc(it.text)}</div><div class="btn-row">${ttsAvailable() ? `<button class="btn ghost" data-say="${esc(it.text)}">🔊 ${t('play')}</button>` : ''}</div></div>
      <h2>${t('practice')}</h2>${quizHTML(it.id, it.questions)}`;
  } else if (sec === 'listening') {
    body = `<div class="card" style="text-align:center"><div style="font-size:3rem">🎧</div>
      <button class="btn primary" data-dialog>▶ ${t('play')}</button>
      <details style="margin-top:12px;text-align:left"><summary class="muted">Transkript</summary><div class="text-block" style="margin-top:8px">${it.lines.map((l) => `<b>${esc(l.s)}:</b> ${esc(l.t)}`).join('\n')}</div></details></div>
      <h2>${t('practice')}</h2>${quizHTML(it.id, it.questions)}`;
  } else if (sec === 'writing') {
    body = `<div class="chips"><span class="chip ${it.exam}">${it.exam === 'telc' ? 'telc' : it.exam === 'goethe' ? 'Goethe' : 'Goethe · telc'}</span><span class="chip">${it.type === 'speak' ? '🗣️ Sprechen' : '✍️ Schreiben'}</span></div>
      <h2>Aufgabe</h2><div class="card"><div class="de">${esc(it.task)}</div></div>
      ${it.tips ? `<div class="tip" style="margin-top:12px">💡 ${esc(L(it.tips))}</div>` : ''}
      <h2>${t('practice')}</h2><textarea class="input" placeholder="${t('your_text')}" data-draft="${esc(it.id)}">${esc(localStorage.getItem('draft:' + it.id) || '')}</textarea>
      <h2>${t('model_answer')}</h2><details class="card"><summary><b>${t('show_answer')}</b></summary><div class="text-block" style="margin-top:10px">${esc(it.model)}</div><div class="btn-row">${ttsAvailable() ? `<button class="btn ghost" data-say="${esc(it.model)}">🔊 ${t('play')}</button>` : ''}</div></details>`;
  } else if (sec === 'redemittel') {
    body = `<div class="card">${it.phrases.map((p) => `<div class="ex-line">${say(p[0].replace(/…/g, ''))}<div><div class="de">${esc(p[0])}</div><div class="tr">${esc(lang() === 'bn' ? p[2] : p[1])}</div></div></div>`).join('')}</div>`;
  }
  return `<section class="fade-in lesson">${top}${body}<div style="margin-top:18px">${doneButton(it.id)}</div></section>`;
}

// ---------- exam runner ----------
let examState = null;
function viewExam(lid, eid) {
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

// ---------- flashcards ----------
function allWords() {
  const map = {};
  LEVELS.forEach((lv) => lv.data.vocab.forEach((th) => th.words.forEach((w) => { map['v:' + plainWord(w[0])] = { de: w[0], en: w[1], bn: w[2], ex: w[3], lvl: lv.name }; })));
  WORDS.forEach((w) => { map['w:' + w.id] = { de: w.de, en: w.en, bn: w.bn, ex: w.ex?.[0]?.[0] || (w.ex && w.ex['Präsens'] ? w.ex['Präsens'][0] : ''), lvl: (w.lvl || '').toUpperCase() }; });
  store.get().srs.custom.forEach((c) => { map[c.id] = { de: c.de, en: c.meaning, bn: c.meaning, ex: c.ex, lvl: '★' }; });
  return map;
}
let fcShow = false;
function viewFlashcards() {
  const due = dueIds(); const words = allWords();
  const total = Object.keys(store.get().srs.cards).length;
  const id = due.find((d) => words[d]);
  let main;
  if (!total) main = `<div class="card empty"><div class="big">🃏</div><p>${lang() === 'bn' ? 'এখনো কোনো কার্ড নেই। শব্দভান্ডার থেকে শব্দ যোগ করো বা নিজের শব্দ লেখো।' : 'No cards yet. Add words from Vocabulary or write your own.'}</p></div>`;
  else if (!id) main = `<div class="card empty"><div class="big">🎉</div><p>${t('no_due')}</p></div>`;
  else {
    const w = words[id];
    main = `<div class="muted small" style="text-align:center;margin-bottom:8px">${due.length} ${t('due')}</div>
      <div class="card flash" data-flip><div><div class="${artClass(w.de)}">${esc(w.de)}</div>${fcShow ? `<div class="back">${esc(lang() === 'bn' ? w.bn : w.en)}</div>${w.ex ? `<div class="back muted small">„${esc(w.ex)}"</div>` : ''}` : ''}</div></div>
      <div class="btn-row" style="justify-content:center">${say(plainWord(w.de))}</div>
      ${fcShow ? `<div class="rate">${['again', 'hard', 'good', 'easy'].map((g, i) => `<button class="btn r-${g}" data-rate="${i}" data-id="${esc(id)}">${t(g)}<small>${nextLabel(id, i)}</small></button>`).join('')}</div>`
        : `<button class="btn primary block" style="margin-top:12px" data-flip>${t('show_answer')}</button>`}`;
  }
  return `<section class="fade-in"><h1>${t('flashcards')}</h1>${main}
    <div class="section-title"><h2>${t('add_word')}</h2></div>
    <form class="card" id="addWord"><label class="lbl">Deutsch</label><input class="input" name="de" required placeholder="z. B. die Erfahrung, -en">
      <label class="lbl">${lang() === 'bn' ? 'অর্থ' : 'Meaning'}</label><input class="input" name="meaning" required>
      <label class="lbl">Beispiel</label><input class="input" name="ex">
      <div class="btn-row"><button class="btn primary block">${t('save')}</button></div></form></section>`;
}

// ---------- verbs ----------
function viewVerbs(q = '') {
  const list = VERBS.filter((v) => !q || v.inf.includes(q.toLowerCase()) || v.en.includes(q) || v.bn.includes(q));
  return `<section class="fade-in"><h1>${t('verbs')}</h1>
    <input class="input search-box" id="verbQ" placeholder="z. B. fahren" value="${esc(q)}">
    <div class="list" style="margin-top:12px">${list.map((v) => `<a class="card row" href="#/verbs/${encodeURIComponent(v.inf)}"><div class="grow"><div class="title">${esc(v.inf)}</div><div class="sub">${esc(lang() === 'bn' ? v.bn : v.en)} · ${v.aux === 'sein' ? 'ist' : 'hat'} ${esc(conjugate(v)['Perfekt'][2].split(' ')[1])}</div></div><span class="chip">${(v.lvl || '').toUpperCase()}</span><span class="chev">›</span></a>`).join('')}</div></section>`;
}
function viewVerb(inf) {
  const v = VERBS.find((x) => x.inf === inf); if (!v) return notFound();
  if (v.ex) return `<section class="fade-in">${wordHead(v)}${wordDetail(v, { compact: false })}</section>`;
  const c = conjugate(v);
  return `<section class="fade-in"><div class="row" style="padding:0;gap:10px"><h1 style="margin:0">${esc(v.inf)}</h1>${say(v.inf)}</div><p class="muted">${esc(lang() === 'bn' ? v.bn : v.en)}</p>
    ${Object.entries(c).map(([tense, forms]) => `<h2>${tense}</h2><div class="tbl-wrap"><table class="tbl"><tbody>${forms.map((f, i) => `<tr><td class="muted">${PERSONS[i]}</td><td><b>${esc(f)}</b></td><td style="width:40px">${say(`${PERSONS[i].split('/')[0]} ${f}`)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</section>`;
}

// ---------- search ----------
let searchIndex = null;
function buildIndex() {
  const idx = [];
  LEVELS.forEach((lv) => {
    const d = lv.data;
    d.grammar.forEach((g) => idx.push({ k: `${g.de} ${g.title.en} ${g.title.bn}`, title: g.de, sub: `${lv.name} · ${t('grammar')}`, href: `#/level/${lv.id}/grammar/${g.id}` }));
    d.vocab.forEach((th) => th.words.forEach((w) => idx.push({ k: w.join(' '), title: w[0], sub: `${lv.name} · ${lang() === 'bn' ? w[2] : w[1]}`, href: `#/level/${lv.id}/vocab/${th.id}` })));
    d.reading.forEach((r) => idx.push({ k: `${r.de} ${r.text}`, title: r.de, sub: `${lv.name} · ${t('reading')}`, href: `#/level/${lv.id}/reading/${r.id}` }));
    d.listening.forEach((r) => idx.push({ k: `${r.de} ${r.title.en}`, title: r.de, sub: `${lv.name} · ${t('listening')}`, href: `#/level/${lv.id}/listening/${r.id}` }));
    d.writing.forEach((r) => idx.push({ k: `${r.de} ${r.task}`, title: r.de, sub: `${lv.name} · ${t('writing')}`, href: `#/level/${lv.id}/writing/${r.id}` }));
    d.redemittel.forEach((r) => r.phrases.forEach((p) => idx.push({ k: p.join(' '), title: p[0], sub: `${lv.name} · ${t('redemittel')}`, href: `#/level/${lv.id}/redemittel/${r.id}` })));
  });
  WORDS.forEach((w) => idx.push({ k: `${w.de} ${w.en} ${w.bn}`, title: w.de, sub: `${t('daily')} · ${meaning(w)}`, href: `#/daily/word/${encodeURIComponent(w.id)}` }));
  INFO.forEach((p) => idx.push({ k: `${p.de} ${p.title.bn} ${p.title.en} ${p.md}`, title: L(p.title), sub: t('info'), href: `#/info/${p.id}` }));
  VERBS.forEach((v) => idx.push({ k: `${v.inf} ${v.en} ${v.bn}`, title: v.inf, sub: t('verbs'), href: `#/verbs/${encodeURIComponent(v.inf)}` }));
  return idx;
}
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
function searchResults(q) {
  if (!q.trim()) return '';
  searchIndex = searchIndex || buildIndex();
  const n = norm(q.trim());
  const res = searchIndex.filter((r) => norm(r.k).includes(n)).slice(0, 60);
  if (!res.length) return `<div class="empty">${t('no_results')}</div>`;
  return res.map((r) => `<a class="card row" href="${r.href}"><div class="grow"><div class="title">${esc(r.title)}</div><div class="sub">${esc(r.sub)}</div></div><span class="chev">›</span></a>`).join('');
}
function viewSearch() {
  return `<section class="fade-in"><h1>${t('search')}</h1><input class="input search-box" id="q" type="search" placeholder="${t('search_ph')}" autocomplete="off"><div class="list" id="results" style="margin-top:12px"></div></section>`;
}

// ---------- settings ----------
function viewSettings() {
  const s = store.get().settings;
  const seg = (name, opts) => `<div class="seg">${opts.map(([v, label]) => `<button data-set="${name}" data-val="${v}" class="${String(s[name]) === String(v) ? 'on' : ''}">${label}</button>`).join('')}</div>`;
  return `<section class="fade-in"><h1>${t('settings')}</h1>
    <div class="card"><label class="lbl">${t('language')}</label>${seg('lang', [['bn', 'বাংলা'], ['en', 'English']])}
      <label class="lbl">${t('theme')}</label>${seg('theme', [['light', t('light')], ['dark', t('dark')], ['auto', t('auto')]])}
      <label class="lbl">${t('speech_rate')}</label>${seg('rate', [[0.7, '0.7×'], [0.9, '0.9×'], [1, '1×']])}
      ${ttsAvailable() ? `<div class="btn-row"><button class="btn ghost" data-say="Guten Tag! Ich lerne Deutsch.">🔊 Test</button></div>` : ''}</div>
    <div class="section-title"><h2>${t('backup')}</h2></div>
    <div class="card"><p class="muted small">${lang() === 'bn' ? 'তোমার প্রোগ্রেস শুধু এই ফোনে সেভ থাকে। ফোন বদলানোর আগে ব্যাকআপ ফাইল ডাউনলোড করে রাখো।' : 'Your progress is stored only on this device. Download a backup before switching phones.'}</p>
      <div class="btn-row"><button class="btn ghost" data-export>⬇ ${t('export')}</button><label class="btn ghost">⬆ ${t('import')}<input type="file" accept="application/json" data-import hidden></label></div>
      <div class="btn-row"><button class="btn ghost" style="color:var(--bad)" data-reset>${t('reset')}</button></div></div>
    <p class="muted small" style="text-align:center;margin-top:20px">Deutsch A2–B2 · v1.0</p></section>`;
}


// ---------- daily word trainer ----------
const TENSE_BN = { 'Präsens': 'বর্তমান কাল', 'Präteritum': 'অতীত (লেখার ভাষায়)', 'Perfekt': 'অতীত (কথ্য ভাষায়)', 'Plusquamperfekt': 'অতীতের আগের অতীত', 'Futur I': 'ভবিষ্যৎ কাল', 'Konjunktiv II': 'কল্পনা / ভদ্র অনুরোধ' };
const TENSE_EN = { 'Präsens': 'present', 'Präteritum': 'simple past (written)', 'Perfekt': 'past (spoken)', 'Plusquamperfekt': 'past perfect', 'Futur I': 'future', 'Konjunktiv II': 'conditional / polite' };
const TYPE_LABEL = { v: 'Verb', n: 'Nomen', a: 'Adjektiv', x: 'Wort' };
const meaning = (w) => (lang() === 'bn' ? w.bn || w.en : w.en || w.bn);
const learnedMap = () => store.get().daily.learned;
const learnedToday = () => Object.values(learnedMap()).filter((d) => d === store.today()).length;
const dailyLevels = () => { const l = store.get().daily.levels; return l && l.length ? l : ['a2', 'b1', 'b2']; };
// New words: one from the curated list (verbs with all tenses, nouns, adjectives), then two from the level vocabulary,
// only from the levels the learner switched on.
const nextNewWord = () => {
  const lv = dailyLevels(); const L = learnedMap();
  const pick = (t) => CURATED.find((w) => w.t === t && lv.includes(w.lvl) && !L[w.id]);
  const k = Object.keys(L).filter((id) => !id.startsWith('lv:')).length;
  const order = ['v', 'n', 'v', 'a', 'n'];
  let cw; for (let i = 0; i < order.length && !cw; i++) cw = pick(order[(k + i) % order.length]);
  const c = cw ? [cw] : [];
  const l = LEVEL_WORDS.filter((w) => lv.includes(w.lvl) && !L[w.id]);
  const n = Object.keys(L).length;
  if (!c.length || !l.length) return c[0] || l[0];
  return n % 3 === 0 ? c[0] : l[0];
};
const dueWordIds = () => dueIds().filter((id) => id.startsWith('w:') && wordById(id.slice(2)));
const exLine = (e) => `<div class="ex-line">${say(e[0])}<div><div class="de">${esc(e[0])}</div>${e[1] || e[2] ? `<div class="tr">${esc(lang() === 'bn' ? e[1] || e[2] : e[2] || e[1])}</div>` : ''}</div></div>`;

function wordHead(w) {
  return `<div class="word-hero card"><div class="chips"><span class="chip">${TYPE_LABEL[w.t]}</span><span class="chip">${(w.lvl || '').toUpperCase()}</span>${w.theme ? `<span class="chip">${esc(w.theme)}</span>` : ''}</div>
    <div class="row" style="padding:10px 0 0;gap:12px"><div class="big-word ${artClass(w.de)}">${esc(w.de)}</div>${say(w.t === 'v' ? w.inf : w.de)}</div>
    <div class="meaning">${esc(meaning(w))}</div></div>`;
}

function wordDetail(w, { compact = false } = {}) {
  let body = '';
  if (w.t === 'v') {
    const c = conjugate(w);
    body = Object.entries(c).map(([tense, forms]) => {
      const e = w.ex && w.ex[tense];
      if (compact && !['Präsens', 'Präteritum', 'Perfekt', 'Futur I'].includes(tense)) return '';
      return `<div class="card tense-card"><div class="tense-head"><b>${tense}</b><span class="muted small">${lang() === 'bn' ? TENSE_BN[tense] : TENSE_EN[tense]}</span></div>
        <div class="forms">${forms.map((f, i) => `<div><span class="muted">${PERSONS[i]}</span> <b>${esc(f)}</b></div>`).join('')}</div>
        ${e ? exLine(e) : ''}</div>`;
    }).join('');
  } else if (w.t === 'n') {
    body = `<div class="card"><div class="forms forms-2"><div><span class="muted">Singular</span> <b class="${artClass(w.de)}">${esc(w.de)}</b></div><div><span class="muted">Plural</span> <b>${esc(w.pl || '–')}</b></div></div></div>
      ${w.ex?.length ? `<div class="card" style="margin-top:10px">${w.ex.map(exLine).join('')}</div>` : ''}`;
  } else if (w.t === 'a') {
    body = `<div class="card"><div class="forms forms-3"><div><span class="muted">Positiv</span> <b>${esc(w.de)}</b></div><div><span class="muted">Komparativ</span> <b>${esc(w.comp)}</b></div><div><span class="muted">Superlativ</span> <b>${esc(w.sup)}</b></div></div></div>
      ${w.ex?.length ? `<div class="card" style="margin-top:10px">${w.ex.map(exLine).join('')}</div>` : ''}`;
  } else if (w.ex?.length) body = `<div class="card">${w.ex.map(exLine).join('')}</div>`;
  const fam = w.fam?.length ? `<h3 style="margin-top:16px">${t('word_family')}</h3><div class="chips">${w.fam.map((f) => `<span class="chip">${esc(f)}</span>`).join('')}</div>` : '';
  const own = localStorage.getItem('sent:' + w.id) || '';
  const sentence = compact ? (own ? `<div class="tip" style="margin-top:12px">✍️ ${esc(own)}</div>` : '')
    : `<h3 style="margin-top:16px">${t('own_sentence')}</h3><textarea class="input small-ta" data-sent="${esc(w.id)}" placeholder="${t('own_sentence_ph')}">${esc(own)}</textarea>`;
  return `<div class="word-detail">${body}${fam}${sentence}</div>`;
}

function viewDaily() {
  const d = store.get().daily;
  const done = learnedToday(); const goal = d.goal;
  const total = Object.keys(d.learned).length; const due = dueWordIds().length;
  const next = nextNewWord();
  const recent = Object.entries(d.learned).sort((a, b) => (a[1] < b[1] ? 1 : -1)).slice(0, 30).map(([id]) => wordById(id)).filter(Boolean);
  return `<section class="fade-in"><h1>${t('daily')}</h1><p class="muted">${t('daily_sub')}</p>
    <div class="card daily-hero"><div class="row" style="padding:0"><div class="grow"><div class="muted small">${t('new_today')}</div><div class="daily-count">${done} <span>/ ${goal}</span></div></div><div style="font-size:2.4rem">${done >= goal ? '🏆' : '🌱'}</div></div>
      ${bar(Math.min(100, (done / goal) * 100))}
      ${next ? `<a class="btn primary block" style="margin-top:14px" href="#/daily/learn">${done >= goal ? t('learn_more') : t('start_learning')} →</a>` : `<p class="muted">${t('all_learned')}</p>`}</div>
    <div class="grid grid-2" style="margin-top:12px">
      <a class="card tile" href="#/daily/review" style="--tc:var(--c-listening)"><div class="ic">🔁</div><h3>${t('review')}</h3><div class="count">${due} ${t('review_due')}</div></a>
      <a class="card tile" href="#/flashcards" style="--tc:var(--c-vocab)"><div class="ic">🃏</div><h3>${t('flashcards')}</h3><div class="count">${t('all_cards')}</div></a>
    </div>
    <div class="card" style="margin-top:12px"><label class="lbl" style="margin-top:0">${t('daily_goal')}</label><div class="seg">${[5, 10, 15, 20].map((n) => `<button data-goal="${n}" class="${goal === n ? 'on' : ''}">${n}</button>`).join('')}</div>
      <label class="lbl">${t('word_levels')}</label><div class="seg">${['a2', 'b1', 'b2'].map((l) => `<button data-dlvl="${l}" class="${dailyLevels().includes(l) ? 'on' : ''}">${l.toUpperCase()} <span class="muted small">${WORDS.filter((w) => w.lvl === l).length}</span></button>`).join('')}</div></div>
    ${recent.length ? `<div class="section-title"><h2>${t('learned_words')} (${total})</h2></div><div class="chips">${recent.map((w) => `<a class="chip" href="#/daily/word/${encodeURIComponent(w.id)}">${esc(w.de)}</a>`).join('')}</div>` : ''}
  </section>`;
}

let moreUntil = 0;
function viewLearn() {
  const done = learnedToday(); const goal = store.get().daily.goal;
  const w = nextNewWord();
  if (!w) return `<section class="fade-in"><div class="card empty"><div class="big">🎓</div>${t('all_learned')}</div></section>`;
  if (done >= Math.max(goal, moreUntil) && done > 0) {
    return `<section class="fade-in"><div class="card empty"><div class="big">🎉</div><h2>${t('goal_done')}</h2><p>${done} ${t('words')}</p>
      <div class="btn-row" style="justify-content:center"><button class="btn primary" data-more>${t('learn_more')}</button><a class="btn ghost" href="#/daily/review">🔁 ${t('review')}</a></div></div></section>`;
  }
  return `<section class="fade-in"><div class="muted small" style="margin-bottom:8px">${t('new_today')}: ${done + 1} / ${Math.max(goal, moreUntil)}</div>
    ${wordHead(w)}${wordDetail(w)}
    <div class="sticky-cta"><button class="btn primary block" data-learned="${esc(w.id)}">${t('learned_next')}</button></div></section>`;
}

// Review with varied quiz modes: 0 flip & self-rate, 1 meaning MCQ, 2 type the word, 3 listen & choose.
let rv = null;
function pickOptions(w, key) {
  const pool = WORDS.filter((x) => x.id !== w.id && x.t === w.t && (key === 'de' || meaning(x) !== meaning(w)));
  const opts = [];
  while (opts.length < 3 && pool.length) opts.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
  opts.splice(Math.floor(Math.random() * 4), 0, w);
  return opts;
}
function viewReview() {
  const due = dueWordIds();
  if (!rv || rv.answered === null && !due.includes(rv.id)) {
    const id = due[0];
    if (!id) return `<section class="fade-in"><h1>${t('review')}</h1><div class="card empty"><div class="big">🎉</div><p>${t('no_due')}</p><a class="btn ghost" href="#/daily">←</a></div></section>`;
    const w = wordById(id.slice(2));
    const card = store.get().srs.cards[id];
    const mode = ttsAvailable() ? (card.reps + Object.keys(store.get().srs.cards).length) % 4 : (card.reps % 3);
    rv = { id, w, mode, answered: null, opts: mode === 1 || mode === 3 ? pickOptions(w, mode === 3 ? 'de' : 'm') : null };
  }
  const { w, mode, answered } = rv;
  const left = dueWordIds().length;
  let q = '';
  if (mode === 0) q = `<div class="card flash" data-rvflip><div><div class="${artClass(w.de)}">${esc(w.de)}</div>${answered !== null ? `<div class="back">${esc(meaning(w))}</div>` : `<div class="muted small" style="margin-top:10px">${t('show_answer')}</div>`}</div></div>`;
  if (mode === 1) q = `<div class="card"><div class="muted small">${t('choose_meaning')}</div><div class="big-word ${artClass(w.de)}" style="margin:8px 0 14px">${esc(w.de)} ${say(w.t === 'v' ? w.inf : w.de)}</div><div class="opts">${rv.opts.map((o, i) => `<button class="opt ${answered !== null ? (o.id === w.id ? 'correct' : answered === i ? 'wrong' : '') : ''}" data-rvopt="${i}">${esc(meaning(o))}</button>`).join('')}</div></div>`;
  if (mode === 2) q = `<div class="card"><div class="muted small">${t('type_word')}</div><div class="meaning" style="margin:8px 0 14px">${esc(meaning(w))}</div>
    <form id="rvType"><input class="input" id="rvInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${w.t === 'n' ? 'der/die/das …' : '…'}" ${answered !== null ? 'disabled' : ''} value="${esc(rv.typed || '')}"><div class="btn-row">${answered === null ? `<button class="btn primary block">${t('check')}</button>` : ''}</div></form></div>`;
  if (mode === 3) q = `<div class="card" style="text-align:center"><div class="muted small">${t('listen_choose')}</div><button class="btn primary" style="margin:12px 0" data-say="${esc(w.t === 'v' ? w.inf : w.de)}">🔊 ${t('play')}</button><div class="opts" style="text-align:left">${rv.opts.map((o, i) => `<button class="opt ${answered !== null ? (o.id === w.id ? 'correct' : answered === i ? 'wrong' : '') : ''}" data-rvopt="${i}">${esc(o.de)}</button>`).join('')}</div></div>`;
  let after = '';
  if (answered !== null) {
    const ok = rv.correct;
    after = (mode === 0
      ? `<div class="rate">${['again', 'hard', 'good', 'easy'].map((g, i) => `<button class="btn r-${g}" data-rvrate="${i}">${t(g)}<small>${nextLabel(rv.id, i)}</small></button>`).join('')}</div>`
      : `<div class="feedback" style="margin-top:12px">${ok ? t('correct') : `${t('wrong')} <b>${esc(w.de)}</b> = ${esc(meaning(w))}`}</div><button class="btn primary block" style="margin-top:12px" data-rvnext>${t('next_word')}</button>`)
      + `<div style="margin-top:14px">${wordDetail(w, { compact: true })}</div>`;
  }
  return `<section class="fade-in"><div class="row" style="padding:0 0 10px"><h1 class="grow" style="margin:0">${t('review')}</h1><span class="chip">${left} ${t('review_due')}</span></div>${q}${after}</section>`;
}
const normWord = (s) => s.toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]/g, '').trim();
function answerReview(i, typed) {
  if (!rv || rv.answered !== null) return;
  if (rv.mode === 2) { rv.typed = typed; const want = normWord(rv.w.de); const got = normWord(typed); rv.correct = got === want || got === normWord(rv.w.de.replace(/^(der|die|das|sich)\s/, '')) && rv.w.t !== 'n'; rv.answered = 0; }
  else if (rv.mode === 0) { rv.answered = 0; return; }
  else { rv.answered = i; rv.correct = rv.opts[i].id === rv.w.id; }
  if (rv.w.t === 'n' && rv.mode === 2 && !rv.correct && normWord(typed) === normWord(rv.w.de.replace(/^(der|die|das)\s/, ''))) rv.articleOnly = true;
}

function viewWord(id) {
  const w = wordById(id); if (!w) return notFound();
  return `<section class="fade-in">${wordHead(w)}${wordDetail(w)}</section>`;
}

// ---------- info pages ----------
function viewInfoList() {
  return `<section class="fade-in"><h1>${t('info')}</h1><p class="muted">${t('info_sub')}</p>
    <div class="list">${INFO.map((p) => `<a class="card row" href="#/info/${p.id}"><div class="num">${p.icon || 'ℹ️'}</div><div class="grow"><div class="title">${esc(L(p.title))}</div><div class="sub">${esc(p.de)}${p.updated ? ' · ' + esc(p.updated) : ''}</div></div><span class="chev">›</span></a>`).join('')}</div></section>`;
}
function viewInfo(id) {
  const p = INFO.find((x) => x.id === id); if (!p) return notFound();
  return `<section class="fade-in lesson info-page"><div class="chips" style="margin-bottom:8px"><span class="chip">${t('info')}</span>${p.updated ? `<span class="chip">${esc(p.updated)}</span>` : ''}</div>
    <h1>${esc(L(p.title))}</h1><div class="card">${mdPage(p.md)}</div></section>`;
}

const notFound = () => `<div class="card empty"><div class="big">🤔</div>404</div>`;

// ---------- router ----------
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const [a, b, c, d] = parts;
  if (a !== 'exam') { clearInterval(timerId); }
  let html, nav = 'home';
  if (!a) html = viewHome();
  else if (a === 'level' && d) html = viewItem(b, c, d);
  else if (a === 'level' && c) html = viewSection(b, c);
  else if (a === 'level') html = viewLevel(b);
  else if (a === 'exam') html = viewExam(b, c);
  else if (a === 'flashcards') { html = viewFlashcards(); nav = 'daily'; }
  else if (a === 'verbs' && b) { html = viewVerb(b); nav = 'verbs'; }
  else if (a === 'verbs') { html = viewVerbs(); nav = 'verbs'; }
  else if (a === 'search') { html = viewSearch(); nav = 'search'; }
  else if (a === 'daily' && b === 'learn') { html = viewLearn(); nav = 'daily'; }
  else if (a === 'daily' && b === 'review') { html = viewReview(); nav = 'daily'; }
  else if (a === 'daily' && b === 'word') { html = viewWord(c); nav = 'daily'; }
  else if (a === 'daily') { html = viewDaily(); nav = 'daily'; }
  else if (a === 'info' && b) html = viewInfo(b);
  else if (a === 'info') html = viewInfoList();
  else if (a === 'settings') { html = viewSettings(); nav = 'settings'; }
  else html = notFound();
  return { html, nav, parts };
}

function render() {
  stop();
  const { html, nav, parts } = route();
  app.innerHTML = html;
  document.querySelectorAll('.bottomnav a').forEach((el) => el.classList.toggle('active', el.dataset.nav === nav));
  document.getElementById('backBtn').hidden = parts.length === 0;
  document.getElementById('langBtn').textContent = lang() === 'bn' ? 'বাং' : 'EN';
  afterRender(parts);
}

function afterRender(parts) {
  const [a, b, c, d] = parts;
  if (a === 'level' && d) {
    const lv = level(b); const it = itemsOf(lv, c).find((x) => x.id === d);
    if (it) {
      const qs = it.exercises || it.questions;
      if (qs) bindQuiz(app, it.id, qs, (sc, mx) => store.saveQuiz(it.id, sc, mx));
      const dlg = app.querySelector('[data-dialog]'); if (dlg) dlg.onclick = () => speak(it.lines);
      const ta = app.querySelector('[data-draft]'); if (ta) ta.oninput = () => localStorage.setItem('draft:' + it.id, ta.value);
    }
  }
  if (a === 'exam' && examState?.phase === 'run') {
    const lv = level(b); const ex = lv.data.exams.find((e) => e.id === c);
    startTimer(ex.sections[examState.sec].minutes, () => { toast('⏱ Zeit ist um!'); nextExamSection(ex); });
  }
  app.querySelectorAll('[data-sent]').forEach((ta) => { ta.oninput = () => localStorage.setItem('sent:' + ta.dataset.sent, ta.value); });
  if (a === 'daily' && b === 'review') {
    const f = app.querySelector('#rvType');
    if (f) { const inp = f.querySelector('input'); if (rv.answered === null) inp.focus(); f.onsubmit = (e) => { e.preventDefault(); answerReview(null, inp.value); render(); }; }
  }
  if (a === 'search') {
    const q = app.querySelector('#q'); const out = app.querySelector('#results');
    q.value = sessionStorage.getItem('q') || ''; out.innerHTML = searchResults(q.value);
    q.oninput = () => { sessionStorage.setItem('q', q.value); out.innerHTML = searchResults(q.value); };
    q.focus();
  }
  if (a === 'verbs' && !b) {
    const q = app.querySelector('#verbQ');
    q.oninput = () => { const v = q.value; app.innerHTML = viewVerbs(v); afterRender(parts); const n = app.querySelector('#verbQ'); n.focus(); n.setSelectionRange(v.length, v.length); };
  }
  if (a === 'flashcards') {
    const f = app.querySelector('#addWord');
    f.onsubmit = (e) => { e.preventDefault(); const fd = new FormData(f); addCustom({ de: fd.get('de').trim(), meaning: fd.get('meaning').trim(), ex: fd.get('ex').trim() }); toast(t('added')); render(); };
  }
}

function nextExamSection(ex) {
  clearInterval(timerId);
  if (examState.sec < ex.sections.length - 1) { examState.sec++; render(); window.scrollTo(0, 0); return; }
  examState.phase = 'result';
  let score = 0, max = 0;
  ex.sections.forEach((s, si) => s.parts.forEach((p, pi) => (p.questions || []).forEach((q, qi) => { max++; if (examState.answers[`${si}-${pi}-${qi}`] === q.answer) score++; })));
  store.saveExam(ex.id, { score, max });
  render(); window.scrollTo(0, 0);
}

// ---------- global events ----------
document.addEventListener('click', (e) => {
  const sayBtn = e.target.closest('[data-say]');
  if (sayBtn) { sayBtn.classList.add('playing'); speak(sayBtn.dataset.say, { onend: () => sayBtn.classList.remove('playing') }); return; }
  const done = e.target.closest('[data-done]');
  if (done) { store.markDone(done.dataset.done, !store.isDone(done.dataset.done)); render(); return; }
  const addAll = e.target.closest('[data-addall]');
  if (addAll) {
    const th = LEVELS.flatMap((l) => l.data.vocab).find((x) => x.id === addAll.dataset.addall);
    let n = 0; th.words.forEach((w) => { if (addCard('v:' + plainWord(w[0]))) n++; });
    store.save(); toast(`${t('added')} (+${n})`); return;
  }
  if (e.target.closest('[data-flip]')) { fcShow = true; render(); return; }
  const learned = e.target.closest('[data-learned]');
  if (learned) { const id = learned.dataset.learned; store.get().daily.learned[id] = store.today(); addCard('w:' + id); store.touch(); store.save(); render(); window.scrollTo(0, 0); return; }
  if (e.target.closest('[data-more]')) { moreUntil = learnedToday() + 5; render(); return; }
  const dl = e.target.closest('[data-dlvl]');
  if (dl) { const d = store.get().daily; const cur = new Set(dailyLevels()); const l = dl.dataset.dlvl; if (cur.has(l)) { if (cur.size > 1) cur.delete(l); } else cur.add(l); d.levels = ['a2', 'b1', 'b2'].filter((x) => cur.has(x)); store.save(); render(); return; }
  const goalBtn = e.target.closest('[data-goal]');
  if (goalBtn) { store.get().daily.goal = +goalBtn.dataset.goal; store.save(); render(); return; }
  const rvo = e.target.closest('[data-rvopt]');
  if (rvo) { answerReview(+rvo.dataset.rvopt); render(); return; }
  if (e.target.closest('[data-rvflip]') && rv && rv.answered === null) { answerReview(); render(); return; }
  const rvr = e.target.closest('[data-rvrate]');
  if (rvr) { review(rv.id, +rvr.dataset.rvrate); rv = null; render(); window.scrollTo(0, 0); return; }
  if (e.target.closest('[data-rvnext]')) { review(rv.id, rv.correct ? 2 : 0); rv = null; render(); window.scrollTo(0, 0); return; }
  const rate = e.target.closest('[data-rate]');
  if (rate) { review(rate.dataset.id, +rate.dataset.rate); fcShow = false; render(); return; }
  const set = e.target.closest('[data-set]');
  if (set) {
    const k = set.dataset.set; let v = set.dataset.val; if (k === 'rate') v = +v;
    store.setting(k, v); if (k === 'theme') applyTheme(); searchIndex = null; render(); return;
  }
  if (e.target.closest('[data-export]')) {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `deutsch-backup-${store.today()}.json`; a.click(); return;
  }
  if (e.target.closest('[data-reset]')) { if (confirm('?')) { store.reset(); render(); } return; }
  // exam
  if (e.target.closest('[data-exam-start]')) { examState.phase = 'run'; render(); window.scrollTo(0, 0); return; }
  const eo = e.target.closest('[data-eo]');
  if (eo) {
    const qEl = eo.closest('[data-eq]'); qEl.querySelectorAll('.opt').forEach((x) => x.classList.remove('sel')); eo.classList.add('sel');
    examState.answers[`${examState.sec}-${qEl.dataset.eq}`] = +eo.dataset.eo; return;
  }
  const ea = e.target.closest('[data-exam-audio]');
  if (ea) { const lv = level(examState.lid); const ex = lv.data.exams.find((x) => x.id === examState.id); speak(ex.sections[examState.sec].parts[+ea.dataset.examAudio].audio); return; }
  if (e.target.closest('[data-exam-next]')) { const lv = level(examState.lid); nextExamSection(lv.data.exams.find((x) => x.id === examState.id)); return; }
});
document.addEventListener('change', (e) => {
  if (e.target.matches('[data-import]')) {
    const file = e.target.files[0]; if (!file) return;
    file.text().then((txt) => { try { store.importJSON(txt); applyTheme(); toast('✓'); render(); } catch { toast('✗ Datei ungültig'); } });
  }
});
document.getElementById('backBtn').onclick = () => (history.length > 1 ? history.back() : (location.hash = '#/'));
document.getElementById('langBtn').onclick = () => { store.setting('lang', lang() === 'bn' ? 'en' : 'bn'); searchIndex = null; render(); };
document.getElementById('themeBtn').onclick = () => {
  const cur = document.documentElement.dataset.theme; store.setting('theme', cur === 'dark' ? 'light' : 'dark'); applyTheme();
};
function applyTheme() {
  let th = store.get().settings.theme;
  if (th === 'auto') th = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = th;
  document.querySelector('meta[name=theme-color]').content = th === 'dark' ? '#0f1218' : '#1f2937';
}

window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/exam')) examState = null; fcShow = false; render(); window.scrollTo(0, 0); });
applyTheme();
render();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    if (!navigator.serviceWorker.controller) reg.addEventListener('updatefound', () => {
      reg.installing?.addEventListener('statechange', (ev) => { if (ev.target.state === 'activated') toast(t('offline_ready')); });
    });
    // Check for a new version whenever the app comes back to the foreground.
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
  }).catch(() => {});
  // When a new version takes over, reload once so the update shows (not in the middle of a mock test).
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded || location.hash.startsWith('#/exam')) return;
    reloaded = true; location.reload();
  });
}
