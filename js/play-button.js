// Every button that plays German works the same way: a tap plays, a second tap stops.
// While it plays the button shows a stop sign. Starting another one stops the first.
// Under a long recording there is a bar to drag, as in a video; after a stop it goes on from there.
import { speak, stop, seek, playhead } from './tts.js';
import { icon } from './icons.js';
import { t } from './i18n.js';

const LONG = 8; // seconds
const bars = new WeakMap(); // button → its bar
const clock = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

function addBar(button, length) {
  const el = document.createElement('div');
  el.className = 'seek';
  el.innerHTML = `<input type="range" min="0" max="${length.toFixed(1)}" step="0.1" value="0" aria-label="${t('seek_sound')}"><span class="seek-time"></span>`;
  const [input, time] = el.children;
  const bar = { at: 0, held: false, show(sec) {
    input.value = sec; input.style.setProperty('--done', `${sec / length * 100}%`);
    time.textContent = `${clock(sec)} / ${clock(length)}`; input.setAttribute('aria-valuetext', time.textContent);
  } };
  input.oninput = () => { bar.held = true; bar.show(+input.value); };
  input.onchange = () => { bar.held = false; bar.at = +input.value; if (button.classList.contains('playing')) seek(bar.at); };
  bar.show(0);
  let before = button.closest('.btn-row') || button;
  if (before.nextElementSibling?.matches('.speed')) before = before.nextElementSibling;
  before.after(el);
  bars.set(button, bar);
}

// lines and options as for speak(); bar: false leaves the bar out. Returns false when the tap has stopped the sound.
export function playOn(button, lines, { onend, bar: withBar = true, ...options } = {}) {
  if (button.classList.contains('playing')) { stop(); return false; }
  stop(); // first, so that the button that was playing gets its own look back
  const look = button.innerHTML; const label = button.getAttribute('aria-label');
  const small = button.matches('.say, .listen-btn');
  button.classList.add('playing');
  button.innerHTML = small ? icon('stop') : `${icon('stop')} <span>${t('stop_sound')}</span>`;
  if (label) button.setAttribute('aria-label', t('stop_sound'));
  const timer = setInterval(() => { const bar = bars.get(button); if (bar && !bar.held) bar.show(playhead()); }, 200);
  speak(lines, { ...options, from: bars.get(button)?.at,
    onready: (length) => { if (withBar && !small && length >= LONG && !bars.has(button)) addBar(button, length); },
    onend: ({ at }) => {
      clearInterval(timer);
      const bar = bars.get(button);
      if (bar) { bar.at = at; if (!bar.held) bar.show(at); }
      button.classList.remove('playing');
      button.innerHTML = look;
      if (label) button.setAttribute('aria-label', label);
      onend?.();
    } });
  return true;
}
