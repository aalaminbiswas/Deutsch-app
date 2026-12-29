// Speaks German: plays the recording of a text (audio/) and falls back to the browser's own voice.
import { store } from './store.js';
import { mix, canMix } from './soundscape.js';
import { audioKey } from './audio-key.js';
import { toast } from './ui.js';
import { t } from './i18n.js';
import CLIPS, { MB } from '../data/audio-index.js';

export const AUDIO_MB = MB;

// A recording is named "key" or "key.2" for a newer take of the same text.
const clips = new Map(CLIPS.map((name) => [name.split('.')[0], name]));
const clipOf = (text) => clips.get(audioKey(text));
// A line { t, v } wants the recording of one certain voice (the pronunciation game has every word in all voices).
const clipOfLine = (l) => (l.v && clips.get(audioKey(`${l.t}@${l.v}`))) || clipOf(l.t);
// Has this text been recorded, or would the phone's own voice have to read it?
export const isRecorded = (text) => !!clipOf(text);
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

// The recording as a Blob, or null if it cannot be loaded (after a second try). It stays on the phone after the first time.
const loadClip = (name) => fetchClip(name).catch(() => fetchClip(name)).catch(() => null);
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

function playClip(blob, run, at) {
  return new Promise((resolve, reject) => {
    const src = URL.createObjectURL(blob);
    const done = (fn) => (v) => { URL.revokeObjectURL(src); fn(v); };
    player.onended = done(resolve); player.onerror = done(reject); run.cancel = done(resolve);
    run.waiting = at; // a position can only be set once the length is known
    player.onloadedmetadata = () => { if (at) player.currentTime = at; run.waiting = null; };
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
// from: seconds to start at; onready(length) is called when the length in seconds is known (only if everything is recorded);
// onend({ finished, at }): finished is false when stop() ended it, at is the position then.
export async function speak(input, { place, onend, from = 0, onready } = {}) {
  stop();
  const lines = Array.isArray(input) ? input : [{ t: input }];
  const run = { onend, i: 0, waiting: 0, get rate() { return speed() * NORMAL; } };
  current = run;
  const speakers = [...new Set(lines.map((l) => l.s || ''))];
  if (clips.size) {
    player ||= new Audio();
    player.onended = player.onerror = player.onloadedmetadata = null;
    player.src = SILENCE;
    player.play().catch(() => {});
  }
  let blobs = lines.map((l) => { const name = clipOfLine(l); return name ? loadClip(name) : null; });
  const whole = place && await inPlace(lines.map((l) => l.t), await Promise.all(blobs), lines.map((l) => l.early || 0), place);
  if (current !== run) return;
  if (whole) blobs = [whole];
  const measured = Promise.all(blobs).then((all) => {
    if (current !== run || !all.every(Boolean)) return;
    run.lengths = all.map(seconds);
    onready?.(total(run.lengths));
  });
  let at = 0;
  if (from) { await measured; if (current !== run) return; if (run.lengths) ({ i: run.i, at } = clipAt(run.lengths, from)); }
  while (run.i < blobs.length) {
    const blob = await blobs[run.i];
    if (current !== run) return;
    // The phone's own voice only reads what has no recording (words the learner typed). If a recording
    // cannot be loaded or played, the learner is told so instead of hearing a robot.
    if (!blob && !clipOfLine(lines[run.i])) await speakLine(lines[run.i].t, speakers.indexOf(lines[run.i].s || ''), run);
    else if (!blob) { fail(run); return; } else {
      try { await playClip(blob, run, at); } catch { if (current === run) { fail(run); return; } }
    }
    if (current !== run) return;
    if (run.jump) { ({ i: run.i, at } = run.jump); run.jump = null; } else { run.i++; at = 0; }
  }
  current = null;
  onend?.({ finished: true, at: 0 });
}
function fail(run) {
  if (current !== run) return;
  toast(t(navigator.onLine === false ? 'sound_offline' : 'sound_failed'));
  stop();
}
export function stop() {
  const run = current; const at = playhead(); current = null;
  if (hasSpeech) speechSynthesis.cancel();
  player?.pause();
  run?.cancel?.();
  run?.onend?.({ finished: false, at });
}

// ---------- position in a long recording ----------
// A conversation is several recordings, one after another; for the learner it is one with one length.
const BYTES_PER_SECOND = 5000; // the MP3 files have a constant 40 kbit/s (scripts/audio/generate.py)
const seconds = (blob) => blob.seconds ?? blob.size / BYTES_PER_SECOND;
const total = (lengths) => lengths.reduce((a, b) => a + b, 0);
// Which recording is heard at this second, and where in it.
export function clipAt(lengths, sec) {
  let i = 0; let at = Math.max(0, sec);
  while (i < lengths.length - 1 && at >= lengths[i]) { at -= lengths[i]; i++; }
  return { i, at: Math.min(at, Math.max(0, lengths[i] - 0.3)) };
}
// Seconds from the start, 0 while the length is not known yet.
export function playhead() {
  if (!current?.lengths) return 0;
  const { lengths, i, jump, waiting } = current;
  if (jump) return total(lengths.slice(0, jump.i)) + jump.at;
  return total(lengths.slice(0, i)) + Math.min(lengths[i] ?? 0, waiting ?? player.currentTime);
}
export function seek(sec) {
  const run = current;
  if (!run?.lengths) return;
  const to = clipAt(run.lengths, sec);
  if (to.i === run.i && run.waiting === null) { player.currentTime = to.at; return; }
  run.jump = to; run.cancel?.();
}
