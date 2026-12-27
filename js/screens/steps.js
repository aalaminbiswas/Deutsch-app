// The story lesson at the top of a cheat sheet: one card at a time, with Frau Jilapi and Herr Brezel.
// The cards are in data/steps/ (format in index.js there). The place is kept in store.steps, so a lesson that was
// left halfway goes on at the same card.
import STEPS from '../../data/steps/index.js';
import { store } from '../store.js';
import { both } from '../i18n.js';
import { esc, bold, bar } from '../ui.js';
import { icon } from '../icons.js';
import { words, listen } from '../german.js';
import { couple, pose } from '../couple.js';

const PARTS = {
  story: { bn: 'গল্প', en: 'Story' }, why: { bn: 'কেন?', en: 'Why?' }, how: { bn: 'কীভাবে?', en: 'How?' },
  where: { bn: 'কোথায় লাগে?', en: 'Where?' }, play: { bn: 'খেলা', en: 'Game' }, end: { bn: 'শেষ', en: 'The end' },
};
const NAMES = { w: 'Frau Jilapi', h: 'Herr Brezel' };

// ---------- texts ----------
// '[dat|dem]' becomes coloured. Its line must not be mistaken for the one between two languages.
const TAG = /\[(\w+)\|([^\]]*)\]/g;
const rich = (s) => bold(s.replace(TAG, '\u0001$1\u0002$2\u0003')).replace(/\u0001(\w+)\u0002([^\u0003]*)\u0003/g, '<b class="k-$1">$2</b>');
const parts = (s) => s.replace(TAG, '[$1\u0001$2]').split('|').map((x) => x.replaceAll('\u0001', '|'));
// 'German|Bengali|English' → German with the meaning below; 'Bengali|English' → the language of the app
const named = (s) => { const [de, bn, en] = parts(s); return `<b lang="de">${rich(de)}</b>${bn ? `<small>${esc(both(bn, en))}</small>` : ''}`; };
const either = (s) => { const [a, b] = parts(s); return b === undefined ? `<span lang="de">${rich(a)}</span>` : rich(both(a, b)); };

// ---------- pictures ----------
const man = (shirt, hair = '#1d1619') => `<path d="M14 92c0-24 12-32 26-32s26 8 26 32z" fill="${shirt}"/><circle cx="40" cy="34" r="20" fill="#c98459"/><path d="M19 34c-2-30 44-30 42 0-6-10-14-12-22-12s-16 4-20 12z" fill="${hair}"/><circle cx="33" cy="36" r="2.6" fill="#2a1712"/><circle cx="47" cy="36" r="2.6" fill="#2a1712"/><path d="M33 44q7 6 14 0" fill="none" stroke="#7a3b22" stroke-width="2.6" stroke-linecap="round"/>`;
const PEOPLE = {
  rafi: man('#2f6fde'), mann: man('#4b5563'), kind: `<g transform="translate(8 18) scale(.8)">${man('#ff8a1f', '#5b3420')}</g>`,
  frau: `<path d="M17 74C10 6 70 6 63 74z" fill="#33201f"/>${man('#d6336c', '#33201f')}`,
};
export const isPerson = (name) => name in PEOPLE;
function picture(entry, open) {
  const [name, colour, ...caption] = entry.split('|');
  const lit = colour.startsWith('?') ? (open ? colour.slice(1) : '') : colour;
  return `<figure class="${lit ? `lit k-${lit}` : ''}">${PEOPLE[name] ? `<svg viewBox="0 0 80 94" aria-hidden="true">${PEOPLE[name]}</svg>` : `<span class="step-thing">${icon(name)}</span>`}<figcaption>${named(caption.join('|'))}</figcaption></figure>`;
}
const SHOW = {
  scene: (list, open) => `<div class="step-scene">${list.map((x) => picture(x, open)).join('')}</div>`,
  bars: (list) => `<div class="step-bars">${list.map((x, i) => `<div style="--h:${i + 1}"><i></i>${named(x)}</div>`).join('')}</div>`,
  time: ([from, to, label]) => `<div class="step-time"><i class="now"></i><i class="span" style="left:${from}%;width:${to - from}%"></i><b style="left:${Math.min(78, Math.max(22, (from + to) / 2))}%">${either(label)}</b><small>jetzt</small></div>`,
  change([before, after, noun, meant, means]) {
    const [n1, n2 = n1] = noun.split('>'); const [colour, word] = after.split('|');
    return `<div class="step-change"><div><p lang="de"><s>${esc(before)}</s> ${esc(n1)}</p><small>${esc(both(...meant.split('|')))}</small></div><span class="arrow">${icon('arrow')}</span><div><p lang="de"><b class="k-${colour} pop">${esc(word)}</b> ${esc(n2)}</p><small>${esc(both(...means.split('|')))}</small></div></div>`;
  },
  chairs: ([list, bn, en, end]) => `<div class="step-chairs" lang="de">${list.map((x, i) => `<span><b>${rich(x)}</b><i>${i + 1}</i></span>`).join('')}</div><p class="step-under">${listen(chairText(list, end))}<small>${rich(both(bn, en))}</small></p>`,
  wrong: (text, open) => `<div class="step-line wrong ${open ? 'out' : ''}"><p lang="de">${esc(text)}</p></div>`,
  lines: (list, open, card) => (card.wrong && card.ask && !open ? '' : list.map(([de, bn, en]) => {
    const answer = card.ask?.options[0]; const gap = de.includes('___');
    const text = !gap ? de : open ? de.replace(/\[(\w+)\|___\]/, `[$1|${answer}]`).replace('___', `[verb|${answer}]`) : de.replace(/\[\w+\|___\]/, '___');
    return `<div class="step-line">${gap && !open ? '' : listen(text)}<div><p>${words(text, { answers: gap && !open ? [answer] : [] })}</p><small>${rich(both(bn, en))}</small></div></div>`;
  }).join('')),
  table: ([heads, ...rows]) => `<table class="step-table"><thead><tr>${heads.map((x) => `<th>${either(x)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x) => `<td>${either(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
  note: ([bn, en]) => `<p class="step-note">${rich(both(bn, en))}</p>`,
};
const chairText = (list, end = '.') => (end ? list.join(' ').replace(TAG, '$2') + end : '');

// The German sentences of a card as they are heard, with their translation: for the recordings, the tests and js/sentences.js.
export const sentencesOfCard = (card) => [
  ...(card.lines || []).map(([de, bn, en]) => [de.replace('___', card.ask?.options[0]), bn, en]),
  ...(card.chairs && chairText(card.chairs[0], card.chairs[3]) ? [[chairText(card.chairs[0], card.chairs[3]), card.chairs[1], card.chairs[2]]] : []),
];

// ---------- the place in the lesson ----------
export const hasSteps = (id) => !!STEPS[id];
// { at: the open card, far: the furthest one, doneAt }
export const placeOf = (id) => { const p = store.get().steps[id] || { at: 0, far: 0 }; const last = STEPS[id].length - 1; return { ...p, at: Math.min(p.at, last), far: Math.min(p.far, last) }; };
function goTo(id, at) {
  const p = placeOf(id); const last = STEPS[id].length - 1;
  store.get().steps[id] = { ...p, at, far: Math.max(p.far, at), ...(at === last && !p.doneAt && { doneAt: Date.now() }) };
  if (at === last && !p.doneAt) store.touch();
  store.save();
}
export function stepsLine(id) {
  if (!hasSteps(id)) return '';
  const p = placeOf(id); const all = STEPS[id].length;
  return `<div class="sub step-mark">${icon(p.doneAt ? 'check' : 'book')} ${p.doneAt ? both('গল্পের পাঠ শেষ', 'Story lesson finished') : p.far ? `${both('গল্পের পাঠ', 'Story lesson')} ${p.at + 1}/${all}` : both('গল্পে গল্পে শেখো', 'Learn it as a story')}</div>`;
}

// ---------- the card ----------
export const stepsBox = (id) => (hasSteps(id) ? `<div class="card sheet-story" data-steps="${id}"></div>` : '');
// The right answer is written first; on the screen it moves about.
const order = (options, n) => options.map((_, i) => options[(i + n) % options.length]);
const stance = (card) => (card.part === 'end' ? 'happy/happy' : card.who === 'h' ? (card.wrong ? 'explain/listen' : 'ask/listen') : card.ask ? 'listen/ask' : 'listen/explain');

export function bindSteps(root) {
  const box = root.querySelector('[data-steps]');
  if (!box) return;
  const id = box.dataset.steps; const cards = STEPS[id];
  const answered = new Set();
  function draw() {
    const { at, far } = placeOf(id); const card = cards[at]; const { ask } = card;
    const open = !ask || at < far || answered.has(at); const last = at === cards.length - 1;
    box.innerHTML = `<div class="step-top"><b>${both(PARTS[card.part].bn, PARTS[card.part].en)}</b>${bar(((at + 1) / cards.length) * 100)}<small>${at + 1}/${cards.length}</small></div>
      <div class="step-talk"><div class="step-pair">${couple('still')}</div><p class="step-bubble"><small>${NAMES[card.who]}</small>${rich(both(...card.say))}</p></div>
      ${Object.keys(SHOW).filter((k) => card[k]).map((k) => SHOW[k](card[k], open, card)).join('')}
      ${ask ? `<div class="step-opts">${order(ask.options, at).map((o) => `<button class="opt ${open && o === ask.options[0] ? 'correct' : ''}" data-step-pick="${ask.options.indexOf(o)}" ${open ? 'disabled' : ''}>${either(o)}</button>`).join('')}</div><p class="step-say" role="status">${open ? rich(both(...ask.ok)) : ''}</p>` : ''}
      <div class="step-nav"><button class="btn ghost" data-step="-1" ${at ? '' : 'disabled'}>${both('পেছনে', 'Back')}</button>${last ? `<a class="btn primary" href="#/cheats/${id}/test">${both('এবার টেস্ট দাও', 'Take the test')}</a>` : `<button class="btn primary" data-step="1" ${open ? '' : 'disabled'}>${both('বুঝেছি', 'Got it')}</button>`}</div>
      ${last ? `<button class="btn ghost block" data-step="0">${icon('loop')} ${both('গল্পটা আবার শুরু থেকে', 'The story from the beginning')}</button>` : ''}`;
    pose(box.querySelector('.couple'), stance(card), last ? 'spark' : '');
  }
  box.addEventListener('click', (e) => {
    const go = e.target.closest('[data-step]'); const pick = e.target.closest('[data-step-pick]'); const { at } = placeOf(id);
    if (go) {
      goTo(id, go.dataset.step === '0' ? 0 : at + Number(go.dataset.step)); draw();
      if (box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
    } else if (pick && pick.dataset.stepPick === '0') {
      answered.add(at); draw(); pose(box.querySelector('.couple'), 'happy/happy', 'spark');
      box.querySelector('.step-nav .primary').focus({ preventScroll: true });
    } else if (pick) {
      pick.classList.add('wrong'); pick.disabled = true;
      box.querySelector('.step-say').innerHTML = rich(both(...cards[at].ask.hint)); pose(box.querySelector('.couple'), 'ashamed/explain');
    }
  });
  draw();
}
