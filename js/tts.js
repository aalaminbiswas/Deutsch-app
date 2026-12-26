// Speaks German: plays the recording of a text (audio/) and falls back to the browser's own voice.
import { store } from './store.js';
import { mix, canMix } from './soundscape.js';
import { audioKey } from './audio-key.js';
import CLIPS, { MB } from '../data/audio-index.js';

export const AUDIO_MB = MB;

// A recording is named "key" or "key.2" for a newer take of the same text.
const clips = new Map(CLIPS.map((name) => [name.split('.')[0], name]));
const clipOf = (text) => clips.get(audioKey(text));
const url = (name) => `audio/${name}.mp3`;

let voices = [];
const hasSpeech = 'speechSynthesis' in window;
const load = () => { voices = speechSynthesis.getVoices().filter((v) => /^de(-|_|$)/i.test(v.lang)); };
if (hasSpeech) { load(); speechSynthesis.onvoiceschanged = load; }

export const ttsAvailable = () => hasSpeech || clips.size > 0;
export const hasGermanVoice = () => voices.length > 0 || clips.size > 0;

// ---------- recordings on this phone ----------
const CACHE = 'audio';
const openCache = async () => { try { return await caches.open(CACHE); } catch { return null; } };

// The recording as a Blob. It stays on the phone after the first time.
async function fetchClip(name) {
  const cache = await openCache();
  const hit = await cache?.match(url(name));
  if (hit) return hit.blob();
  const res = await fetch(url(name));
  if (!res.ok) throw new Error(`${url(name)}: ${res.status}`);
  await cache?.put(url(name), res.clone()).catch(() => {}); // a full phone must not stop playback
  return res.blob();
}

const missingClips = async (cache) => {
  const have = new Set((await cache.keys()).map((r) => new URL(r.url).pathname.split('/').pop()));
  return CLIPS.filter((name) => !have.has(`${name}.mp3`));
};
export async function audioStatus() {
  const cache = await openCache();
  return { total: CLIPS.length, saved: cache ? CLIPS.length - (await missingClips(cache)).length : 0 };
}
// Saves every recording for offline use; can be stopped and continued at any time.
export async function downloadAudio(onProgress) {
  const cache = await openCache();
  if (!cache) throw new Error('no cache');
  const current = new Set(CLIPS.map((name) => `${name}.mp3`));
  for (const r of await cache.keys()) if (!current.has(new URL(r.url).pathname.split('/').pop())) await cache.delete(r);
  const todo = await missingClips(cache);
  let saved = CLIPS.length - todo.length;
  const worker = async () => {
    for (let name = todo.shift(); name; name = todo.shift()) {
      const res = await fetch(url(name));
      if (!res.ok) throw new Error(`${url(name)}: ${res.status}`);
      await cache.put(url(name), res);
      onProgress(++saved, CLIPS.length);
    }
  };
  await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
}

// ---------- speed ----------
export const SPEEDS = [0.75, 1, 1.25];
const NORMAL = 0.9; // the phone's own voice is calmer than usual, like the recordings
export const speed = () => (SPEEDS.includes(store.get().settings.speed) ? store.get().settings.speed : 1);
export function setSpeed(n) { store.setting('speed', n); if (player) player.playbackRate = n; }
export const nextSpeed = () => setSpeed(SPEEDS[(SPEEDS.indexOf(speed()) + 1) % SPEEDS.length]);

// ---------- playback ----------
// One audio element for everything: iPhones only let an element play later on
// if it was started once directly by a tap, which the silent clip does.
const SILENCE = 'data:audio/wav;base64,UklGRoUAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YWEAAACA' + 'gICA'.repeat(32);
let player = null;
let current = null; // { onend } of what is playing now

function playClip(blob, run) {
  return new Promise((resolve, reject) => {
    const src = URL.createObjectURL(blob);
    const done = (fn) => (v) => { URL.revokeObjectURL(src); fn(v); };
    player.onended = done(resolve); player.onerror = done(reject); run.cancel = done(resolve);
    player.src = src;
    player.playbackRate = speed();
    player.play().catch(done(reject));
  });
}
function speakLine(text, idx, run) {
  return new Promise((resolve) => {
    if (!hasSpeech) { resolve(); return; }
    const u = new SpeechSynthesisUtterance(text.replace(/_{2,}/g, '…'));
    u.lang = 'de-DE';
    u.rate = run.rate;
    if (voices.length) u.voice = voices[idx % voices.length];
    u.pitch = idx % 2 ? 0.8 : 1.1;
    u.onend = resolve; u.onerror = resolve; run.cancel = resolve;
    speechSynthesis.speak(u);
  });
}

// speak(text) or speak([{t, s}]) for dialogues; early: people interrupt each other, see mix() (only with a place). Must be called from a tap.
// place: { name, level, crowd } puts the conversation into a noisy place (js/soundscape.js); crowd: texts for the people there.
let mixed = null; // { key, blob } of the last one: it sounds the same when it is played again
async function inPlace(texts, blobs, early, { name, level, crowd = [] }) {
  const key = [name, ...texts].join('|');
  if (mixed?.key === key) return mixed.blob;
  if (!canMix() || !blobs.every(Boolean)) return null;
  const others = (await Promise.all(crowd.map((x) => { const clip = clipOf(x); return clip ? fetchClip(clip).catch(() => null) : null; }))).filter(Boolean);
  const blob = await mix(blobs, { place: name, level, others, early }).catch(() => null);
  if (blob) mixed = { key, blob };
  return blob;
}
export async function speak(input, { place, onend } = {}) {
  stop();
  const lines = Array.isArray(input) ? input : [{ t: input }];
  const run = { onend, get rate() { return speed() * NORMAL; } };
  current = run;
  const speakers = [...new Set(lines.map((l) => l.s || ''))];
  if (clips.size) {
    player ||= new Audio();
    player.onended = player.onerror = null;
    player.src = SILENCE;
    player.play().catch(() => {});
  }
  const blobs = lines.map((l) => { const name = clipOf(l.t); return name ? fetchClip(name).catch(() => null) : null; });
  const whole = place && await inPlace(lines.map((l) => l.t), await Promise.all(blobs), lines.map((l) => l.early || 0), place);
  if (current !== run) return;
  if (whole) {
    await playClip(whole, run).catch(() => {});
    if (current !== run) return;
    current = null; onend?.();
    return;
  }
  for (let i = 0; i < lines.length; i++) {
    const blob = blobs[i] && await blobs[i];
    if (current !== run) return;
    try {
      if (blob) await playClip(blob, run); else await speakLine(lines[i].t, speakers.indexOf(lines[i].s || ''), run);
    } catch { if (current === run) await speakLine(lines[i].t, speakers.indexOf(lines[i].s || ''), run); }
    if (current !== run) return;
  }
  current = null;
  onend?.();
}
export function stop() {
  const run = current; current = null;
  if (hasSpeech) speechSynthesis.cancel();
  player?.pause();
  run?.cancel?.();
  run?.onend?.();
}
