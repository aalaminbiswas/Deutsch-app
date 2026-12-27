// The flashcard of a word round (remember, turn over, swipe) and the result of the round.
import { t, L, both } from '../i18n.js';
import { esc, say, artClass } from '../ui.js';
import { pictureOf } from '../../data/words/pictures.js';
import { TENSE_NAME } from '../screens/word.js';
import { PERSONS } from '../conjugate.js';
import { STAGES, cardStage, meetWord, rateFlip } from './round.js';
import { gap } from './exercises.js';
import { soundOf } from './sound-of.js';
import { store } from '../store.js';
import { icon } from '../icons.js';

const SWIPE = 80; // px until a card counts as thrown
const tr = (o) => both(o.bn, o.en);
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const colour = (w) => artClass(w.head) || (w.t === 'v' ? 'art-verb' : 'art-other');
const long = (text) => (text.length > 24 ? 'long' : text.length > 13 ? 'mid' : '');

function sentence({ w, tense }) {
  if (tense) return tense.ex ? { de: tense.ex[0], tr: tr({ bn: tense.ex[1], en: tense.ex[2] }) } : null;
  if (w.ex) return { de: w.ex[0], tr: tr({ bn: w.ex[1], en: w.ex[2] }), g: gap(w) };
  return w.note ? { de: w.note, tr: '' } : null;
}
function back(e) {
  const { w, tense } = e;
  const s = sentence(e); const pic = tense ? '' : pictureOf(w.head);
  const marked = s?.g ? `${esc(s.g.before)}<mark>${esc(s.g.form)}</mark>${esc(s.g.after)}` : esc(s?.de);
  return `${pic ? `<div class="flip-pic" aria-hidden="true">${pic}</div>` : ''}
    <div class="flip-word ${long(w.head)}" lang="de">${esc(w.head)}</div><div class="flip-meaning">${esc(tr(w))}</div>
    ${tense ? `<div class="flip-forms" lang="de">${tense.forms.map((f, i) => `<div><span>${PERSONS[i]}</span><b>${esc(f)}</b></div>`).join('')}</div>` : ''}
    ${s ? `<div class="flip-ex"><div><b lang="de">${marked}</b>${s.tr ? `<span>${esc(s.tr)}</span>` : ''}</div>${soundOf(s.de) ? say(soundOf(s.de)) : ''}</div>` : ''}`;
}
function front({ w, tense, reverse, fresh }) {
  const hint = t(fresh ? 'flip_guess' : tense ? 'flip_tense' : reverse ? 'flip_german' : 'flip_think');
  return `${reverse ? `<div class="flip-word ${long(tr(w))}">${esc(tr(w))}</div>` : `<div class="flip-word ${long(w.head)}" lang="de">${esc(w.head)}</div>`}
    ${tense ? `<div class="flip-tense"><b lang="de">${tense.name}</b> ${esc(L(TENSE_NAME[tense.name]))}</div>` : ''}<p>${hint}</p>`;
}

export const FLIP_SCREENS = {
  flip: { title: '', html: (e) => {
    const stage = cardStage(e.w.card);
    const chip = e.fresh ? `${icon('spark')} ${t('ex_new')}` : e.tense ? `${icon('clock')} ${t('flip_new_tense')}` : `${STAGES[stage]} ${t(`stage_${stage}`)}`;
    // From the other side the colour would give away der, die or das.
    return `<div class="deck"><i></i><i></i><div class="flip-throw ${colour(e.w)}" data-throw><div class="flip" data-card>
      <div class="flip-face front ${e.reverse ? 'plain' : ''}" data-front><span class="flip-chip">${chip}</span>${e.reverse ? '' : say(e.w.head)}${front(e)}</div>
      <div class="flip-face back" data-back inert>${say(e.w.head)}${back(e)}</div></div></div></div>`;
  } },
};

// next(ok): the card is gone; ok says whether the word was known (true for a new word).
export function bindFlip(e, { stage, foot, footer, next }) {
  const box = stage.querySelector('[data-throw]'); const card = stage.querySelector('[data-card]');
  let open = false; let gone = false;

  const leave = (ok) => {
    if (gone) return;
    gone = true;
    if (e.fresh) meetWord(e.w); else rateFlip(e, ok);
    if (calm()) { next(ok); return; }
    box.classList.add('thrown');
    box.style.transform = `translateX(${ok ? 130 : -130}%) rotate(${ok ? 16 : -16}deg)`;
    setTimeout(() => { if (box.isConnected) next(ok); }, 220);
  };
  const turn = () => {
    if (open) return;
    open = true;
    card.classList.add('open');
    stage.querySelector('[data-front]').inert = true; stage.querySelector('[data-back]').inert = false;
    if (e.fresh) { foot(t('flip_met'), () => leave(true)); return; }
    footer.className = 'player-foot flip-foot';
    footer.innerHTML = `<button class="btn game no" data-no>← ${t('again')}</button><button class="btn game yes" data-yes>${t('flip_know')} →</button>`;
    footer.querySelector('[data-no]').onclick = () => leave(false);
    footer.querySelector('[data-yes]').onclick = () => leave(true);
  };
  foot(t('show_answer'), turn);

  // Swiping: right = known, left = again. A new word may leave on either side.
  let from = null;
  box.onclick = (ev) => { if (!ev.target.closest('.say')) turn(); };
  box.onpointerdown = (ev) => { if (open && !gone && !ev.target.closest('.say')) { from = { x: ev.clientX, y: ev.clientY }; box.classList.add('held'); } };
  box.onpointermove = (ev) => {
    if (!from) return;
    const x = ev.clientX - from.x;
    if (Math.abs(x) > 8 && !box.hasPointerCapture(ev.pointerId)) box.setPointerCapture(ev.pointerId);
    box.style.transform = `translateX(${x}px) rotate(${x / 22}deg)`;
    box.dataset.side = e.fresh || Math.abs(x) < 30 ? '' : x > 0 ? 'yes' : 'no';
  };
  const drop = (ev) => {
    if (!from) return;
    const x = ev.type === 'pointercancel' ? 0 : ev.clientX - from.x;
    from = null; box.classList.remove('held');
    if (Math.abs(x) > SWIPE) { leave(e.fresh || x > 0); return; }
    box.style.transform = ''; box.dataset.side = '';
  };
  box.onpointerup = drop; box.onpointercancel = drop;
}

// ---------- result ----------
export const stagesOf = (queue) => new Map(queue.filter((e) => e.type !== 'match' && e.w?.card).map((e) => [e.w.card, { w: e.w, stage: cardStage(e.w.card) }]));

export function roundResult({ before, best, xp }) {
  const words = [...before.values()].map(({ w, stage }) => ({ w, was: stage, now: cardStage(w.card) }));
  const grown = words.filter((x) => x.now > x.was);
  const top = Math.max(0, ...grown.map((x) => x.now));
  const later = words.filter((x) => x.now <= x.was);
  const row = ({ w, was, now }) => `<li><span class="grow-from" aria-hidden="true">${was < 0 ? icon('spark') : STAGES[was]} → <b>${STAGES[now]}</b></span><span class="grow"><b lang="de">${esc(w.head)}</b><span>${esc(tr(w))}</span></span></li>`;
  return `<div class="finish round-finish fade-in"><div class="round-plant" aria-hidden="true">${STAGES[top]}</div><h1>${t('round_done')}</h1>
    <div class="finish-stats"><div><b>${best}</b><span>${t('round_best')}</span></div><div><b>+${xp}</b><span>XP</span></div><div><b>${store.streakNow()}</b><span>${t('streak')}</span></div></div>
    ${grown.length ? `<h2>${t('round_grown')}</h2><ul class="grown">${grown.map(row).join('')}</ul>` : ''}
    ${later.length ? `<h2>${t('round_watered')}</h2><div class="round-later">${later.map(({ w, now }) => `<span lang="de">${STAGES[now]} ${esc(w.head)}</span>`).join('')}</div>` : ''}</div>`;
}
