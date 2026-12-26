// Library: levels, their sections and single topics (grammar, vocabulary, reading ...).
import { store } from '../store.js';
import { t, L, lang } from '../i18n.js';
import { speak, ttsAvailable } from '../tts.js';
import { addCard } from '../srs.js';
import { plannedTask, todayPlan } from '../game/plan.js';
import { LEVELS, SECTIONS, level } from '../../data/levels.js';
import VERBS from '../../data/words/verbs.js';
import { EXAMPLES, wordByHead } from '../../data/words/index.js';
import { esc, md, say, bar, artClass, plainWord, table, toast, notFound, speedBtn } from '../ui.js';
import { quizHTML, bindQuiz } from './quiz.js';
import { bindTalk, talkHTML } from '../game/speaking.js';
import { factsHTML, checklistHTML, bindChecklists, checklistOf, countWords } from '../selfcheck.js';
import { startButton, runReview } from './write-check.js';
import { hasPassed } from '../big-test.js';
import { scoreExam, passed as examPassed } from '../exam-score.js';
import { badge, testCard, selfCard, selfScore } from './big-test.js';

const secTitle = (id) => t(id);
const itemsOf = (lv, sec) => (sec === 'exam' ? lv.data.exams : lv.data[sec]) || [];

// A topic counts when its big test is passed, a practice exam when a complete run reached the real pass mark.
const passedExam = (ex) => (store.get().exams[ex.id] || []).some((r) => r.sections?.length === scoreExam(ex, {}).length && examPassed(ex, r.sections));
const isPassed = (sec, item) => (sec === 'exam' ? passedExam(item) : hasPassed(item.id));
function progress(lv, sections = SECTIONS.map((s) => s.id)) {
  const all = sections.flatMap((sec) => itemsOf(lv, sec).map((i) => isPassed(sec, i)));
  const passed = all.filter(Boolean).length;
  return { passed, of: all.length, pct: all.length ? (passed / all.length) * 100 : 0 };
}
const passedLabel = ({ passed, of }) => `${t('passed_short')}: ${passed}/${of}`;
// One passed topic must not read as 0 %.
const percent = (p) => (p > 0 && p < 1 ? '<1' : Math.floor(p));
function countLabel(lv, sec) {
  const items = itemsOf(lv, sec);
  if (sec === 'vocab') return `${items.reduce((n, th) => n + th.words.length, 0)} ${t('words')}`;
  return `${items.length} ${t(SECTIONS.find((s) => s.id === sec).unit)}`;
}

export function viewLibrary() {
  return `<section class="fade-in">
    <h1>${t('library')}</h1><p class="muted">${t('library_sub')}</p>
    <div class="section-title"><h2>${t('levels')}</h2></div>
    <div class="grid">
      ${LEVELS.map((lv) => {
        const p = progress(lv);
        return `<a class="card level-card ${lv.id}" href="#/level/${lv.id}">
          <span class="chip tag">${percent(p.pct)}%</span>
          <div class="lvl">${lv.name}</div>
          <div class="lvl-sub"><b>${esc(lv.de)}</b> · ${esc(L(lv.desc))}</div>
          <div class="small muted">${passedLabel(p)}</div>${bar(p.pct, 'lvl-' + lv.id)}
        </a>`;
      }).join('')}
    </div>
  </section>`;
}

export function viewLevel(id) {
  const lv = level(id); if (!lv) return notFound();
  const total = progress(lv);
  return `<section class="fade-in">
    <div class="card level-card ${lv.id}">
      <div class="lvl">${lv.name}</div>
      <div class="lvl-sub"><b>${esc(lv.de)}</b> · ${esc(L(lv.title))}</div>
      <div class="level-total"><b>${t('level_progress')}: ${percent(total.pct)}%</b><span>${passedLabel(total)}</span></div>
      ${bar(total.pct, 'lvl-' + lv.id)}
      <p class="muted small">${t('level_progress_info')}</p>
    </div>
    <div class="section-title"><h2>${t('syllabus')}</h2></div>
    <div class="grid grid-auto">
      ${SECTIONS.map((sec) => sec.id === 'exam' ? `<a class="card tile wide" href="#/pruefung/${lv.id}" style="--tc:${sec.color}">
        <div class="ic">${sec.icon}</div>
        <div class="grow"><h3>${secTitle(sec.id)}</h3><div class="chips" style="margin:4px 0 8px"><span class="chip goethe">Goethe</span><span class="chip telc">telc</span><span class="chip">${countLabel(lv, sec.id)}</span><span class="chip">${passedLabel(progress(lv, [sec.id]))}</span></div>
        ${bar(progress(lv, [sec.id]).pct, 'lvl-' + lv.id)}</div><span class="chev">›</span>
      </a>` : `<a class="card tile" href="#/level/${lv.id}/${sec.id}" style="--tc:${sec.color}">
        <div class="ic">${sec.icon}</div>
        <h3>${secTitle(sec.id)}</h3>
        <div class="count">${countLabel(lv, sec.id)}<br>${passedLabel(progress(lv, [sec.id]))}</div>
        ${bar(progress(lv, [sec.id]).pct, 'lvl-' + lv.id)}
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
  const total = progress(lv, [sec]);
  return `<section class="fade-in">${head}<div class="card cheat-sum"><b>${passedLabel(total)}</b>${bar(total.pct)}</div><div class="list" style="margin-top:12px">${items.map((it, i) => {
    const sub = sec === 'vocab' ? `${it.words.length} ${t('words')} · ${L(it.title)}` : L(it.title);
    const chips = sec === 'writing' ? `<span class="chip">${it.type === 'speak' ? '🗣️ Sprechen' : '✍️ Schreiben'}</span> ` : '';
    const ok = isPassed(sec, it);
    return `<a class="card row ${ok ? 'cheat-passed' : ''}" href="#/level/${lid}/${sec}/${it.id}">
      <div class="num ${ok ? 'done' : ''}">${ok ? '✓' : i + 1}</div>
      <div class="grow"><div class="title">${esc(it.de)}</div><div class="sub">${chips}${esc(sub)}</div></div>${badge(it.id) || (s.done[it.id] ? `<span class="chip">${t('done')}</span>` : '')}<span class="chev">›</span></a>`;
  }).join('')}</div></section>`;
}

function doneButton(id) {
  const task = plannedTask(id);
  const d = store.isDone(id) && !(task && !task.done); // a repeated task of today's plan can be marked again
  return `<button class="btn ${d ? 'ghost' : 'primary'} block" data-done="${esc(id)}" data-to="${d ? '' : 1}">${d ? '✓ ' + t('done') : t('mark_done')}</button>
    ${task ? `<a class="btn ghost block" style="margin-top:10px" href="#/">← ${t('back_to_plan')}</a>` : ''}`;
}

const factsFor = (it) => ({ words: it.words, kind: it.check });

export function viewItem(lid, sec, iid) {
  const lv = level(lid); if (!lv) return notFound();
  const it = itemsOf(lv, sec).find((x) => x.id === iid); if (!it) return notFound();
  const top = `<div class="chips" style="margin-bottom:8px"><span class="chip">${lv.name}</span><span class="chip">${secTitle(sec)}</span>${badge(it.id)}</div><h1>${esc(it.de)}</h1><p class="muted">${esc(L(it.title))}</p>`;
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
      <button class="btn primary" data-dialog>▶ ${t('play')}</button> ${speedBtn()}
      <details style="margin-top:12px;text-align:left"><summary class="muted">Transkript</summary><div class="text-block" style="margin-top:8px">${it.lines.map((l) => `<b>${esc(l.s)}:</b> ${esc(l.t)}`).join('\n')}</div></details></div>
      <h2>${t('practice')}</h2>${quizHTML(it.id, it.questions)}`;
  } else if (sec === 'writing') {
    body = `<div class="chips"><span class="chip ${it.exam}">${it.exam === 'telc' ? 'telc' : it.exam === 'goethe' ? 'Goethe' : 'Goethe · telc'}</span><span class="chip">${it.type === 'speak' ? '🗣️ Sprechen' : '✍️ Schreiben'}</span></div>
      <h2>Aufgabe</h2><div class="card"><div class="de task">${esc(it.task)}</div></div>
      ${it.tips ? `<div class="tip" style="margin-top:12px">💡 ${esc(L(it.tips))}</div>` : ''}
      <h2>${t('practice')}</h2><textarea class="input" placeholder="${t(it.type === 'speak' ? 'your_notes' : 'your_text')}" data-draft="${esc(it.id)}">${esc(localStorage.getItem('draft:' + it.id) || '')}</textarea>
      ${it.type === 'speak' ? talkHTML() : `<div class="chips" data-facts>${factsHTML(localStorage.getItem('draft:' + it.id) || '', factsFor(it))}</div><div class="text-check" data-review>${startButton(localStorage.getItem('draft:' + it.id) || '')}</div>`}
      <h2>${t('model_answer')}</h2><details class="card"><summary><b>${t('show_answer')}</b></summary><div class="text-block" style="margin-top:10px">${esc(it.model)}</div><div class="btn-row">${ttsAvailable() ? `<button class="btn ghost" data-say="${esc(it.model)}">🔊 ${t('play')}</button>` : ''}</div></details>${checklistHTML(it.check, it.id)}${selfCard(it)}`;
  } else if (sec === 'redemittel') {
    body = `<div class="card">${it.phrases.map((p) => `<div class="ex-line">${say(p[0].replace(/…/g, ''))}<div><div class="de">${esc(p[0])}</div><div class="tr">${esc(lang() === 'bn' ? p[2] : p[1])}</div></div></div>`).join('')}</div>`;
  }
  return `<section class="fade-in lesson">${top}${body}${testCard(it.id, `#/level/${lid}/${sec}/${it.id}`)}<div style="margin-top:18px">${doneButton(it.id)}</div></section>`;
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
    const start = root.querySelector('[data-review-start]'); if (start) start.disabled = !draft.value.trim();
  };
  const review = root.querySelector('[data-review]');
  if (review) review.querySelector('[data-review-start]').onclick = () => {
    draft.readOnly = true; // the text is corrected in the steps
    runReview(review, { task: { task: it.task, kind: it.check }, text: draft.value, save: (text) => { draft.value = text; draft.dispatchEvent(new Event('input')); }, done: () => { draft.readOnly = false; } });
  };
  bindTalk(root);
  let ticked = 0;
  const judge = () => selfScore(root, it, ticked, checklistOf(it.check).length, countWords(draft?.value || ''));
  bindChecklists(root, (_, list) => { ticked = list.length; judge(); });
  draft?.addEventListener('input', judge);
}

export function clickLibrary(e, render) {
  const done = e.target.closest('[data-done]');
  if (done) { store.markDone(done.dataset.done, !!done.dataset.to); todayPlan(); render(); return true; }
  const addAll = e.target.closest('[data-addall]');
  if (!addAll) return false;
  const th = LEVELS.flatMap((l) => l.data.vocab).find((x) => x.id === addAll.dataset.addall);
  let n = 0; th.words.forEach((w) => { if (addCard('w:' + wordByHead(plainWord(w[0])).id)) n++; });
  store.save(); toast(`${t('added')} (+${n})`);
  return true;
}
