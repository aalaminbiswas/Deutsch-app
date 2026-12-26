// Library: levels, their sections and single topics (grammar, vocabulary, reading ...).
import { store } from '../store.js';
import { t, L, lang } from '../i18n.js';
import { speak, ttsAvailable } from '../tts.js';
import { addCard } from '../srs.js';
import { isWordCard } from '../game/grammar.js';
import { LEVELS, SECTIONS, level } from '../../data/levels.js';
import VERBS from '../../data/words/verbs.js';
import INFO from '../../data/info.js';
import RULES from '../../data/rules.js';
import { openMistakes } from '../game/mistakes.js';
import { EXAMPLES, wordByHead } from '../../data/words/index.js';
import { esc, md, say, bar, artClass, plainWord, table, toast, notFound } from '../ui.js';
import { quizHTML, bindQuiz } from './quiz.js';
import { bindRecorder, recorderHTML } from '../game/scenes.js';
import { factsHTML, checklistHTML, bindChecklists } from '../selfcheck.js';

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

export function viewLibrary() {
  const s = store.get();
  return `<section class="fade-in">
    <h1>${t('library')}</h1><p class="muted">${t('library_sub')}</p>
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
      <a class="card tile" href="#/flashcards" style="--tc:var(--c-vocab)"><div class="ic">🃏</div><h3>${t('flashcards')}</h3><div class="count">${Object.keys(s.srs.cards).filter((id) => isWordCard(id)).length}</div></a>
      <a class="card tile" href="#/verbs" style="--tc:var(--c-grammar)"><div class="ic">🔁</div><h3>${t('verbs')}</h3><div class="count">${VERBS.length}</div></a>
      <a class="card tile" href="#/mistakes" style="--tc:var(--c-exam)"><div class="ic">📓</div><h3>${t('mistakes')}</h3><div class="count">${openMistakes().length}</div></a>
      <a class="card tile" href="#/rules" style="--tc:var(--c-grammar)"><div class="ic">🧩</div><h3>${t('rules')}</h3><div class="count">${RULES.length}</div></a>
      <a class="card tile" href="#/search" style="--tc:var(--c-reading)"><div class="ic">🔍</div><h3>${t('search')}</h3><div class="count">A2–B2</div></a>
    </div>
  </section>`;
}

export function viewLevel(id) {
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

export function viewSection(lid, sec) {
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

const factsFor = (it) => ({ words: it.words, kind: it.check });

export function viewItem(lid, sec, iid) {
  const lv = level(lid); if (!lv) return notFound();
  const it = itemsOf(lv, sec).find((x) => x.id === iid); if (!it) return notFound();
  const top = `<div class="chips" style="margin-bottom:8px"><span class="chip">${lv.name}</span><span class="chip">${secTitle(sec)}</span></div><h1>${esc(it.de)}</h1><p class="muted">${esc(L(it.title))}</p>`;
  let body = '';
  if (sec === 'grammar') {
    body = `<div class="card explain">${md(L(it.explain))}</div>
      ${table(it.table)}
      <h2>${t('examples')}</h2>
      <div class="card">${it.examples.map((e) => `<div class="ex-line">${say(e.de)}<div><div class="de">${esc(e.de)}</div><div class="tr">${esc(L(e))}</div></div></div>`).join('')}</div>
      ${it.tip ? `<div class="tip" style="margin-top:12px">💡 ${esc(L(it.tip))}</div>` : ''}
      <h2>${t('practice')}</h2>${quizHTML(it.id, it.exercises)}`;
  } else if (sec === 'vocab') {
    body = `<button class="btn ghost block" data-addall="${esc(it.id)}">＋ ${t('add_cards')}</button>
      <div class="list" style="margin-top:12px">${it.words.map((w) => `<div class="card word-row">${say(plainWord(w[0]))}
        <div class="grow"><div class="w ${artClass(w[0])}">${esc(w[0])}</div><div class="m">${esc(lang() === 'bn' ? w[2] : w[1])}</div>${w[3] ? `<div class="m">„${esc(w[3])}“ ${say(w[3])}<br>${esc((EXAMPLES[w[3]] || [])[lang() === 'bn' ? 0 : 1] || '')}</div>` : ''}</div></div>`).join('')}</div>`;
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
      <h2>Aufgabe</h2><div class="card"><div class="de task">${esc(it.task)}</div></div>
      ${it.tips ? `<div class="tip" style="margin-top:12px">💡 ${esc(L(it.tips))}</div>` : ''}
      <h2>${t('practice')}</h2><textarea class="input" placeholder="${t(it.type === 'speak' ? 'your_notes' : 'your_text')}" data-draft="${esc(it.id)}">${esc(localStorage.getItem('draft:' + it.id) || '')}</textarea>
      ${it.type === 'speak' ? recorderHTML() : `<div class="chips" data-facts>${factsHTML(localStorage.getItem('draft:' + it.id) || '', factsFor(it))}</div>`}
      <h2>${t('model_answer')}</h2><details class="card"><summary><b>${t('show_answer')}</b></summary><div class="text-block" style="margin-top:10px">${esc(it.model)}</div><div class="btn-row">${ttsAvailable() ? `<button class="btn ghost" data-say="${esc(it.model)}">🔊 ${t('play')}</button>` : ''}</div></details>${checklistHTML(it.check)}`;
  } else if (sec === 'redemittel') {
    body = `<div class="card">${it.phrases.map((p) => `<div class="ex-line">${say(p[0].replace(/…/g, ''))}<div><div class="de">${esc(p[0])}</div><div class="tr">${esc(lang() === 'bn' ? p[2] : p[1])}</div></div></div>`).join('')}</div>`;
  }
  return `<section class="fade-in lesson">${top}${body}<div style="margin-top:18px">${doneButton(it.id)}</div></section>`;
}

export function bindItem(root, [, lid, sec, iid], render) {
  const lv = level(lid); const it = lv && itemsOf(lv, sec).find((x) => x.id === iid);
  if (!it) return;
  const qs = it.exercises || it.questions;
  if (qs) bindQuiz(root, it.id, qs, { onScore: (score, max) => store.saveQuiz(it.id, score, max), onRetry: render });
  const dialog = root.querySelector('[data-dialog]'); if (dialog) dialog.onclick = () => speak(it.lines);
  const draft = root.querySelector('[data-draft]'); if (draft) draft.oninput = () => {
    localStorage.setItem('draft:' + it.id, draft.value);
    const facts = root.querySelector('[data-facts]'); if (facts) facts.innerHTML = factsHTML(draft.value, factsFor(it));
  };
  bindRecorder(root); bindChecklists(root);
}

export function clickLibrary(e, render) {
  const done = e.target.closest('[data-done]');
  if (done) { store.markDone(done.dataset.done, !store.isDone(done.dataset.done)); render(); return true; }
  const addAll = e.target.closest('[data-addall]');
  if (!addAll) return false;
  const th = LEVELS.flatMap((l) => l.data.vocab).find((x) => x.id === addAll.dataset.addall);
  let n = 0; th.words.forEach((w) => { if (addCard('w:' + wordByHead(plainWord(w[0])).id)) n++; });
  store.save(); toast(`${t('added')} (+${n})`);
  return true;
}
