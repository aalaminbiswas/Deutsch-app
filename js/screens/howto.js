// "How to use this app": a tour with small animations, then what each section is for.
import { store } from '../store.js';
import { t, L } from '../i18n.js';
import GUIDE from '../../data/guide.js';
import { esc, md } from '../ui.js';
import { icon } from '../icons.js';
import { PLANTS } from '../art.js';

const TABS = [['today', icon('cal'), 'Heute'], ['path', icon('path'), 'Lernweg'], ['library', icon('shelf'), 'Levelwelt'], ['daily', icon('cards'), 'Wörter'], ['exam', icon('cap'), 'Prüfung'], ['more', icon('menu'), 'Mehr']];
// Each element moves when it is drawn; `at` is the moment in seconds.
const at = (s) => `style="--at:${s}s"`;
const seq = (rows, f) => rows.map(f).join('');

// The pictures show the learner's own screens in small. They explain nothing that the text does not say.
const SCENES = {
  start: () => seq([[icon('cal'), 'Heute'], [icon('check'), t('how_do')], [icon('menu'), 'Mehr']], ([i, x], n) => `<div class="how-big in" ${at(0.2 + n * 0.7)}><i>${i}</i><b>${x}</b></div>`),
  level: () => `<div class="how-seg"><span>A2</span><span class="pick" ${at(1)}>B1</span><span>B2</span></div><div class="how-hand" ${at(0.3)}>${icon('hand')}</div><div class="how-flag in" ${at(1.6)}>${icon('flag')} ${t('unit')} 1</div>`,
  today: () => seq([[icon('loop'), 'review_today'], [icon('notebook'), 'mistakes'], [icon('book'), 'plan_lesson'], [icon('ear'), 'plan_listen']], ([i, k], n) => `<div class="how-item in" ${at(0.15 * n)}><i>${i}</i><span>${t(k)}</span><b class="pop" ${at(1 + n * 0.8)}>${icon('check')}</b></div>`),
  path: () => `<div class="how-path">${seq([icon('book'), icon('puzzle'), icon('pen'), icon('trophy')], (i, n) => `<span class="how-node" style="--at:${0.6 + n * 0.8}s;--x:${[0, 34, 34, 0][n]}px"><i>${i}</i></span>`)}</div>`,
  tap: () => `<div class="how-line" lang="de">Das ist wirklich <span class="how-word"><em class="pop" ${at(1.4)}>strange</em>merkwürdig</span>.<div class="how-hand word" ${at(0.4)}>${icon('hand')}</div></div><div class="how-why in" ${at(2.4)}>${icon('puzzle')} ${t('how_why')}</div>`,
  say: () => `<div class="mic"><i ${at(0.2)}>${icon('mic')}</i></div><div class="how-line" lang="de">${seq(['Kann', 'ich', 'ihm', 'etwas', 'ausrichten?'], (w, n) => `<span class="how-heard" ${at(1 + n * 0.4)}>${w}</span> `)}</div>`,
  review: () => `<div class="how-card"><b lang="de">der Dieb</b><span class="in" ${at(0.8)}>${esc(L({ bn: 'চোর', en: 'thief' }))}</span></div><div class="how-days">${seq([1, 3, 7, 16], (d, n) => `<span class="in" ${at(1.4 + n * 0.6)}>${t('how_day').replace('{n}', d)}<i>${icon('loop')}</i></span>`)}</div>`,
  words: () => `<div class="how-swipe"><b lang="de">der Koffer</b><i>${icon('suitcase')}</i></div><div class="how-days three">${seq(PLANTS, (x, n) => `<span class="pop" ${at(1.6 + n * 0.6)}><i>${x}</i></span>`)}</div>`,
  test: () => `<div class="how-test"><div class="how-bar"><i></i><em></em></div><div class="how-mark"><span class="in" ${at(0.3)}>90%</span></div><b class="pop" ${at(2.2)}>${icon('check')} 92%</b></div>`,
  exam: () => seq([['Lesen', 78], ['Hören', 71], ['Schreiben', 64], ['Sprechen', 66]], ([x, p], n) => `<div class="how-skill"><span lang="de">${x}</span><div><i style="--w:${p}%;--at:${0.3 + n * 0.4}s"></i></div></div>`),
};

const picture = (s) => `<div class="how-phone" aria-hidden="true"><div class="how-screen">${SCENES[s.id]()}</div>
  <div class="how-tabs">${TABS.map(([id, i, name]) => `<span class="${id === s.tab ? 'on' : ''}"><i>${i}</i>${name}</span>`).join('')}</div></div>`;

const slide = (n) => { const i = Math.round(+n) - 1; return i > 0 && i < GUIDE.slides.length ? i : 0; };
function tour(i) {
  const { slides } = GUIDE; const s = slides[i]; const last = i === slides.length - 1;
  return `<div class="card how" data-how="${i}"><div class="how-steps">${slides.map((_, k) => `<button data-how-go="${k}" class="${k <= i ? 'on' : ''}" aria-label="${k + 1} / ${slides.length}"></button>`).join('')}</div>
    ${picture(s)}
    <div aria-live="polite"><h2>${esc(L(s.title))}</h2>${md(L(s.text))}</div>
    <div class="how-nav"><button class="btn ghost" data-how-go="${i - 1}" ${i ? '' : 'disabled'} aria-label="${t('how_back')}">←</button><button class="btn ghost" data-how-go="${i}" aria-label="${t('how_again')}">${icon('loop')}</button>
      ${last ? `<a class="btn primary" href="#/">${t('how_start')} →</a>` : `<button class="btn primary" data-how-go="${i + 1}">${t('how_next')} →</button>`}</div></div>`;
}

export function viewHowto(n) {
  return `<section class="fade-in howto"><h1>${t('howto')}</h1>${tour(slide(n))}
    <div class="section-title"><h2>${t('how_day_title')}</h2></div>
    <div class="card"><ol class="info-list">${[1, 2, 3, 4].map((k) => `<li>${md(t(`how_day_${k}`)).replace(/^<p>|<\/p>$/g, '')}</li>`).join('')}</ol></div>
    <div class="section-title"><h2>${t('how_sections')}</h2></div>
    <div class="list">${GUIDE.sections.map((s) => `<a class="card row" href="${s.href}"><div class="num">${icon(s.icon)}</div><div class="grow"><div class="title">${esc(L(s.name))}</div><div class="sub">${esc(L(s.what))}</div><div class="how-when">${icon('clock')} ${esc(L(s.when))}</div></div><span class="chev">${icon('chev')}</span></a>`).join('')}</div></section>`;
}

const go = (i) => { document.querySelector('[data-how]').outerHTML = tour(i); };
export function bindHowto() {
  if (!store.get().settings.howtoSeen) store.setting('howtoSeen', true); // the hint on "Heute" has done its job
  let x = null;
  const box = document.querySelector('.howto');
  box.addEventListener('touchstart', (e) => { x = e.target.closest('[data-how]') ? e.touches[0].clientX : null; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (x == null) return;
    const move = e.changedTouches[0].clientX - x; const i = +document.querySelector('[data-how]').dataset.how + (move < 0 ? 1 : -1);
    if (Math.abs(move) > 50 && GUIDE.slides[i]) go(i);
    x = null;
  });
}
export function clickHowto(e) {
  const b = e.target.closest('[data-how-go]');
  if (!b) return false;
  go(+b.dataset.howGo);
  return true;
}
