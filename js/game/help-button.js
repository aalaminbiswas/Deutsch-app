// The help button on questions with a written answer: beginning, then words to choose from, then the answer.
// A question that needed help does not count as known; it comes back.
import { t } from '../i18n.js';
import { esc } from '../ui.js';
import { icon } from '../icons.js';
import { beginning, choicesFor, pieces } from './help-ideas.js';

export const helpButton = () => `<div class="help-steps" data-steps><div data-given></div><button type="button" class="hint-btn" data-help>${icon('bulb')} <span>${t('help_1')}</span></button></div>`;

// input   the field; answer: what is right; pool, right: see choicesFor; seen: the first letter is on the screen already
// onShow  called when the learner asks for the answer itself
export function bindHelp(root, { input, answer, pool, right, seen, onShow }) {
  const box = root.querySelector('[data-steps]'); const given = box.querySelector('[data-given]'); const button = box.querySelector('[data-help]');
  const state = { used: false };
  const label = (key) => { button.querySelector('span').textContent = t(key); };
  const typed = () => { input.dispatchEvent(new Event('input')); };
  const row = (words, cls) => `<div class="${cls}" lang="de">${words.map((x) => `<button type="button" class="tile-word" data-put="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;
  const tiles = pieces(answer);
  const steps = [
    () => { given.innerHTML = `<p class="help-begin" lang="de">${esc(beginning(answer, { seen }))}</p>`; label('help_2'); },
    () => {
      const words = tiles || choicesFor(answer, pool, right);
      if (!words.length) { steps[2](); return; }
      given.insertAdjacentHTML('beforeend', `<p class="muted small">${t(tiles ? 'help_tiles' : 'help_pick')}</p>${row(words, 'tiles')}`);
      given.querySelectorAll('[data-put]').forEach((b) => { b.onclick = () => {
        if (tiles) {
          if (b.classList.contains('used')) return;
          input.value = `${input.value.trim()} ${b.dataset.put}`.trim(); b.classList.add('used');
        } else {
          input.value = b.dataset.put;
          given.querySelectorAll('[data-put]').forEach((x) => x.classList.toggle('sel', x === b));
        }
        typed();
      }; });
      // Words put together start with an empty field; if the learner empties it again, all words are back.
      if (tiles) { input.value = ''; typed(); input.addEventListener('input', () => { if (!input.value.trim()) given.querySelectorAll('.used').forEach((x) => x.classList.remove('used')); }); }
      label('help_3');
    },
    () => { onShow(); },
  ];
  let at = 0;
  button.onclick = () => { state.used = true; steps[at++](); if (box.isConnected) box.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
  return state;
}
