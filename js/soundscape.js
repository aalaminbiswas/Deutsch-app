// Puts a conversation into a real place: voices in a café, a station hall, a phone line, a street.
// Everything is mixed on the phone from the recordings that are there already, into one sound that the player can play.
const RATE = 24000;
const PAUSE = 0.35; // seconds between two lines
// How far the noise stays below the voices, in decibels.
const BELOW = { a2: 15, b1: 11, b2: 8 };
const Offline = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
export const canMix = () => !!Offline;

const decoder = () => new Offline(1, 1, RATE);
export const decode = (blob) => blob.arrayBuffer().then((data) => decoder().decodeAudioData(data));

const rms = (x) => { let sum = 0; for (let i = 0; i < x.length; i++) sum += x[i] * x[i]; return Math.sqrt(sum / x.length) || 1e-6; };

// ---------- sources ----------
function hiss(ctx, seconds, brown) {
  const buf = ctx.createBuffer(1, Math.ceil(seconds * RATE), RATE); const out = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < out.length; i++) { const white = Math.random() * 2 - 1; last = (last + 0.03 * white) / 1.03; out[i] = brown ? last * 4 : white * 0.25; }
  return buf;
}
function play(ctx, buffer, { at = 0, gain = 1, filters = [], loop = false, rate = 1, to = ctx.destination }) {
  const src = ctx.createBufferSource(); src.buffer = buffer; src.loop = loop; src.playbackRate.value = rate;
  let node = src;
  filters.forEach(([type, frequency, q = 0.7]) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = frequency; f.Q.value = q; node.connect(f); node = f; });
  const g = ctx.createGain(); g.gain.value = gain; node.connect(g); g.connect(to);
  src.start(at);
  return g.gain;
}
function tone(ctx, at, frequency, length, gain, to = ctx.destination) {
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.frequency.value = frequency; o.connect(g); g.connect(to);
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(gain, at + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, at + length);
  o.start(at); o.stop(at + length);
}
const some = (seconds, every, act) => { for (let at = Math.random() * every; at < seconds; at += every * (0.4 + Math.random() * 1.2)) act(at); };
// Several people talking at once somewhere behind you: each voice starts at another moment and nobody can be understood.
function crowd(ctx, seconds, voices, { cut = 1300, gain = 0.5, count = 6 } = {}) {
  if (!voices.length) return;
  for (let i = 0; i < count; i++) {
    for (let at = -Math.random() * 2; at < seconds;) {
      const v = voices[Math.floor(Math.random() * voices.length)];
      play(ctx, v, { at: Math.max(0, at), gain: gain * (0.6 + Math.random() * 0.6), filters: [['lowpass', cut], ['highpass', 180]], rate: 0.94 + Math.random() * 0.12 });
      at += v.duration + Math.random() * 0.8;
    }
  }
}

// ---------- places ----------
const PLACES = {
  cafe(ctx, s, voices) {
    crowd(ctx, s, voices);
    some(s, 1.6, (at) => tone(ctx, at, 2300 + Math.random() * 1900, 0.18, 0.05)); // cups and spoons
  },
  party(ctx, s, voices) {
    crowd(ctx, s, voices, { cut: 1700, count: 8 });
    for (let at = 0; at < s; at += 0.5) tone(ctx, at, 58, 0.22, 0.3); // music through the wall
  },
  office(ctx, s, voices) {
    crowd(ctx, s, voices, { cut: 700, gain: 0.3, count: 2 });
    play(ctx, hiss(ctx, s), { gain: 0.1, filters: [['lowpass', 500]] });
    const click = hiss(ctx, 0.012);
    some(s, 0.22, (at) => play(ctx, click, { at, gain: 0.35, filters: [['bandpass', 2600, 1.2]] })); // keyboards
  },
  station(ctx, s, voices) {
    play(ctx, hiss(ctx, s, true), { gain: 0.9, filters: [['lowpass', 260]] });
    crowd(ctx, s, voices, { cut: 900, gain: 0.35, count: 5 });
    some(s, 9, (at) => [659, 523, 392].forEach((f, i) => tone(ctx, at + i * 0.45, f, 1.3, 0.09))); // the gong before an announcement
  },
  street(ctx, s) {
    const road = hiss(ctx, s, true);
    play(ctx, road, { gain: 0.5, filters: [['lowpass', 500]] });
    some(s, 4, (at) => { // a car drives past
      const level = play(ctx, road, { gain: 0, filters: [['lowpass', 1500], ['highpass', 90]] });
      level.setValueAtTime(0, at); level.linearRampToValueAtTime(1.3, at + 1.3); level.linearRampToValueAtTime(0, at + 3);
    });
  },
  outside(ctx, s) {
    const wind = play(ctx, hiss(ctx, s, true), { gain: 0.6, filters: [['lowpass', 420]] });
    for (let at = 0; at < s; at += 1.7) wind.linearRampToValueAtTime(0.3 + Math.random() * 0.8, at + 1.7);
    some(s, 2.2, (at) => [0, 0.11, 0.2].forEach((d) => tone(ctx, at + d, 3100 + Math.random() * 700, 0.08, 0.04))); // birds
  },
  home(ctx, s, voices) {
    crowd(ctx, s, voices, { cut: 600, gain: 0.6, count: 1 }); // the television next door
    play(ctx, hiss(ctx, s), { gain: 0.05, filters: [['lowpass', 900]] });
    some(s, 3.5, (at) => tone(ctx, at, 1700 + Math.random() * 1500, 0.14, 0.05)); // dishes
  },
  phone(ctx, s) {
    play(ctx, hiss(ctx, s), { gain: 0.3, filters: [['bandpass', 1400, 0.5]] });
    const crackle = hiss(ctx, 0.02);
    some(s, 1.1, (at) => play(ctx, crackle, { at, gain: 0.5, filters: [['bandpass', 1900]] }));
  },
};
export const PLACE_NAMES = Object.keys(PLACES);
// A phone line cuts away high and low tones; a hall has an echo.
const VOICE_FILTERS = { phone: [['highpass', 420], ['lowpass', 2900], ['peaking', 1500]] };
const ECHO = { station: 0.22 };

function toWav(samples) {
  const data = new DataView(new ArrayBuffer(44 + samples.length * 2));
  const text = (at, s) => [...s].forEach((c, i) => data.setUint8(at + i, c.charCodeAt(0)));
  text(0, 'RIFF'); data.setUint32(4, 36 + samples.length * 2, true); text(8, 'WAVEfmt '); data.setUint32(16, 16, true);
  data.setUint16(20, 1, true); data.setUint16(22, 1, true); data.setUint32(24, RATE, true); data.setUint32(28, RATE * 2, true);
  data.setUint16(32, 2, true); data.setUint16(34, 16, true); text(36, 'data'); data.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) data.setInt16(44 + i * 2, Math.max(-1, Math.min(1, samples[i])) * 32767, true);
  return Object.assign(new Blob([data], { type: 'audio/wav' }), { seconds: samples.length / RATE });
}

// blobs: the lines in order; early: seconds a line starts before the one ahead of it has ended (0 = after a pause);
// others: recordings for the people in the background. → one WAV as a Blob
export async function mix(blobs, { place, level = 'b1', others = [], early = [] }) {
  const lines = await Promise.all(blobs.map(decode));
  const crowdVoices = await Promise.all(others.map(decode));
  const start = 0.8; // the place is heard before the first word
  const starts = []; let end = start;
  lines.forEach((b, i) => {
    const at = !i ? start : early[i] ? Math.max(starts[i - 1] + 0.3, end - early[i]) : end + PAUSE;
    starts.push(at); end = Math.max(end, at + b.duration);
  });
  const length = end + PAUSE + 0.5;
  const speech = new Offline(1, Math.ceil(length * RATE), RATE);
  lines.forEach((b, k) => {
    const at = starts[k];
    play(speech, b, { at, filters: VOICE_FILTERS[place] || [] });
    if (ECHO[place]) [0.09, 0.17, 0.29].forEach((d, i) => play(speech, b, { at: at + d, gain: ECHO[place] / (i + 1), filters: [['lowpass', 2200]] }));
  });
  const back = new Offline(1, Math.ceil(length * RATE), RATE);
  PLACES[place](back, length, crowdVoices);
  const [voice, noise] = (await Promise.all([speech.startRendering(), back.startRendering()])).map((b) => b.getChannelData(0));
  const share = (rms(voice) / rms(noise)) * 10 ** (-BELOW[level] / 20);
  const fade = RATE * 0.4; let peak = 0;
  for (let i = 0; i < voice.length; i++) {
    voice[i] += noise[i] * share * Math.min(1, i / fade, (voice.length - i) / fade);
    peak = Math.max(peak, Math.abs(voice[i]));
  }
  if (peak > 0.95) for (let i = 0; i < voice.length; i++) voice[i] *= 0.95 / peak;
  return toWav(voice);
}
