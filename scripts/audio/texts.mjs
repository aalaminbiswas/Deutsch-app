// Every German text the app can speak, and who speaks it. Keep in step with the say() calls in js/.
import { LEVELS } from '../../data/levels.js';
import { WORDS } from '../../data/words/index.js';
import DIALOGS from '../../data/dialogs/index.js';
import STORIES from '../../data/stories/index.js';
import TALKS from '../../data/talks/index.js';
import DRILLS from '../../data/drills.js';
import SOUNDS, { VOICES } from '../../data/sounds.js';
import fs from 'node:fs';
import { pageTexts, pageSentences, longTexts } from '../page-texts.mjs';
import { keptWords, longSentences } from '../kept-words.mjs';
import { filledText } from '../../js/exam-score.js';
import { audioKey, spokenText } from '../../js/audio-key.js';

// Everyday scenes; every line names its voice.
const scenes = new URL('../../data/scenes/index.js', import.meta.url);
const SCENES = fs.existsSync(scenes) ? (await import(scenes)).default : {};

// lena tells the stories and reads words and examples; jonas is the learner ("du", Rafi);
// tom and mia are the other people. Everyone not named in MEN is a woman.
const MEN = new Set(['Herr Dornbusch', 'Stimme im Video', 'Kapitän', 'Herr Thiele', 'Jonte', 'Till', 'Herr Wendt', 'Herr Lüders', 'Ole', 'Fabian', 'Bademeister', 'Nils', 'Sven', 'Herr Özkan', 'Makler', 'Herr Falk', 'Peter', 'Max', 'Kai', 'Herr Kunz', 'Leo', 'Robert', 'Luca', 'Herr Schramm', 'Dr. Haas', 'Polizist', 'Horst', 'Kellner', 'Herr Klein', 'Mitarbeiter', 'Paul', 'Tom', 'Reisender', 'Verkäufer', 'Ben', 'Nachbar', 'Beamter',
  'Felix', 'Jan', 'Omar', 'Arzt', 'Tim', 'Jonas', 'Leon', 'Partner', 'Chef', 'Moderator', 'Personaler', 'Berater', 'Kollege', 'Tobias',
  'Kunde', 'Mann', 'Herr Demir', 'Herr Schulz', 'Dr. Berg', 'Herr Yilmaz', 'Herr Lang', 'Referent', 'Herr Becker', 'Dr. Yilmaz',
  'Malik', 'Apotheker', 'Bankberater', 'Koch', 'Herr Krause', 'Herr Vogel', 'Sprecher', 'Reporter', 'Herr Nowak', 'B', 'Kundendienst', 'IT-Hotline', 'Schalter',
  'Emil', 'Handwerker', 'Hausmeister', 'Herr Albers', 'Herr Aydin', 'Herr Brandt', 'Herr Lohmann', 'Herr Stein', 'Jannis', 'Kassierer', 'Händler',
  'Fahrgast', 'Rezeptionist', 'Zollbeamter', 'Samir', 'Dieter', 'Lukas', 'Mehmet', 'Uwe', 'Theo', 'Musiker', 'Professor Lindner', 'Betreuer', 'Sozialarbeiter', 'Fahrer', 'Architekt', 'Herr Baum', 'Herr Lorenz', 'König', 'Taxifahrer', 'Professor Kern']);
const LEARNER = new Set(['du', 'ich']);

// One voice per person; two men or two women in one conversation get different voices.
export function cast(speakers) {
  const free = { m: ['tom', 'jonas'], w: ['mia', 'lena'] };
  if (speakers.some((s) => LEARNER.has(s))) free.m = ['tom'];
  return Object.fromEntries(speakers.map((s) => {
    if (LEARNER.has(s)) return [s, 'jonas'];
    const list = free[MEN.has(s) ? 'm' : 'w'];
    return [s, list.length > 1 ? list.shift() : list[0]];
  }));
}

export function collectTexts() {
  const out = new Map();
  const add = (text, voice = 'lena', say = undefined, more = {}) => {
    const t = spokenText(text || ''); if (!t) return;
    const key = audioKey(t);
    if (!out.has(key)) out.set(key, { key, text: t, voice, say, ...more });
    else if (out.get(key).text !== t) throw new Error(`same key for "${t}" and "${out.get(key).text}"`);
  };
  const conversation = (lines) => { const who = cast([...new Set(lines.map((l) => l.s))]); lines.forEach((l) => add(l.t, who[l.s])); };

  // Conversations first: a line that also appears elsewhere keeps its speaker's voice.
  for (const scene of Object.values(SCENES)) {
    scene.lines.forEach((l) => add(l.t, l.v, l.say));
    for (const own of [scene.say, ...(scene.reply?.options || []), ...(scene.turns || []).flatMap((x) => [x.model, ...(x.options || [])])]) if (own) add(own[0], 'jonas');
  }
  for (const chapter of Object.values(STORIES)) for (const scene of chapter.scenes) for (const b of [{ tell: scene.recap }, ...scene.beats, ...(scene.practice || [])]) {
    if (b.line) add(b.line[0], cast([b.who, 'ich'])[b.who]);
    for (const own of ['speak', 'model']) if (b[own]) add(b[own][0], 'jonas');
    for (const told of ['tell', 'truth', 'real']) if (b[told]) add(b[told][0]);
    if (b.reply) add(b.options[b.answer][0], 'jonas');
    if (b.build) add(b.build[0], 'jonas');
    if (b.write) [b.write[0], ...(b.also || [])].forEach((s) => add(s, 'jonas'));
  }
  for (const d of Object.values(DIALOGS)) conversation(d.lines.map(([s, t]) => ({ s, t })));
  for (const talk of Object.values(TALKS)) {
    for (const turn of talk.turns) for (const [who, text] of [...turn.hear, ...(turn.again ? [turn.again] : [])]) add(text, talk.cast[who]);
    for (const [text] of [...talk.help, ...talk.turns.flatMap((x) => (x.say ? x.say.models : [x.pick.options[0]]))]) add(text, 'jonas');
  }
  for (const { data } of LEVELS) {
    data.listening.forEach((l) => conversation(l.lines));
    for (const exam of data.exams) for (const section of exam.sections) for (const part of section.parts) {
      if (part.audio) conversation(part.audio);
      for (const q of part.questions || []) if (q.audio) conversation(q.audio);
    }
  }
  // Everything else is read by Lena.
  for (const w of WORDS) {
    add(w.inf || w.de);
    for (const ex of Object.values(w.ex || {})) add(ex[0]);
  }
  for (const { data } of LEVELS) {
    for (const theme of data.vocab) for (const [de, , , ex] of theme.words) { add(de.split(',')[0]); add(ex); }
    for (const g of data.grammar) for (const ex of g.examples || []) add(ex.de);
    data.reading.forEach((r) => add(r.text));
    data.writing.forEach((w) => add(w.model));
    for (const r of data.redemittel) for (const p of r.phrases) add(p[0].replace(/…/g, ''));
  }
  for (const d of Object.values(DRILLS).flat()) add(d.model ? d.model.de : d.de);
  pageSentences([...pageTexts().questions, ...longTexts().questions]).forEach((s) => add(s));
  for (const { data } of LEVELS) for (const part of data.exams.flatMap((e) => e.sections).flatMap((s) => s.parts)) { if (part.text) add(filledText(part)); if (part.model) add(part.model); }
  // The pronunciation game: every word in every voice, and it has to be understood exactly.
  for (const word of new Set(SOUNDS.flatMap((g) => g.pairs.flatMap((p) => p.map(([de]) => de))))) for (const voice of VOICES) add(`${word}@${voice}`, voice, word, { exact: true });
  // The review of words that were kept with "+".
  [...keptWords(), ...longSentences()].forEach((s) => add(s, 'lena', undefined, { kept: true }));
  add('Guten Tag! Ich lerne Deutsch.');
  return [...out.values()];
}
