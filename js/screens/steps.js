// The explanation at the top of a cheat sheet: what has to be understood (violet) and what has to be learned by heart
// (yellow). The texts are in data/steps/ (format in index.js there). They contain the tables of the sheet, which can be
// covered to test oneself.
import STEPS from '../../data/steps/index.js';
import { both } from '../i18n.js';
import { esc, bold } from '../ui.js';
import { icon } from '../icons.js';
import { words, listen } from '../german.js';
import { askedSentence } from '../step-sentences.js';

const num = (n) => both(String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]), String(n));
const KIND = {
  u: { name: ['বোঝো', 'Understand'], icon: 'bulb', about: ['একবার বুঝলেই হবে, মুখস্থ লাগবে না।', 'Understand it once. No need to learn it by heart.'] },
  m: { name: ['মুখস্থ করো', 'Memorise'], icon: 'star', about: ['এগুলো বারবার পড়ে মনে রাখতে হবে।', 'Read these again and again until you know them.'] },
  b: { name: ['এবার একসাথে', 'Now put it together'] },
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

export function stepsBox(sheet, tableHTML) {
  const lesson = STEPS[sheet.id]; const seen = {};
  const plan = (kind) => `<div class="${kind}"><b>${icon(KIND[kind].icon)} ${both(...KIND[kind].name)}</b><small>${both(...KIND[kind].about)}</small><ul>${lesson.parts.filter((x) => x.kind === kind).map((x) => `<li>${rich(both(...x.title))}</li>`).join('')}</ul></div>`;
  let asks = 0;
  const block = (title) => (b) => { if (b.ask) { asks += 1; return `<div class="step-ask" data-ask="${asks - 1}">${askHTML(b, turn(sheet.id, asks - 1))}</div>`; } const [name] = Object.keys(b); return SHOW[name](b[name], sheet, tableHTML, title); };
  return `<p class="step-goal">${both('শেষ করলে তুমি নিজে বলতে পারবে:', 'At the end you can say this yourself:')}</p>${line(lesson.goal)}
    <div class="step-plan">${plan('u')}${plan('m')}</div>
    ${lesson.parts.map((part) => { seen[part.kind] = (seen[part.kind] || 0) + 1; return `<section class="step-part ${part.kind}"><p class="step-tag">${KIND[part.kind].icon ? icon(KIND[part.kind].icon) : ''} ${both(...KIND[part.kind].name)}${part.kind === 'b' ? '' : ` ${num(seen[part.kind])}`}</p><h2>${rich(both(...part.title))}</h2>${part.blocks.map(block(part.title)).join('')}</section>`; }).join('')}`;
}

export function bindSteps(root, id) {
  if (!hasSteps(id)) return;
  const asks = STEPS[id].parts.flatMap((part) => part.blocks).filter((b) => b.ask);
  root.addEventListener('click', (e) => {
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
