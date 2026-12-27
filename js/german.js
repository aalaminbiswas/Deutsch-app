// German text on the pages outside the lessons: every word shows its meaning on a tap, every sentence can be
// translated and heard. The meanings are in data/glosses/ (list "general"), the translations in data/sentences/.
import { esc, say } from './ui.js';
import { t, both } from './i18n.js';
import { icon } from './icons.js';
import { ttsAvailable } from './tts.js';
import { glossed } from './game/gloss.js';
import { translationOf, spokenOf, piecesOf } from './sentences.js';

const SPECIAL = /___|\{([^~{}]*)~([^{}]*)\}|\[(\w+)\|([^\]]+)\]/g;
const BLANK = '<span class="slot">&nbsp;</span>';

// text may contain gaps (___), hints in both languages ('{লিনা~Lina}') and coloured words ('[akk|mich]').
//   answers   what belongs into the gaps; it decides the meaning of the other words and stays hidden until `open`
//   secret    words that are being asked for: no meaning yet
export function words(text, { answers = [], open = false, secret = [] } = {}) {
  let whole = ''; let at = 0; let gap = 0; const marks = [];
  for (const m of text.matchAll(SPECIAL)) {
    whole += text.slice(at, m.index); at = m.index + m[0].length;
    const from = whole.length;
    if (m[0] === '___') {
      const answer = answers[gap++] || '';
      whole += answer;
      marks.push(open && answer ? { from, to: whole.length, cls: 'slot good' } : { from, to: whole.length, html: BLANK });
    } else if (m[3]) { whole += m[4]; marks.push({ from, to: whole.length, cls: `k-${m[3]}` }); } else marks.push({ from, to: from, html: `<span data-hint>${both(m[1], m[2])}</span>` });
  }
  whole += text.slice(at);
  return `<span lang="de" data-sentence="${esc(whole)}">${glossed(whole, secret, { list: 'general', marks, asked: answers.length > 0 && !open })}</span>`;
}

// Plays a text sentence by sentence, as it was recorded.
export function listen(text) {
  const lines = spokenOf(text);
  if (lines.length < 2) return lines.length ? say(lines[0]) : '';
  return ttsAvailable() ? `<button class="say" data-lines="${esc(JSON.stringify(lines))}" aria-label="${t('play')}">${icon('speaker')}</button>` : '';
}

// Under a text: a button for the translation and one for the sound. Both stand in an element with data-tr.
//   meaning   { bn, en }, if the content brings its own translation    shown   the translation is open from the start
export function help(text, { meaning, sound = '', shown = false } = {}) {
  const found = meaning ? [meaning.bn, meaning.en] : translationOf(text);
  if (!found && !sound) return '';
  return `<div class="help-row">${sound}${found ? `<button class="pill-btn" data-translate aria-expanded="${shown}">${icon('globe')} ${t('translation')}</button>` : ''}</div>${found ? `<div class="tr" ${shown ? '' : 'hidden'}>${esc(both(...found))}</div>` : ''}`;
}

// A longer text: every sentence can be translated on its own, directly below it.
export function sentence({ text, tr }) {
  const german = words(text.trimEnd());
  return tr ? `<span class="sent" data-tr>${german}<button class="tr-btn" data-translate aria-expanded="false" aria-label="${t('translation')}">${icon('globe')}</button><span class="tr" hidden>${esc(both(...tr))}</span></span> ` : `${german} `;
}
export const passage = (text) => text.split('\n').map((line) => (line.trim() ? piecesOf(line).map(sentence).join('') : '')).join('\n');
// The same in a box, with buttons for the sound and for all translations at once.
//   sound   the text as it was recorded, if that is not `text`
export const textBox = (text, { sound = text } = {}) => `<div data-text><div class="text-block" lang="de">${passage(text)}</div>
  <div class="btn-row">${sound && ttsAvailable() ? `<button class="btn ghost" data-say="${esc(sound)}">${icon('speaker')} ${t('play')}</button>` : ''}<button class="btn ghost" data-translate-all>${icon('globe')} ${t('translate_all')}</button></div></div>`;
// What was said, line by line: [{ s: speaker, t: text }].
export const transcript = (lines) => `<div class="card script" data-text>${lines.map((l) => `<p>${say(l.t)} ${l.s ? `<b>${esc(l.s)}:</b> ` : ''}${passage(l.t)}</p>`).join('')}</div>`;

const openLine = (button, open) => { button.closest('[data-tr]').querySelector('.tr').hidden = !open; button.setAttribute('aria-expanded', open); };
export function clickGerman(e) {
  const all = e.target.closest('[data-translate-all]');
  if (all) {
    const buttons = [...all.closest('[data-text]').querySelectorAll('[data-translate]')];
    const open = buttons.some((b) => b.getAttribute('aria-expanded') !== 'true');
    buttons.forEach((b) => openLine(b, open));
    return true;
  }
  const button = e.target.closest('[data-translate]');
  if (!button) return false;
  openLine(button, button.getAttribute('aria-expanded') !== 'true');
  return true;
}
