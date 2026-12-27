// The big test of a cheat sheet or a library topic: one question at a time, passed with 90 percent.
import { store } from '../store.js';
import { esc, bar, notFound, say } from '../ui.js';
import { words, help, listen, textBox, transcript } from '../german.js';
import { readable } from './quiz.js';
import CHEATS from '../../data/cheats/index.js';
import { shuffle } from '../game/exercises.js';
import { langSwitch } from '../game/why.js';
import * as C from '../big-test.js';
import { findItem } from '../library-tests.js';
import { levelLine } from '../level-progress.js';
import { exitOf, exitLabel } from './exit.js';
import { playOn } from '../play-button.js';
import { t, L, lang, both } from '../i18n.js';
import { icon } from '../icons.js';
import { helpButton, bindHelp } from '../game/help-button.js';

const W = {
  title: ['বড় পরীক্ষা', 'Big test'], intro: ['এখানকার সবকিছু থেকে ঘুরিয়ে-ফিরিয়ে {n}টা প্রশ্ন। পাস করতে {p}% বা তার বেশি লাগবে।', '{n} mixed questions on everything here. You pass with {p}% or more.'],
  start: ['পরীক্ষা শুরু করো', 'Start the test'], again: ['আবার পরীক্ষা দাও', 'Take the test again'], go_on: ['চালিয়ে যাও', 'Continue'], practise: ['ভুলগুলো আবার করো', 'Practise the mistakes'],
  passed: ['পাস', 'Passed'], not_yet: ['এখনও পাস হয়নি', 'Not passed yet'], best: ['সেরা ফল', 'Best result'], tries: ['পরীক্ষা দিয়েছ', 'Tests taken'],
  check: ['মিলিয়ে দেখো', 'Check'], next: ['পরেরটা', 'Next'], result: ['ফলাফল দেখো', 'See the result'], write: ['উত্তরটা লেখো', 'Write the answer'],
  right: ['ঠিক!', 'Right!'], wrong: ['ভুল হয়েছে', 'Not right'], yours: ['তোমার উত্তর', 'Your answer'], helped: ['সাহায্য নিয়ে করেছ', 'Done with help'],
  won: ['পাস! এটা তোমার আয়ত্তে।', 'Passed! You have mastered this.'], lost: ['এবার হয়নি। {p}% লাগবে। আগে ভুলগুলো আবার করো, পাতাটা আরেকবার দেখো, তারপর আবার পরীক্ষা দাও।', 'Not this time. You need {p}%. Practise the mistakes, look at the page again, then retake the test.'],
  drilled: ['ভুলগুলো আবার করা শেষ', 'Mistakes practised'], back: ['আগের পাতায় ফিরে যাও', 'Back to the topic'], mistakes: ['যেগুলো ভুল হয়েছে', 'Your mistakes'],
};
const PCT = Math.round(C.PASS * 100);
const bn = () => lang() === 'bn';
const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const num = (n) => (bn() ? bnNum(n) : String(n));
const inBoth = ([b, e], n) => both(b.replace('{n}', bnNum(n)).replace('{p}', bnNum(PCT)), e.replace('{n}', n).replace('{p}', PCT));
const w = (key, n = '') => inBoth(W[key], n);
const count = (a, b) => both(`${bnNum(a)} / ${bnNum(b)}`, `${a} / ${b}`);
// Hints such as '{লিনা~Lina}' stand in the German text in the language of the explanations.
const text = (s) => esc(s).replace(/\{([^~{}]*)~([^{}]*)\}/g, (_, b, e) => `<span data-hint>${both(b, e)}</span>`);
const result = (id) => store.get().tests[id];
const pick = L;
const bold = (o) => esc(pick(o)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

// ---------- on the sheet and in the list ----------
export function badge(id) {
  const r = result(id);
  if (!r?.tries) return '';
  return C.hasPassed(id) ? `<span class="chip passed">${icon('check')} ${w('passed')} ${num(r.best)}%</span>` : `<span class="chip failed">${num(r.best)}%</span>`;
}
export function testCard(id, home) {
  const n = C.testOf(id).length; const r = result(id); const run = C.loadRun(id);
  if (!n) return '';
  return `<div class="card test-card"><h2>${icon('flag')} ${w('title')}</h2><p class="muted">${w('intro', n)}</p>
    ${r?.tries ? `<p>${badge(id)} ${C.hasPassed(id) ? '' : `${w('not_yet')} · `}${w('tries')}: ${num(r.tries)}</p>` : ''}
    <a class="btn primary block" href="${home}/test">${run ? `${w('go_on')} (${num(run.given.length)}/${num(n)})` : r?.tries ? w('again') : w('start')}</a></div>`;
}

// ---------- the test ----------
export function viewTest(id) {
  const lib = findItem(id); const item = CHEATS.find((x) => x.id === id) || lib?.item;
  if (!item || !C.testOf(id).length) return notFound();
  // The text stays below the questions, and what is heard can be played again at any time.
  const source = lib?.item.text ? `<div class="card" style="margin-top:18px">${textBox(lib.item.text)}</div>` : '';
  const heard = lib?.item.lines ? `<button class="btn ghost block" data-dialog>${icon('ear')} ${t('play')}</button><details class="transcript"><summary>${t('show_transcript')}</summary>${transcript(lib.item.lines)}</details>` : '';
  return `<section class="fade-in ctest"><div class="why-top"><h1>${w('title')}</h1>${langSwitch()}</div><p class="muted" lang="de">${esc(item.de)}</p><p class="muted small">${t('gloss_hint')}</p>${heard}<div data-stage></div>${source}</section>`;
}
export function bindTest(root, id, home) {
  const stage = root.querySelector('[data-stage]');
  if (!stage) return;
  const dialog = root.querySelector('[data-dialog]'); if (dialog) dialog.onclick = () => playOn(dialog, findItem(id).item.lines);
  let run = C.loadRun(id) || C.newRun(id);
  const list = () => C.testOf(id, run.seed);
  const gaps = (q) => (q.text.includes('___') ? q.answers[0].split(q.text.split('___').length > 2 ? ' … ' : '\n') : []);
  // Words, phrases and drills were recorded as a whole.
  const sound = (q) => (q.done ? say(q.heard || q.done) : listen(C.solved(q)));
  const ask = (q) => `${q.task ? `<p class="ask-task">${bold(q.task)}</p>` : ''}<div class="card">${q.say ? `<div class="ask"><button class="listen-btn" data-say="${esc(q.say)}" aria-label="${t('play')}">${icon('speaker')}</button></div>` : ''}${q.text ? `<div data-tr><div class="ask-line" lang="de">${words(q.text, { answers: gaps(q), secret: q.secret ? [q.text] : [] })}</div>${q.meaning || q.secret ? '' : help(gaps(q).length ? C.solved(q) : q.text)}</div>` : ''}
    ${q.meaning ? `<div class="muted">${esc(pick(q.meaning))}</div>` : ''}${q.hint ? `<div class="muted" lang="de">${icon('pen')} ${esc(q.hint)}</div>` : ''}</div>`;
  const answered = (q) => `<div class="card" data-tr><div class="ask-line ${gaps(q).length ? '' : 'good'}" lang="de">${gaps(q).length ? words(q.text, { answers: gaps(q), open: true }) : words(C.solved(q))}</div>
    ${help(C.solved(q), { meaning: q.meaning, sound: sound(q), shown: true })}</div>`;

  function question(focus) {
    if (run.given.length === run.order.length) { done(); return; }
    const k = run.given.length; const q = list()[run.order[k]];
    stage.innerHTML = `${bar(k / run.order.length * 100)}<p class="muted">${count(k + 1, run.order.length)}</p><div data-ask>${ask(q)}</div>
      ${q.options ? `<div class="opts">${shuffle(q.options).map((o) => `<button class="opt" lang="de" data-pick="${esc(o)}">${text(o)}</button>`).join('')}</div>`
    : `<form><input class="input" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${w('write')}" aria-label="${w('write')}"><div class="umlauts" lang="de">${['ä', 'ö', 'ü', 'ß'].map((x) => `<button type="button" data-letter="${x}">${x}</button>`).join('')}</div><button class="btn primary block">${w('check')}</button></form>${helpButton()}`}<div data-verdict></div>`;
    const input = stage.querySelector('input');
    // First to the top, then the keyboard: the other way round an iPhone pushes the field out of sight.
    if (focus) { window.scrollTo(0, 0); input?.focus({ preventScroll: true }); }
    // The keyboard stays open while a letter is added.
    stage.querySelectorAll('[data-letter]').forEach((b) => {
      b.onpointerdown = (e) => e.preventDefault();
      b.onclick = () => { input.setRangeText(b.dataset.letter, input.selectionStart, input.selectionEnd, 'end'); input.focus(); };
    });
    stage.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => judge(q, b.dataset.pick); });
    if (!input) return;
    const pool = list().filter((x) => !x.options && !x.say).flatMap((x) => x.answers);
    const help = bindHelp(stage, { input, answer: q.answers[0], pool, right: (x) => C.isRight(q, x), seen: !!q.hint?.endsWith('…'), onShow: () => judge(q, '', true) });
    stage.querySelector('form').onsubmit = (e) => { e.preventDefault(); if (input.value.trim()) judge(q, input.value.trim(), help.used); };
  }

  function judge(q, given, helped = false) {
    const ok = C.answer(id, run, given, helped); const last = run.given.length === run.order.length;
    stage.querySelector('.bar > i').style.width = `${run.given.length / run.order.length * 100}%`;
    stage.querySelector('[data-ask]').innerHTML = answered(q);
    stage.querySelectorAll('[data-pick]').forEach((b) => { b.classList.add(b.dataset.pick === q.answers[0] ? 'correct' : b.dataset.pick === given ? 'wrong' : 'rest'); });
    readable(stage.querySelectorAll('[data-pick]'), (b) => b.dataset.pick);
    stage.querySelector('form')?.remove(); stage.querySelector('[data-steps]')?.remove();
    const box = stage.querySelector('[data-verdict]');
    box.innerHTML = `<div class="cverdict ${ok ? 'good' : ''}" role="status"><b>${ok ? `${icon('check')} ${w('right')}` : given ? `${icon('x')} ${w('wrong')}` : t('help_answer')}</b>${helped ? `<p class="small">${t('help_counts')}</p>` : ''}${ok || q.options || !given ? '' : `<p>${w('yours')}: <span lang="de">${esc(given)}</span></p>`}<p>${esc(pick(q.why))}</p></div>
      <button class="btn primary block" data-next>${last ? w('result') : w('next')}</button>`;
    const next = box.querySelector('[data-next]');
    next.onclick = () => { question(true); };
    next.focus({ preventScroll: true }); next.scrollIntoView({ block: 'nearest' });
  }

  function done() {
    window.scrollTo(0, 0);
    const exit = exitOf(home);
    const r = C.finish(id, run); const given = Object.fromEntries(run.order.map((qi, k) => [qi, run.given[k]]));
    const good = r.practice ? !r.wrong.length : r.passed;
    const button = (action, label, main) => `<button class="btn ${main ? 'primary' : ''} block" data-go="${action}">${label}</button>`;
    const leave = `<button class="btn ${good ? 'primary' : ''} block" data-back-to="${exit}">${icon('check')} ${exitLabel(exit)}</button>`;
    stage.innerHTML = `<div class="card result"><div class="score-big ${good ? 'good' : ''}">${r.practice ? `${num(r.right)}/${num(r.of)}` : `${num(r.pct)}%`}</div>
        <p><b>${r.practice ? w('drilled') : `${count(r.right, r.of)}`}</b></p>${r.practice ? '' : `<p>${r.passed ? `${icon('trophy')} ${w('won')}` : w('lost')}</p>`}${r.passed && findItem(id) ? levelLine(findItem(id).lv.id) : ''}</div>
      ${good ? leave : ''}${r.wrong.length ? button('practice', `${w('practise')} (${num(r.wrong.length)})`, !good) : ''}${r.practice || !r.passed ? button('again', w('again'), !r.wrong.length) : ''}
      ${good ? '' : leave}<button class="btn block" data-back-to="${home}">${w('back')}</button>
      ${r.wrong.length ? `<h2 style="margin-top:22px">${w('mistakes')}</h2><div class="wrong-list">${r.wrong.map((qi) => { const q = list()[qi]; return `<div class="card" data-tr><b lang="de">${words(C.solved(q))}</b>${help(C.solved(q), { meaning: q.meaning, sound: sound(q) })}<div class="muted">${C.isRight(q, given[qi]) || !given[qi] ? w('helped') : `${w('yours')}: <span lang="de">${text(given[qi])}</span>`}</div><div class="muted">${esc(pick(q.why))}</div></div>`; }).join('')}</div>` : ''}`;
    stage.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => { run = b.dataset.go === 'practice' ? C.practiceRun(id) : C.newRun(id); question(true); }; });
  }
  question(false);
}

// ---------- writing and speaking: the learner checks the text with the list; nothing else can judge it on the phone ----------
const S = {
  self: ['নিজে মিলিয়ে পাস', 'Pass by self-check'],
  write: ['অন্তত {n} শব্দ লেখো, নমুনা উত্তরের সাথে মেলাও, তারপর তালিকার সবগুলো ঠিক থাকলে টিক দাও।', 'Write at least {n} words, compare with the model answer, then tick every point that is right.'],
  speak: ['কথা রেকর্ড করে শোনো, নমুনা উত্তরের সাথে মেলাও, তারপর তালিকার সবগুলো ঠিক থাকলে টিক দাও।', 'Record yourself and listen, compare with the model answer, then tick every point that is right.'],
};
export const selfCard = (item) => `<div class="card test-card" data-self><h2>${icon('flag')} ${both(...S.self)}</h2><p class="muted">${inBoth(S[item.type === 'speak' ? 'speak' : 'write'], item.words || 1)}</p><p data-self-result>${badge(item.id)}</p></div>`;
export function selfScore(root, item, ticked, of, words) {
  const enough = item.type === 'speak' || words >= (item.words || 1) * 0.9;
  if (!enough || !of || ticked / of < C.PASS || C.hasPassed(item.id)) return;
  C.score(item.id, ticked, of);
  root.querySelector('[data-self-result]').innerHTML = badge(item.id);
}
