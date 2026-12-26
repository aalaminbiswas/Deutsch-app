// The big test of a cheat sheet: one question at a time, passed with 90 percent.
import { store } from '../store.js';
import { esc, bar, notFound } from '../ui.js';
import CHEATS from '../../data/cheats/index.js';
import { shuffle } from '../game/exercises.js';
import { whyLang, langSwitch } from '../game/why.js';
import * as C from '../cheat-test.js';

const W = {
  title: ['বড় পরীক্ষা', 'Big test'], intro: ['এই শিটের সব রূপ আর নিয়ম থেকে {n}টা প্রশ্ন। পাস করতে {p}% বা তার বেশি লাগবে।', '{n} questions on every form and rule of this sheet. You pass with {p}% or more.'],
  start: ['পরীক্ষা শুরু করো', 'Start the test'], again: ['আবার পরীক্ষা দাও', 'Take the test again'], go_on: ['চালিয়ে যাও', 'Continue'], practise: ['ভুলগুলো আবার করো', 'Practise the mistakes'],
  passed: ['পাস', 'Passed'], not_yet: ['এখনও পাস হয়নি', 'Not passed yet'], best: ['সেরা ফল', 'Best result'], tries: ['পরীক্ষা দিয়েছ', 'Tests taken'],
  check: ['মিলিয়ে দেখো', 'Check'], next: ['পরেরটা', 'Next'], result: ['ফলাফল দেখো', 'See the result'], write: ['উত্তরটা লেখো', 'Write the answer'],
  right: ['ঠিক!', 'Right!'], wrong: ['ভুল হয়েছে', 'Not right'], yours: ['তোমার উত্তর', 'Your answer'],
  won: ['পাস! এই শিট তোমার আয়ত্তে।', 'Passed! You have mastered this sheet.'], lost: ['এবার হয়নি। {p}% লাগবে। আগে ভুলগুলো আবার করো, শিটটা আরেকবার দেখো, তারপর আবার পরীক্ষা দাও।', 'Not this time. You need {p}%. Practise the mistakes, look at the sheet again, then retake the test.'],
  drilled: ['ভুলগুলো আবার করা শেষ', 'Mistakes practised'], sheet: ['শিটে ফিরে যাও', 'Back to the sheet'], mistakes: ['যেগুলো ভুল হয়েছে', 'Your mistakes'],
};
const PCT = Math.round(C.PASS * 100);
const bn = () => whyLang() === 'bn';
const num = (n) => (bn() ? String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : String(n));
const w = (key, n = '') => W[key][bn() ? 0 : 1].replace('{n}', num(n)).replace('{p}', num(PCT));
const text = (s) => esc(C.inLang(s, whyLang()));
const result = (id) => store.get().cheats[id];

// ---------- on the sheet and in the list ----------
export function badge(id) {
  const r = result(id);
  if (!r?.tries) return '';
  return C.hasPassed(id) ? `<span class="chip passed">✓ ${w('passed')} ${num(r.best)}%</span>` : `<span class="chip failed">${num(r.best)}%</span>`;
}
export function testCard(id) {
  const n = C.testOf(id).length; const r = result(id); const run = C.loadRun(id);
  if (!n) return '';
  return `<div class="card test-card"><h2>🏁 ${w('title')}</h2><p class="muted">${w('intro', n)}</p>
    ${r?.tries ? `<p>${badge(id)} ${C.hasPassed(id) ? '' : `${w('not_yet')} · `}${w('tries')}: ${num(r.tries)}</p>` : ''}
    <a class="btn primary block" href="#/cheats/${id}/test">${run ? `${w('go_on')} (${num(run.given.length)}/${num(n)})` : r?.tries ? w('again') : w('start')}</a></div>`;
}

// ---------- the test ----------
export function viewCheatTest(id) {
  const c = CHEATS.find((x) => x.id === id);
  if (!c || !C.testOf(id).length) return notFound();
  return `<section class="fade-in ctest"><div class="why-top"><h1>${w('title')}</h1>${langSwitch()}</div><p class="muted" lang="de">${esc(c.de)}</p><div data-stage></div></section>`;
}
export function bindCheatTest(root, id) {
  const stage = root.querySelector('[data-stage]');
  if (!stage) return;
  const list = C.testOf(id);
  let run = C.loadRun(id) || C.newRun(id);
  const ask = (q, slot) => `<div class="card"><div class="ask-line" lang="de">${text(q.text).replace('___', slot)}</div></div>`;

  function question(focus) {
    if (run.given.length === run.order.length) { done(); return; }
    const k = run.given.length; const q = list[run.order[k]];
    stage.innerHTML = `${bar(k / run.order.length * 100)}<p class="muted">${num(k + 1)} / ${num(run.order.length)}</p><div data-ask>${ask(q, '<span class="slot">&nbsp;</span>')}</div>
      ${q.options ? `<div class="opts">${shuffle(q.options).map((o) => `<button class="opt" lang="de" data-pick="${esc(o)}">${esc(o)}</button>`).join('')}</div>`
    : `<form><input class="input" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${w('write')}" aria-label="${w('write')}"><div class="umlauts" lang="de">${['ä', 'ö', 'ü', 'ß'].map((x) => `<button type="button" data-letter="${x}">${x}</button>`).join('')}</div><button class="btn primary block">${w('check')}</button></form>`}<div data-verdict></div>`;
    const input = stage.querySelector('input');
    if (focus) input?.focus();
    // The keyboard stays open while a letter is added.
    stage.querySelectorAll('[data-letter]').forEach((b) => {
      b.onpointerdown = (e) => e.preventDefault();
      b.onclick = () => { input.setRangeText(b.dataset.letter, input.selectionStart, input.selectionEnd, 'end'); input.focus(); };
    });
    stage.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => judge(q, b.dataset.pick); });
    if (input) stage.querySelector('form').onsubmit = (e) => { e.preventDefault(); if (input.value.trim()) judge(q, input.value.trim()); };
  }

  function judge(q, given) {
    const ok = C.answer(id, run, given); const last = run.given.length === run.order.length;
    stage.querySelector('.bar > i').style.width = `${run.given.length / run.order.length * 100}%`;
    stage.querySelector('[data-ask]').innerHTML = ask(q, `<span class="slot good">${esc(q.answers[0])}</span>`);
    stage.querySelectorAll('[data-pick]').forEach((b) => { b.disabled = true; b.classList.add(b.dataset.pick === q.answers[0] ? 'correct' : b.dataset.pick === given ? 'wrong' : 'rest'); });
    stage.querySelector('form')?.remove();
    const box = stage.querySelector('[data-verdict]');
    box.innerHTML = `<div class="cverdict ${ok ? 'good' : ''}" role="status"><b>${ok ? `✓ ${w('right')}` : `✗ ${w('wrong')}`}</b>${ok || q.options ? '' : `<p>${w('yours')}: <span lang="de">${esc(given)}</span></p>`}<p>${esc(bn() ? q.why.bn : q.why.en)}</p></div>
      <button class="btn primary block" data-next>${last ? w('result') : w('next')}</button>`;
    const next = box.querySelector('[data-next]');
    next.onclick = () => { question(true); window.scrollTo(0, 0); };
    next.focus({ preventScroll: true }); next.scrollIntoView({ block: 'nearest' });
  }

  function done() {
    const r = C.finish(id, run); const given = Object.fromEntries(run.order.map((qi, k) => [qi, run.given[k]]));
    const good = r.practice ? !r.wrong.length : r.passed;
    const button = (action, label, main) => `<button class="btn ${main ? 'primary' : ''} block" data-go="${action}">${label}</button>`;
    stage.innerHTML = `<div class="card result"><div class="score-big ${good ? 'good' : ''}">${r.practice ? `${num(r.right)}/${num(r.of)}` : `${num(r.pct)}%`}</div>
        <p><b>${r.practice ? w('drilled') : `${num(r.right)} / ${num(r.of)}`}</b></p>${r.practice ? '' : `<p>${r.passed ? `🎉 ${w('won')}` : w('lost')}</p>`}</div>
      ${r.wrong.length ? button('practice', `${w('practise')} (${num(r.wrong.length)})`, true) : ''}${r.practice || !r.passed ? button('again', w('again'), !r.wrong.length) : ''}
      <a class="btn block" href="#/cheats/${id}">${w('sheet')}</a>
      ${r.wrong.length ? `<h2 style="margin-top:22px">${w('mistakes')}</h2><div class="wrong-list">${r.wrong.map((qi) => `<div class="card"><b lang="de">${text(C.solved(list[qi]))}</b><div class="muted">${w('yours')}: <span lang="de">${esc(given[qi])}</span></div><div class="muted">${esc(bn() ? list[qi].why.bn : list[qi].why.en)}</div></div>`).join('')}</div>` : ''}`;
    stage.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => { run = b.dataset.go === 'practice' ? C.practiceRun(id) : C.newRun(id); question(true); window.scrollTo(0, 0); }; });
  }
  question(false);
}
