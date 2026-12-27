// Levelwelt (address #/library): levels, their sections and single topics (grammar, vocabulary, reading ...).
import { store } from '../store.js';
import { t, L, both } from '../i18n.js';
import { playOn } from '../play-button.js';
import { addCard } from '../srs.js';
import { plannedTask, todayPlan } from '../game/plan.js';
import { LEVELS, ALL_LEVELS, WORD_LEVELS, SECTIONS, level, levelWith } from '../../data/levels.js';
import VERBS from '../../data/words/verbs.js';
import { EXAMPLES, wordByHead } from '../../data/words/index.js';
import { esc, md, say, bar, artClass, plainWord, table, toast, notFound, speedBtn } from '../ui.js';
import { words, passage, textBox, transcript } from '../german.js';
import { quizHTML, bindQuiz } from './quiz.js';
import { bindTalk, talkHTML } from '../game/speaking.js';
import { factsHTML, checklistHTML, bindChecklists, checklistOf, countWords } from '../selfcheck.js';
import { startButton, runReview } from './write-check.js';
import { isFinished, isPassed, itemsOf, levelProgress, percent, sectionProgress } from '../level-progress.js';
import { badge, testCard, selfCard, selfScore } from './big-test.js';
import { icon } from '../icons.js';
import { exitOf, exitLabel } from './exit.js';
import { goBackTo } from '../trail.js';
import { sheetsOf, sheetsPassed, topicSteps } from './cheats.js';
import { stepsOf, stepsLine, bindSteps } from './steps.js';
import { isOpen } from '../my-level.js';
import { savedShare } from '../switch-level.js';

const secTitle = (id) => t(id);

const finishedLabel = ({ done, of }) => `${t('done')}: ${done}/${of}`;
const sectionLabel = ({ finished, passed }) => `${t('done')}: ${finished.done}/${finished.of} · ${t('passed_short')}: ${passed.done}/${passed.of}`;
function countLabel(lv, sec) {
  const items = itemsOf(lv, sec);
  if (sec === 'vocab') return `${items.reduce((n, th) => n + th.words.length, 0)} ${t('words')}`;
  return `${items.length} ${t(SECTIONS.find((s) => s.id === sec).unit)}`;
}

const sheetCount = (lvl) => `${both(String(sheetsOf(lvl).length).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]), sheetsOf(lvl).length)}${both('টা চিট শিট', ' cheat sheets')}`;
const sheetsBar = (lvl) => { const [passed, of] = sheetsPassed(lvl); return { text: `${t('passed_short')}: ${passed}/${of}`, pct: passed / of * 100 }; };

// A level that is not chosen in the settings: only its name and how far it is.
const lockedCard = (id, name, de, desc) => `<a class="card level-card shut ${id}" href="#/locked/${id}/library"><span class="chip tag">${icon('lock')}</span><div class="lvl">${name}</div>
  <div class="lvl-sub"><b>${esc(de)}</b> · ${esc(desc)}</div><div class="small muted">${t('level_card_locked')}</div>${savedShare(id) ? bar(savedShare(id), 'lvl-' + id) : ''}</a>`;

export function viewLibrary() {
  const base = ['Grundlagen', both('ভুলে যাওয়া ভিত্তি ঝালাই', 'Brush up the basics')];
  const a1 = isOpen('a1') && sheetsBar('a1');
  return `<section class="fade-in">
    <h1>${t('library')}</h1><p class="muted">${t('library_sub')}</p>
    <div class="grid" style="margin-top:16px">
      ${!a1 ? lockedCard('a1', 'A1', ...base) : `<a class="card level-card a1" href="#/level/a1"><span class="chip tag">${percent(a1.pct)}%</span><div class="lvl">A1</div>
        <div class="lvl-sub"><b>${base[0]}</b> · ${base[1]}</div><div class="small muted">${sheetCount('a1')} · ${a1.text}</div>${bar(a1.pct, 'lvl-a1')}</a>`}
      ${ALL_LEVELS.map(({ id }) => {
        const lv = level(id);
        if (!lv) { const x = ALL_LEVELS.find((l) => l.id === id); return lockedCard(id, x.name, x.de, L(x.desc)); }
        const p = levelProgress(lv);
        return `<a class="card level-card ${lv.id}" href="#/level/${lv.id}">
          <span class="chip tag">${percent(p.pct)}%</span>
          <div class="lvl">${lv.name}</div>
          <div class="lvl-sub"><b>${esc(lv.de)}</b> · ${esc(L(lv.desc))}</div>
          <div class="small muted">${finishedLabel(p)}</div>${bar(p.pct, 'lvl-' + lv.id)}
        </a>`;
      }).join('')}
    </div>
  </section>`;
}

export function viewLevel(id) {
  const lv = level(id); if (!lv) return notFound();
  const total = levelProgress(lv);
  return `<section class="fade-in">
    <div class="card level-card ${lv.id}">
      <div class="lvl">${lv.name}</div>
      <div class="lvl-sub"><b>${esc(lv.de)}</b> · ${esc(L(lv.title))}</div>
      <div class="level-total"><b>${t('level_progress')}: ${percent(total.pct)}%</b><span>${finishedLabel(total)}</span></div>
      ${bar(total.pct, 'lvl-' + lv.id)}
      <div class="level-parts">${Object.entries(total.parts).map(([id, p]) => `<div><span>${t(`part_${id}`)}</span><b>${p.done}/${p.of}</b>${bar(p.pct, 'lvl-' + lv.id)}</div>`).join('')}</div>
      <p class="muted small">${t('level_progress_info')}</p>
    </div>
    <div class="section-title"><h2>${t('syllabus')}</h2></div>
    <div class="grid grid-auto">
      ${sheetsOf(lv.id).length ? `<a class="card tile wide" href="#/level/${lv.id}/cheats" style="--tc:var(--c-vocab)"><div class="ic">${icon('sheet')}</div>
        <div class="grow"><h3>${t('cheats')}</h3><div class="count">${sheetCount(lv.id)} · ${sheetsBar(lv.id).text}</div>${bar(sheetsBar(lv.id).pct, 'lvl-' + lv.id)}</div><span class="chev">${icon('chev')}</span></a>` : ''}
      ${SECTIONS.map((sec) => sec.id === 'exam' ? `<a class="card tile wide" href="#/pruefung/${lv.id}" style="--tc:${sec.color}">
        <div class="ic">${icon(sec.icon)}</div>
        <div class="grow"><h3>${secTitle(sec.id)}</h3><div class="chips" style="margin:4px 0 8px"><span class="chip goethe">Goethe</span><span class="chip telc">telc</span><span class="chip">${countLabel(lv, sec.id)}</span><span class="chip">${sectionLabel(sectionProgress(lv, sec.id))}</span></div>
        ${bar(sectionProgress(lv, sec.id).pct, 'lvl-' + lv.id)}</div><span class="chev">${icon('chev')}</span>
      </a>` : `<a class="card tile" href="#/level/${lv.id}/${sec.id}" style="--tc:${sec.color}">
        <div class="ic">${icon(sec.icon)}</div>
        <h3>${secTitle(sec.id)}</h3>
        <div class="count">${countLabel(lv, sec.id)}<br>${sectionLabel(sectionProgress(lv, sec.id))}</div>
        ${bar(sectionProgress(lv, sec.id).pct, 'lvl-' + lv.id)}
      </a>`).join('')}
    </div>
  </section>`;
}

export function viewSection(lid, sec) {
  const lv = levelWith(lid, sec); if (!lv) return notFound();
  const items = itemsOf(lv, sec);
  const head = `<h1>${lv.name} · ${secTitle(sec)}</h1>`;
  if (!items.length) return `<section class="fade-in">${head}<div class="card empty"><div class="big">${icon('gear')}</div>${t('coming')}</div></section>`;
  const total = sectionProgress(lv, sec);
  return `<section class="fade-in">${head}<div class="card cheat-sum"><b>${sectionLabel(total)}</b>${bar(total.pct)}</div><div class="list" style="margin-top:12px">${items.map((it, i) => {
    const sub = sec === 'vocab' ? `${it.words.length} ${t('words')} · ${L(it.title)}` : L(it.title);
    const chips = sec === 'writing' ? `<span class="chip">${it.type === 'speak' ? `${icon('talk')} Sprechen` : `${icon('pen')} Schreiben`}</span> ` : '';
    const ok = isPassed(sec, it);
    return `<a class="card row ${ok ? 'cheat-passed' : ''}" href="#/level/${lid}/${sec}/${it.id}">
      <div class="num ${ok ? 'done' : ''}">${ok ? icon('check') : i + 1}</div>
      <div class="grow"><div class="title">${esc(it.de)}</div><div class="sub">${chips}${esc(sub)}</div>${sec === 'grammar' ? stepsLine(stepsOf(it.id)) : ''}</div>${badge(it.id) || (isFinished(lv, sec, it) ? `<span class="chip">${t('done')}</span>` : '')}<span class="chev">${icon('chev')}</span></a>`;
  }).join('')}</div></section>`;
}

// Marking a topic as done leads back to where it was opened from; so does the button once it is done.
function doneButton(id, home) {
  const exit = exitOf(home); const task = plannedTask(id);
  const d = store.isDone(id) && !(task && !task.done); // a repeated task of today's plan can be marked again
  return `${d ? `<button class="btn primary block" data-back-to="${exit}">${icon('check')} ${t('done')} · ${exitLabel(exit)}</button><button class="btn ghost block" style="margin-top:10px" data-done="${esc(id)}">${t('mark_not_done')}</button>`
    : `<button class="btn primary block" data-done="${esc(id)}" data-to="${exit}">${t('mark_done')}</button>`}
    ${task && exit !== '#/' ? `<a class="btn ghost block" style="margin-top:10px" href="#/">← ${t('back_to_plan')}</a>` : ''}`;
}

const factsFor = (it) => ({ words: it.words, kind: it.check });

export function viewItem(lid, sec, iid) {
  const lv = levelWith(lid, sec); if (!lv) return notFound();
  const it = itemsOf(lv, sec).find((x) => x.id === iid); if (!it) return notFound();
  const top = `<div class="chips" style="margin-bottom:8px"><span class="chip">${lv.name}</span><span class="chip">${secTitle(sec)}</span>${badge(it.id)}</div><h1>${esc(it.de)}</h1><p class="muted">${esc(L(it.title))}</p>`;
  let body = ''; let cards = '';
  if (sec === 'grammar') {
    cards = topicSteps(it.id);
    const rule = `<div class="card explain">${md(L(it.explain))}</div>${table(it.table)}`;
    body = `${cards ? `${cards}<details class="step-rule"><summary><b>${t('rule_short')}</b></summary>${rule}</details>` : rule}
      <h2>${t('examples')}</h2>
      <div class="card">${it.examples.map((e) => `<div class="ex-line">${say(e.de)}<div><div class="de">${words(e.de)}</div><div class="tr">${esc(L(e))}</div></div></div>`).join('')}</div>
      ${it.tip ? `<div class="tip" style="margin-top:12px">${icon('bulb')} ${esc(L(it.tip))}</div>` : ''}
      <h2>${t('practice')}</h2>${quizHTML(it.id, it.exercises)}`;
  } else if (sec === 'vocab') {
    body = `<button class="btn ghost block" data-addall="${esc(it.id)}">＋ ${t('add_cards')}</button>
      <div class="list" style="margin-top:12px">${it.words.map((w) => `<div class="card word-row">${say(plainWord(w[0]))}
        <div class="grow"><div class="w ${artClass(w[0])}">${words(w[0])}</div><div class="m">${esc(both(w[2], w[1]))}</div>${w[3] ? `<div class="m">„${words(w[3])}“ ${say(w[3])}<br>${esc(both(...(EXAMPLES[w[3]] || ['', ''])) || '')}</div>` : ''}</div></div>`).join('')}</div>`;
  } else if (sec === 'reading') {
    body = `<div class="card">${textBox(it.text)}</div>
      <h2>${t('practice')}</h2>${quizHTML(it.id, it.questions)}`;
  } else if (sec === 'listening') {
    body = `<div class="card" style="text-align:center"><div style="font-size:3rem">${icon('ear')}</div>
      <button class="btn primary" data-dialog>${icon('play')} ${t('play')}</button> ${speedBtn()}
      <details style="margin-top:12px;text-align:left"><summary class="muted">Transkript</summary>${transcript(it.lines)}</details></div>
      <h2>${t('practice')}</h2>${quizHTML(it.id, it.questions)}`;
  } else if (sec === 'writing') {
    body = `<div class="chips"><span class="chip ${it.exam}">${it.exam === 'telc' ? 'telc' : it.exam === 'goethe' ? 'Goethe' : 'Goethe · telc'}</span><span class="chip">${it.type === 'speak' ? `${icon('talk')} Sprechen` : `${icon('pen')} Schreiben`}</span></div>
      <h2>Aufgabe</h2><div class="card"><div class="de task" lang="de">${passage(it.task)}</div></div>
      ${it.tips ? `<div class="tip" style="margin-top:12px">${icon('bulb')} ${esc(L(it.tips))}</div>` : ''}
      <h2>${t('practice')}</h2><textarea class="input" placeholder="${t(it.type === 'speak' ? 'your_notes' : 'your_text')}" data-draft="${esc(it.id)}">${esc(localStorage.getItem('draft:' + it.id) || '')}</textarea>
      ${it.type === 'speak' ? talkHTML() : `<div class="chips" data-facts>${factsHTML(localStorage.getItem('draft:' + it.id) || '', factsFor(it))}</div><div class="text-check" data-review>${startButton(localStorage.getItem('draft:' + it.id) || '')}</div>`}
      <h2>${t('model_answer')}</h2><details class="card"><summary><b>${t('show_answer')}</b></summary>${textBox(it.model)}</details>${checklistHTML(it.check, it.id)}${selfCard(it)}`;
  } else if (sec === 'redemittel') {
    body = `<div class="card">${it.phrases.map((p) => `<div class="ex-line">${say(p[0].replace(/…/g, ''))}<div><div class="de">${words(p[0])}</div><div class="tr">${esc(both(p[2], p[1]))}</div></div></div>`).join('')}</div>`;
  }
  return `<section class="fade-in lesson ${cards ? 'cheat-page' : ''}">${top}${body}${testCard(it.id, `#/level/${lid}/${sec}/${it.id}`)}<div style="margin-top:18px">${doneButton(it.id, `#/level/${lid}/${sec}/${it.id}`)}</div></section>`;
}

export function bindItem(root, [, lid, sec, iid], render) {
  const lv = levelWith(lid, sec); const it = lv && itemsOf(lv, sec).find((x) => x.id === iid);
  if (!it) return;
  if (sec === 'grammar') bindSteps(root.querySelector('.lesson') || root, stepsOf(iid));
  const qs = it.exercises || it.questions;
  if (qs) bindQuiz(root, it.id, qs, { onScore: (score, max) => store.saveQuiz(it.id, score, max), onRetry: render });
  const dialog = root.querySelector('[data-dialog]'); if (dialog) dialog.onclick = () => playOn(dialog, it.lines);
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
  if (done) {
    store.markDone(done.dataset.done, !!done.dataset.to); todayPlan();
    if (done.dataset.to) goBackTo(done.dataset.to); else render();
    const lv = LEVELS.find((l) => SECTIONS.some((sec) => itemsOf(l, sec.id).some((i) => i.id === done.dataset.done)));
    if (lv && done.dataset.to) toast(`${lv.name}: ${percent(levelProgress(lv).pct)}% ${t('complete')}`);
    return true;
  }
  const addAll = e.target.closest('[data-addall]');
  if (!addAll) return false;
  const th = WORD_LEVELS.flatMap((l) => l.data.vocab).find((x) => x.id === addAll.dataset.addall);
  let n = 0; th.words.forEach((w) => { if (addCard('w:' + wordByHead(plainWord(w[0])).id)) n++; });
  store.save(); toast(`${t('added')} (+${n})`);
  return true;
}
