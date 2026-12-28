// Multiple-choice quiz used on grammar, reading and listening pages.
import { t, L } from '../i18n.js';
import { esc, toast } from '../ui.js';
import { words, help, listen, passage } from '../german.js';
import { icon } from '../icons.js';

// questions: [{q, options, answer, explain?, row?}]  row: short options side by side
const answersOf = (q) => (q.q.includes('___') ? [q.options[q.answer]] : []);
const solved = (q) => q.q.replace('___', q.options[q.answer]);
export function quizHTML(id, questions) {
  if (!questions?.length) return '';
  return `<div class="quiz" data-quiz="${esc(id)}">
    ${questions.map((q, qi) => `<div class="q" data-q="${qi}">
      <div data-tr><div class="qtext">${qi + 1}. ${words(q.q, { answers: answersOf(q) })}</div>${help(solved(q))}</div>
      <div class="opts ${q.row ? 'side' : ''}">${q.options.map((o, oi) => `<button class="opt" data-o="${oi}">${esc(o)}</button>`).join('')}</div>
      <div class="fb"></div></div>`).join('')}
    <button class="btn primary block" data-check>${t('check')}</button>
    <div class="quiz-result"></div>
  </div>`;
}
// Answered: the options are text now, no buttons.
export function readable(buttons, textOf) {
  buttons.forEach((b) => { const el = document.createElement('div'); el.className = b.className; const text = textOf(b); el.innerHTML = /\{/.test(text) ? words(text) : passage(text).trim(); b.replaceWith(el); });
}
// After a change of language the page is drawn again; the answers stay.
let kept = null; // { id, picks, checked } of the quiz on the page
let keep = false;
export const keepQuiz = () => { keep = true; };

export function bindQuiz(root, id, questions, { onScore, onRetry }) {
  const quiz = root.querySelector(`[data-quiz="${CSS.escape(id)}"]`);
  if (!quiz) return;
  const before = keep && kept?.id === id ? kept : null; keep = false;
  const run = { id, picks: {}, checked: false }; kept = run;
  const { picks } = run;
  quiz.addEventListener('click', (e) => {
    const o = e.target.closest('.opt');
    if (o && !run.checked) {
      const qEl = o.closest('.q'); const qi = +qEl.dataset.q;
      qEl.querySelectorAll('.opt').forEach((b) => b.classList.remove('sel'));
      o.classList.add('sel'); picks[qi] = +o.dataset.o;
    }
    if (e.target.closest('[data-check]') && !run.checked) {
      const open = questions.findIndex((_, i) => picks[i] == null);
      if (open >= 0) { // only a whole quiz counts
        toast(t('quiz_open').replace('{n}', questions.length - Object.keys(picks).length));
        quiz.querySelector(`[data-q="${open}"]`).scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }
      onScore(check(), questions.length); return;
    }
    if (e.target.closest('[data-retry]')) { onRetry(); }
  });
  function check() {
    run.checked = true;
    let score = 0;
    questions.forEach((q, qi) => {
      const qEl = quiz.querySelector(`[data-q="${qi}"]`);
      const opts = qEl.querySelectorAll('.opt');
      opts[q.answer].classList.add('correct');
      if (picks[qi] === q.answer) score++;
      else if (picks[qi] != null) opts[picks[qi]].classList.add('wrong');
      if (q.explain) qEl.querySelector('.fb').innerHTML = `<div class="feedback">${esc(L(q.explain))}</div>`;
    });
    // Nothing is secret any more: the whole sentence can be heard, the options can be read word by word.
    questions.forEach((q, qi) => {
      const qEl = quiz.querySelector(`[data-q="${qi}"]`); const text = qEl.querySelector('[data-tr]');
      const shown = text.querySelector('.tr')?.hidden === false;
      text.innerHTML = `<div class="qtext">${qi + 1}. ${words(q.q, { answers: answersOf(q), open: true })}</div>${help(solved(q), { sound: listen(solved(q)), shown })}`;
      readable(qEl.querySelectorAll('.opt'), (b) => q.options[b.dataset.o]);
    });
    const btn = quiz.querySelector('[data-check]'); btn.innerHTML = icon('loop'); btn.dataset.retry = '1';
    quiz.querySelector('.quiz-result').innerHTML = `<p class="muted" style="text-align:center;margin-top:10px"><b>${score} / ${questions.length}</b></p>`;
    return score;
  }
  if (!before) return;
  Object.assign(picks, before.picks);
  Object.entries(picks).forEach(([qi, oi]) => quiz.querySelector(`[data-q="${qi}"] [data-o="${oi}"]`).classList.add('sel'));
  if (before.checked) check();
}
