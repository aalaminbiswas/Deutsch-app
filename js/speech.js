// Speech recognition: what the learner says comes back as text. The phone's own service does it (Google or Apple),
// so it needs the internet. The app keeps neither the voice nor the text. Without it, lessons record and compare instead.
import { store } from './store.js';

const Recognition = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
// iPhones can stay deaf after a session was cut off (bugs.webkit.org/show_bug.cgi?id=321436), so there it always ends by itself.
const mayCut = !/iPhone|iPad|iPod/.test(navigator.userAgent || '') && !(navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform || ''));
const SILENT_AFTER = 9000; // ms without any sign from the service
const LONGEST = 60000;

// Chrome on Android hands out a long talk again and again from its beginning: 'ich', 'ich bin', 'ich bin müde'.
// A part that begins with everything before it takes its place; other parts are put behind it.
export function joinParts(parts) {
  const plain = (s) => s.toLowerCase().replace(/[.,?!]/g, '').replace(/\s+/g, ' ').trim();
  return parts.map((p) => p.trim()).filter(Boolean).reduce((said, part) => {
    const [a, b] = [plain(said), plain(part)];
    return b === a || b.startsWith(`${a} `) ? part : `${said} ${part}`.trim();
  }, '');
}

let session = null; // the running one: { rec, cancel, ended }
let failures = 0;
let blocked = ''; // why it cannot be used until the app is opened again

export const speechOn = () => !!Recognition && store.get().settings.speech && !blocked && navigator.onLine !== false;
export const speechExists = () => !!Recognition;
export const speechProblem = () => blocked;

// onText(texts): what was understood so far, best guess first. onEnd(texts, problem): exactly once.
// problem: '' | 'quiet' (nothing said) | 'denied' (no microphone) | 'broken' (no service, no internet, no answer)
export async function listen({ onText = () => {}, onEnd, long = false }) {
  const before = session;
  if (before) { stopListening(); await Promise.race([before.ended, new Promise((r) => { setTimeout(r, 2500); })]); }
  const rec = new Recognition();
  let texts = []; let problem = ''; let over = false; let watch; let done;
  const me = { rec, ended: new Promise((r) => { done = r; }), cancel: () => { over = true; clearTimeout(watch); } };
  session = me;
  const finish = () => {
    clearTimeout(watch); clearTimeout(limit); done();
    if (session === me) session = null;
    if (over) return;
    over = true;
    if (texts.length) { failures = 0; problem = ''; } else problem ||= 'quiet';
    if (problem === 'broken' && ++failures >= 2) blocked = 'broken';
    if (problem === 'denied') blocked = 'denied';
    onEnd(texts, problem);
  };
  const silent = () => { problem = 'broken'; if (mayCut) rec.abort(); finish(); };
  const alive = () => { clearTimeout(watch); watch = setTimeout(silent, SILENT_AFTER * (long ? 2 : 1)); };
  const limit = setTimeout(() => { if (mayCut) rec.stop(); else finish(); }, LONGEST);
  rec.lang = 'de-DE'; rec.interimResults = true; rec.continuous = long && mayCut; rec.maxAlternatives = 4;
  rec.onstart = rec.onaudiostart = rec.onspeechstart = alive;
  rec.onresult = (e) => {
    if (over) return;
    alive();
    const parts = [...e.results];
    const best = joinParts(parts.map((p) => p[0].transcript));
    if (!best) return;
    // Other guesses only make sense when the whole sentence came as one part.
    texts = parts.length === 1 ? [...parts[0]].map((a) => a.transcript.trim()).filter(Boolean) : [best];
    onText(texts);
  };
  rec.onerror = (e) => {
    problem = { 'not-allowed': 'denied', 'audio-capture': 'denied', 'no-speech': 'quiet', aborted: 'quiet' }[e.error] || 'broken';
  };
  rec.onend = finish;
  alive();
  try { rec.start(); } catch { problem = 'broken'; finish(); }
}

// The learner is done speaking. On an iPhone the session goes on until it hears silence.
export function finishListening() { if (session && mayCut) session.rec.stop(); }
export const canFinish = () => mayCut;
// The learner has left the screen: nothing more is reported.
export function stopListening() {
  if (!session) return;
  session.cancel();
  if (mayCut) session.rec.abort();
}
