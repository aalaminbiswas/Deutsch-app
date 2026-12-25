import { store } from './store.js';

let voices = [];
const load = () => { voices = speechSynthesis.getVoices().filter((v) => /^de(-|_|$)/i.test(v.lang)); };
if ('speechSynthesis' in window) { load(); speechSynthesis.onvoiceschanged = load; }

export const ttsAvailable = () => 'speechSynthesis' in window;
export const hasGermanVoice = () => voices.length > 0;

// speak(text) or speak([{t, s}]) for dialogues; alternates voice/pitch per speaker.
export function speak(input, { onend } = {}) {
  if (!ttsAvailable()) { onend && onend(); return; }
  speechSynthesis.cancel();
  const lines = Array.isArray(input) ? input : [{ t: input }];
  const rate = store.get().settings.rate || 0.9;
  const speakers = [...new Set(lines.map((l) => l.s || ''))];
  lines.forEach((l, i) => {
    const u = new SpeechSynthesisUtterance(l.t.replace(/[_]{2,}/g, '…'));
    u.lang = 'de-DE';
    u.rate = rate;
    const idx = speakers.indexOf(l.s || '');
    if (voices.length) u.voice = voices[idx % voices.length];
    u.pitch = idx % 2 ? 0.8 : 1.1;
    if (i === lines.length - 1 && onend) u.onend = onend;
    speechSynthesis.speak(u);
  });
}
export const stop = () => ttsAvailable() && speechSynthesis.cancel();
