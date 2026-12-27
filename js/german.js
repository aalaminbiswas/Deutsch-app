// German text on the pages outside the lessons: every word shows its meaning on a tap, every sentence can be
// translated and heard. The meanings are in data/glosses/ (list "general"), the translations in data/sentences/.
import { esc, say } from './ui.js';
import { t, both } from './i18n.js';
import { icon } from './icons.js';
import { ttsAvailable } from './tts.js';
import { glossed } from './game/gloss.js';
import { translationOf, spokenOf } from './sentences.js';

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
export function clickGerman(e) {
  const button = e.target.closest('[data-translate]');
  if (!button) return false;
  const line = button.closest('[data-tr]').querySelector('.tr');
  line.hidden = !line.hidden;
  button.setAttribute('aria-expanded', !line.hidden);
  return true;
}
