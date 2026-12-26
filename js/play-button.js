// Every button that plays German works the same way: a tap plays, a second tap stops.
// While it plays the button shows a stop sign. Starting another one stops the first.
import { speak, stop } from './tts.js';
import { icon } from './icons.js';
import { t } from './i18n.js';

// lines and options as for speak(). Returns false when the tap has stopped the sound.
export function playOn(button, lines, { onend, ...options } = {}) {
  if (button.classList.contains('playing')) { stop(); return false; }
  stop(); // first, so that the button that was playing gets its own look back
  const look = button.innerHTML; const label = button.getAttribute('aria-label');
  const small = button.matches('.say, .listen-btn');
  button.classList.add('playing');
  button.innerHTML = small ? icon('stop') : `${icon('stop')} <span>${t('stop_sound')}</span>`;
  if (label) button.setAttribute('aria-label', t('stop_sound'));
  speak(lines, { ...options, onend: () => {
    button.classList.remove('playing');
    button.innerHTML = look;
    if (label) button.setAttribute('aria-label', label);
    onend?.();
  } });
  return true;
}
