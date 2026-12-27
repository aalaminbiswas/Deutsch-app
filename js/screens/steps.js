// The explanation at the top of a cheat sheet: what has to be understood (violet) and what has to be learned by heart
// (yellow). The texts are in data/steps/ (format in index.js there). They contain the tables of the sheet, which can be
// covered to test oneself. The parts lie on top of each other like flash cards: a swipe or a button brings the next one.
import STEPS from '../../data/steps/index.js';
import { both } from '../i18n.js';
import { esc, bold } from '../ui.js';
import { icon } from '../icons.js';
import { words, listen } from '../german.js';
import { askedSentence } from '../step-sentences.js';

const num = (n) => both(String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]), String(n));
const KIND = {
  u: { name: ['বোঝো', 'Understand'], short: ['বোঝো', 'Understand'], icon: 'bulb', about: ['একবার বুঝলেই হবে, মুখস্থ লাগবে না।', 'Understand it once. No need to learn it by heart.'] },
  m: { name: ['মুখস্থ করো', 'Memorise'], short: ['মুখস্থ', 'Memorise'], icon: 'star', about: ['এগুলো বারবার পড়ে মনে রাখতে হবে।', 'Read these again and again until you know them.'] },
  b: { name: ['এবার একসাথে', 'Now put it together'], short: ['শেষ', 'End'] },
};
const COVER = { on: ['ঢেকে নিজেকে পরীক্ষা করো', 'Cover it and test yourself'], off: ['সব দেখাও', 'Show everything'] };

// '[dat|dem]' becomes coloured. Its line must not be mistaken for the one between two languages.
const rich = (s) => bold(s.replace(/\[(\w+)\|([^\]]*)\]/g, '\u0001$1\u0002$2\u0003')).replace(/\u0001(\w+)\u0002([^\u0003]*)\u0003/g, '<b class="k-$1">$2</b>');
const parts = (s) => s.replace(/\[(\w+)\|/g, '[$1\u0001').split('|').map((x) => x.replaceAll('\u0001', '|'));
const option = (s) => { const [a, b] = s.split('|'); return b === undefined ? `<span lang="de">${esc(a)}</span>` : esc(both(a, b)); };
const line = ([de, bn, en]) => `<div class="step-line">${listen(de)}<div><p>${words(de)}</p><small>${esc(both(bn, en))}</small></div></div>`;
// The right answer is written first; on the screen it moves about.
const turn = (id, n) => id.length + n;
const order = (options, n) => options.map((_, i) => options[(i + n) % options.length]);

// The heading of a table is left out where the heading of its part already says the same.
const letters = (s) => s.replace(/[^\p{L}\p{M}]/gu, '');
const same = (own, title) => !!own && letters(own.bn).includes(letters(title[0]));

const SHOW = {
  p: (text) => `<p>${rich(both(...text))}</p>`,
  s: line,
  g: (list) => `<div class="step-words">${list.map((x) => { const [de, bn, en] = parts(x); return `<span><b lang="de">${rich(de)}</b><small>${esc(both(bn, en))}</small></span>`; }).join('')}</div>`,
  ol: (list) => `<ol>${list.map((x) => `<li>${rich(both(...x))}</li>`).join('')}</ol>`,
  skip: (text) => `<p class="step-skip">${icon('check')}<span>${rich(both(...text))}</span></p>`,
  t: (n, sheet, tableHTML, title) => `<div class="step-table" data-cover>${tableHTML(sheet.tables[n], same(sheet.tables[n].title, title))}<button class="btn ghost block" data-cover-switch aria-pressed="false">${both(...COVER.on)}</button></div>`,
  sheet: (name, sheet) => `<p class="${name === 'diff' ? 'step-care' : ''}">${name === 'diff' ? `<b>${both('সাবধান:', 'Take care:')}</b> ` : ''}${rich(both(sheet[name].bn, sheet[name].en))}</p>`,
};
function askHTML(block, at, open = false) {
  const gap = askedSentence(block);
  const text = both(...block.ask);
  const hint = gap && text.match(/\([^)]*\)\s*$/)?.[0];
  const before = gap && text.match(/^\([^)]*\)/)?.[0];
  return `${gap ? `${before ? `<p>${esc(before)}</p>` : ''}<p class="step-gap">${open ? listen(gap.replace('___', block.options[0])) : ''}<span>${words(gap, { answers: [block.options[0]], open })}${hint ? ` <small>${esc(hint)}</small>` : ''}</span></p>` : `<p>${rich(text)}</p>`}
    <div class="step-opts">${order(block.options, at).map((o) => `<button class="opt ${open && o === block.options[0] ? 'correct' : ''}" data-step-pick="${block.options.indexOf(o)}" ${open ? 'disabled' : ''}>${option(o)}</button>`).join('')}</div>
    <p class="step-say" role="status">${open ? rich(both(...block.ok)) : ''}</p>`;
}

export const hasSteps = (id) => !!STEPS[id];
const count = (id, kind) => STEPS[id].parts.filter((x) => x.kind === kind).length;
export const stepsLine = (id) => (hasSteps(id) ? `<div class="sub step-mark"><span class="u">${both(...KIND.u.name)} ${num(count(id, 'u'))}</span><span class="m">${both(...KIND.m.name)} ${num(count(id, 'm'))}</span></div>` : '');

const open = new Map(); // sheet id: the card that lies on top, kept until the app is closed
const cardAt = (id) => open.get(id) || 0;
const footHTML = (at, of) => `<button class="btn ghost" data-card="${at - 1}" ${at ? '' : 'disabled'} aria-label="${both('আগের কার্ড', 'Card before')}">${icon('chev', 'flip')}</button>
  <span><b>${num(at + 1)} / ${num(of)}</b><small>${both('পাশে সোয়াইপ করো', 'Swipe sideways')}</small></span>
  ${at + 1 < of ? `<button class="btn primary" data-card="${at + 1}">${both('পরেরটা', 'Next')} ${icon('chev')}</button>` : `<button class="btn primary" data-to-quiz>${both('কুইজে যাও', 'To the quiz')}</button>`}`;

export function stepsBox(sheet, tableHTML) {
  const lesson = STEPS[sheet.id]; const at = cardAt(sheet.id);
  const first = (kind) => lesson.parts.findIndex((x) => x.kind === kind);
  let asks = 0;
  const block = (title) => (b) => { if (b.ask) { asks += 1; return `<div class="step-ask" data-ask="${asks - 1}">${askHTML(b, turn(sheet.id, asks - 1))}</div>`; } const [name] = Object.keys(b); return SHOW[name](b[name], sheet, tableHTML, title); };
  return `<p class="step-goal">${both('শেষ করলে তুমি নিজে বলতে পারবে:', 'At the end you can say this yourself:')}</p>${line(lesson.goal)}
    <div class="step-deck" data-deck><div class="deck-nav">${['u', 'm', 'b'].map((kind) => `<div class="${kind}" style="flex-grow:${count(sheet.id, kind)}"><small>${both(...KIND[kind].short)}</small><div>${lesson.parts.map((part, i) => (part.kind === kind ? `<button data-card="${i}" aria-current="${i === at}" aria-label="${esc(both(...part.title).replace(/\[\w+\||[\]*]/g, ''))}">${kind === 'b' ? icon('check') : num(i - first(kind) + 1)}</button>` : '')).join('')}</div></div>`).join('')}</div>
    <div class="deck-cards">${lesson.parts.map((part, i) => `<section class="step-part ${part.kind}" ${i === at ? '' : 'hidden'}><p class="step-tag">${KIND[part.kind].icon ? icon(KIND[part.kind].icon) : ''} ${both(...KIND[part.kind].name)}${part.kind === 'b' ? '' : ` ${num(i - first(part.kind) + 1)}`}</p>${KIND[part.kind].about ? `<small class="step-about">${both(...KIND[part.kind].about)}</small>` : ''}<h2>${rich(both(...part.title))}</h2>${part.blocks.map(block(part.title)).join('')}</section>`).join('')}</div>
    <div class="deck-foot">${footHTML(at, lesson.parts.length)}</div></div>`;
}

// Turning the cards over. While a card is dragged, the one it uncovers lies under it.
function bindDeck(root, id) {
  const deck = root.querySelector('[data-deck]'); const box = deck.querySelector('.deck-cards'); const cards = [...box.children];
  let from = null; let busy = false;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Only a table that is wider than the card is scrolled sideways, on all others a swipe turns the card.
  const wide = (el) => el.scrollWidth > el.clientWidth + 1;
  const ready = (card) => card.querySelectorAll('.cheat-wrap').forEach((el) => { el.style.touchAction = wide(el) ? '' : 'pan-y'; });
  const under = (n) => cards.forEach((card, i) => { const on = i === n; card.classList.toggle('under', on); card.hidden = !on && i !== cardAt(id); });
  const show = (n) => {
    open.set(id, n);
    cards.forEach((card, i) => { card.hidden = i !== n; card.classList.remove('under', 'fly'); card.style.transform = ''; });
    deck.querySelectorAll('.deck-nav [data-card]').forEach((b) => b.setAttribute('aria-current', Number(b.dataset.card) === n));
    deck.querySelector('.deck-foot').innerHTML = footHTML(n, cards.length);
    ready(cards[n]); from = null; busy = false;
    if (deck.getBoundingClientRect().top < 0) deck.scrollIntoView();
  };
  const go = (n) => {
    const now = cardAt(id);
    if (busy || n === now || !cards[n]) return;
    if (calm) { show(n); return; }
    busy = true; under(n);
    const card = cards[now]; card.getBoundingClientRect(); card.classList.add('fly');
    card.style.transform = `translateX(${n > now ? -115 : 115}%) rotate(${n > now ? -5 : 5}deg)`;
    setTimeout(() => show(n), 230);
  };
  box.addEventListener('pointerdown', (e) => {
    const table = e.target.closest('.cheat-wrap');
    if (busy || !e.isPrimary || e.pointerType === 'mouse' || (table && wide(table))) return;
    from = { x: e.clientX, y: e.clientY, by: 0, on: false };
  });
  box.addEventListener('pointermove', (e) => {
    if (!from) return;
    const x = e.clientX - from.x; const now = cardAt(id);
    if (!from.on) {
      if (Math.abs(e.clientY - from.y) > 12) { from = null; return; }
      if (Math.abs(x) < 12) return;
      from.on = true; box.setPointerCapture(e.pointerId);
    }
    const next = now + (x < 0 ? 1 : -1);
    if (cards[next]?.hidden) under(next);
    from.by = cards[next] ? x : x / 5; // the first and the last card only give a little
    cards[now].style.transform = `translateX(${from.by}px) rotate(${from.by / 50}deg)`;
  });
  const drop = (e) => {
    if (!from?.on) { from = null; return; }
    const now = cardAt(id); const next = now + (from.by < 0 ? 1 : -1); const far = Math.abs(from.by) > 60;
    from = null;
    if (e.type === 'pointerup' && far && cards[next]) { go(next); return; }
    busy = true; cards[now].classList.add('fly'); cards[now].style.transform = '';
    setTimeout(() => { cards[now].classList.remove('fly'); under(-1); busy = false; }, calm ? 0 : 230);
  };
  box.addEventListener('pointerup', drop); box.addEventListener('pointercancel', drop);
  ready(cards[cardAt(id)]);
  return go;
}

export function bindSteps(root, id) {
  if (!hasSteps(id)) return;
  const asks = STEPS[id].parts.flatMap((part) => part.blocks).filter((b) => b.ask);
  const go = bindDeck(root, id);
  root.addEventListener('click', (e) => {
    const card = e.target.closest('[data-card]');
    if (card) { go(Number(card.dataset.card)); return; }
    if (e.target.closest('[data-to-quiz]')) { root.querySelector('.quiz-head').scrollIntoView({ behavior: 'smooth' }); return; }
    const pick = e.target.closest('[data-step-pick]'); const toggle = e.target.closest('[data-cover-switch]'); const cell = e.target.closest('.covered td');
    if (pick) {
      const box = pick.closest('[data-ask]'); const n = Number(box.dataset.ask); const block = asks[n];
      if (pick.dataset.stepPick === '0') box.innerHTML = askHTML(block, turn(id, n), true);
      else { pick.classList.add('wrong'); pick.disabled = true; box.querySelector('.step-say').innerHTML = rich(both(...block.hint)); }
    } else if (toggle) {
      const box = toggle.closest('[data-cover]'); const on = box.classList.toggle('covered');
      box.querySelectorAll('.seen').forEach((x) => x.classList.remove('seen'));
      toggle.setAttribute('aria-pressed', on); toggle.textContent = both(...COVER[on ? 'off' : 'on']);
    } else if (cell) cell.classList.add('seen');
  });
}
