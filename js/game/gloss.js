// Tap a word in a story or everyday scene to see its English meaning in a small bubble above it.
// The meanings are in data/glosses/; units without them are shown as plain text.
import { t } from '../i18n.js';
import { esc, toast } from '../ui.js';
import { hasGlosses, glossesOf, split } from './gloss-lookup.js';
import { bare } from './exercises.js';
import { canKeep, isKept, keepWord, dropWord } from './keep.js';
import { sentencesOf } from '../german-checks.js';

let unit = null;
export const useGlosses = (unitId) => { unit = unitId && hasGlosses(unitId) ? unitId : null; closeGloss(); };
export const glossesOn = () => unit !== null;

// The longer words of an entry such as "Bescheid sagen / geben"; short ones say too little about it.
const keyWords = (entry) => [
  ...split(entry).map((w) => w.word.toLowerCase()).filter((w) => w.length > 4),
  ...(entry.includes(' / ') ? entry.split(' / ').filter((x) => !x.includes(' ')).map((x) => x.toLowerCase()) : []), // 'geil / super / mega'
];

// German text as HTML in which every word with a meaning can be tapped.
// `secret` lists words that are being asked for: they show no meaning until unlock() is called.
//   list    whose meanings are used (js/game/gloss-lookup.js); usually those of the open unit
//   marks   [{ from, to, html }] replaces a place in the text, [{ from, to, cls }] colours it
//   asked   the replaced places are still being asked for: words that belong to them show nothing either, and nouns no article
export function glossed(text, secret = [], { list = unit, marks = [], asked = false } = {}) {
  // The text between two places, with everything that is marked there.
  const piece = (from, to) => {
    let html = ''; let at = from; const end = to === text.length;
    for (const m of marks) {
      if (m.html ? m.from < from || (m.from >= to && !(end && m.from === to)) : m.to <= at || m.from >= to) continue;
      const [a, b] = [Math.max(m.from, at), Math.min(m.to, to)];
      html += esc(text.slice(at, a)) + (m.html || `<b class="${m.cls}">${esc(text.slice(a, b))}</b>`); at = b;
    }
    return html + esc(text.slice(at, to));
  };
  if (!list) return piece(0, text.length);
  const items = glossesOf(text, list);
  const covered = (w) => marks.some((m) => m.html && m.from < w.end && m.to > w.at);
  const open = new Set(asked ? items.filter(covered).map((w) => w.group) : []); // groups of the words in the gaps
  const hidden = new Set(secret.map((x) => x.split(' + ')[0]).flatMap((x) => [bare(x).toLowerCase(), ...keyWords(x)])); // 'laut + Dat.'
  const ends = [...hidden].filter((x) => x.length > 5 && !x.includes(' ')); // 'Vollnarkose' gives away 'Narkose'
  let html = ''; let at = 0;
  for (const w of items) {
    if (covered(w)) continue;
    html += piece(at, w.at);
    const word = w.text.toLowerCase(); // 'erneuerbare' also belongs to 'erneuerbar'
    const locked = w.en && (open.has(w.group) || [bare(w.base).toLowerCase(), word, word.replace(/e[nrsm]?$/, ''), ...keyWords(w.base)].some((x) => hidden.has(x) || ends.some((e) => x.endsWith(e))));
    html += w.en ? `<span class="gw" data-group="${w.group}" data-base="${esc(w.base)}" data-en="${esc(w.en)}"${asked && bare(w.base) !== w.base ? ` data-show="${esc(bare(w.base))}"` : ''}${locked ? ' data-locked' : ''}>${piece(w.at, w.end)}</span>` : piece(w.at, w.end);
    at = w.end;
  }
  return html + piece(at, text.length);
}
export const unlock = (root) => root.querySelectorAll('[data-locked]').forEach((w) => w.removeAttribute('data-locked'));

// ---------- the bubble ----------
let open = null; // { el, words }

export function closeGloss() {
  if (!open) return;
  open.el.remove();
  open.words.forEach((w) => w.classList.remove('on'));
  open = null;
}

// The sentence a tapped word stands in.
function sentenceOf(word) {
  const whole = word.closest('[data-sentence]')?.dataset.sentence;
  if (whole) return sentencesOf(whole).find((s) => s.text.includes(word.textContent))?.text || '';
  const text = word.parentElement.textContent;
  const before = document.createRange(); before.setStart(word.parentElement, 0); before.setEndBefore(word);
  const at = before.toString().length;
  return sentencesOf(text).find((s) => at >= s.from && at < s.to)?.text || '';
}

// '+' keeps the word for the review; a second tap takes a word back that was kept just now.
function bindKeep(button, word) {
  const { base, en } = word.dataset; let mine = false;
  const draw = () => {
    const kept = isKept(base);
    button.textContent = kept ? '✓' : '+';
    button.setAttribute('aria-label', t(kept ? 'gloss_kept' : 'gloss_keep'));
    button.classList.toggle('kept', kept);
  };
  button.onclick = () => {
    if (!isKept(base)) { keepWord({ base, en, sentence: sentenceOf(word) }); mine = true; toast(t('gloss_kept')); } else if (mine) { dropWord(base); mine = false; toast(t('gloss_dropped')); } else toast(t('gloss_kept'));
    draw();
  };
  draw();
}

function show(word) {
  const words = [...word.parentElement.querySelectorAll(`.gw[data-group="${word.dataset.group}"]`)];
  const line = word.closest('[data-tr]')?.querySelector('.tr');
  const el = document.createElement('div');
  el.className = 'gloss';
  el.setAttribute('role', 'status');
  el.innerHTML = 'locked' in word.dataset
    ? `<div class="gloss-text">${t('gloss_locked')}</div>`
    : `<div class="gloss-text"><span lang="de">${esc(word.dataset.show || word.dataset.base)}</span><b lang="en">${esc(word.dataset.en)}</b></div>${canKeep(word.dataset.base) ? '<button class="gloss-keep" data-keep></button>' : ''}${line ? `<button data-line>${t(line.hidden ? 'gloss_line' : 'gloss_line_hide')}</button>` : ''}`;
  const button = el.querySelector('[data-line]');
  if (button) button.onclick = () => { line.hidden = !line.hidden; line.parentElement.querySelector('[data-translate]')?.setAttribute('aria-expanded', !line.hidden); closeGloss(); };
  const keep = el.querySelector('[data-keep]');
  if (keep) bindKeep(keep, word);
  document.body.append(el);
  words.forEach((w) => w.classList.add('on'));
  open = { el, words, word };
  // Above the tapped word, inside the screen; below it if the top bar is in the way.
  const box = word.getClientRects()[0]; const size = el.getBoundingClientRect(); const edge = 10;
  const middle = box.left + box.width / 2;
  const left = Math.max(edge, Math.min(middle - size.width / 2, document.documentElement.clientWidth - size.width - edge));
  const bar = document.querySelector('.player-top, .topbar')?.getBoundingClientRect().bottom || 0;
  const above = box.top - size.height - 9;
  el.classList.toggle('below', above < bar);
  el.style.left = `${left}px`;
  el.style.top = `${above < bar ? box.bottom + 9 : above}px`;
  el.style.setProperty('--tip', `${middle - left}px`);
}

// Called once when the app starts.
export function listenForTaps() {
  // Runs before the handlers of the page, so a tap on a word does not also open the translation of its line.
  document.addEventListener('click', (e) => {
    if (e.target.closest('.gloss')) return;
    const word = e.target.closest('.gw');
    const again = word && open?.words.includes(word);
    closeGloss();
    if (!word) return;
    e.stopPropagation();
    if (!again) show(word);
  }, true);
  document.addEventListener('scroll', closeGloss, { capture: true, passive: true });
  window.addEventListener('resize', closeGloss);
}
