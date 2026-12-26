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
export function glossed(text, secret = []) {
  if (!unit) return esc(text);
  const hidden = new Set(secret.map((x) => x.split(' + ')[0]).flatMap((x) => [bare(x).toLowerCase(), ...keyWords(x)])); // 'laut + Dat.'
  const ends = [...hidden].filter((x) => x.length > 5 && !x.includes(' ')); // 'Vollnarkose' gives away 'Narkose'
  let html = ''; let at = 0;
  for (const w of glossesOf(text, unit)) {
    html += esc(text.slice(at, w.at));
    const word = w.text.toLowerCase(); // 'erneuerbare' also belongs to 'erneuerbar'
    const locked = w.en && [bare(w.base).toLowerCase(), word, word.replace(/e[nrsm]?$/, ''), ...keyWords(w.base)].some((x) => hidden.has(x) || ends.some((e) => x.endsWith(e)));
    html += w.en ? `<span class="gw" data-group="${w.group}" data-base="${esc(w.base)}" data-en="${esc(w.en)}"${locked ? ' data-locked' : ''}>${esc(w.text)}</span>` : esc(w.text);
    at = w.end;
  }
  return html + esc(text.slice(at));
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
    : `<div class="gloss-text"><span lang="de">${esc(word.dataset.base)}</span><b lang="en">${esc(word.dataset.en)}</b></div>${canKeep(word.dataset.base) ? '<button class="gloss-keep" data-keep></button>' : ''}${line ? `<button data-line>${t(line.hidden ? 'gloss_line' : 'gloss_line_hide')}</button>` : ''}`;
  const button = el.querySelector('[data-line]');
  if (button) button.onclick = () => { line.hidden = !line.hidden; closeGloss(); };
  const keep = el.querySelector('[data-keep]');
  if (keep) bindKeep(keep, word);
  document.body.append(el);
  words.forEach((w) => w.classList.add('on'));
  open = { el, words, word };
  // Above the tapped word, inside the screen; below it if the top bar is in the way.
  const box = word.getClientRects()[0]; const size = el.getBoundingClientRect(); const edge = 10;
  const middle = box.left + box.width / 2;
  const left = Math.max(edge, Math.min(middle - size.width / 2, document.documentElement.clientWidth - size.width - edge));
  const bar = document.querySelector('.player-top')?.getBoundingClientRect().bottom || 0;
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
