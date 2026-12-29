// The speaking step of a unit: say lines of the story after the speaker, take part in a conversation, then talk freely.
// The phone writes down what it understood (js/speech.js) and the words are compared kindly (js/spoken.js).
// Nothing is ever called wrong here: other wording can be just as right, and the service mishears things too.
import { t, L, both } from '../i18n.js';
import { esc, say } from '../ui.js';
import { stop } from '../tts.js';
import { speechOn, speechExists, speechProblem, listen, finishListening, canFinish, stopListening } from '../speech.js';
import { bestOf } from '../spoken.js';
import { shuffle, usesWord } from './exercises.js';
import { glossed } from './gloss.js';
import { bindRecorder, recorderHTML } from './scenes.js';
import { discardRecording } from './recorder.js';
import { icon } from '../icons.js';

const tr = ([, bn, en]) => both(bn, en);
export const CLEAR = 0.75; // share of the words that must have been understood
const MAX_WORDS = 11;

// ---------- lesson ----------
const size = (text) => text.split(/\s+/).length;
const short = ([de]) => size(de) >= 3 && size(de) <= MAX_WORDS;
const pick = (list, n) => shuffle(list).slice(0, n);
const beatsOf = (story, kind) => story.scenes.flatMap((s) => [...s.beats, ...s.practice]).filter((b) => b[kind]);

export function speakingParts(unit) {
  const said = beatsOf(unit.story, 'line').filter((b) => b.who !== 'ich').map((b) => b.line).filter(short);
  const own = beatsOf(unit.story, 'speak').map((b) => b.speak).filter((l) => size(l[0]) <= MAX_WORDS + 5);
  const answers = [...beatsOf(unit.story, 'write').map((b) => b.write), ...beatsOf(unit.story, 'build').map((b) => b.build)].filter(short);
  // Side stories have no conversation: some of the learner's own lines are kept to be said from their meaning.
  const mine = unit.dialog ? [] : pick(answers, 3);
  const lines = [...pick(said, 2), ...shuffle(own), ...shuffle([...said, ...answers])].filter((l) => !mine.some((m) => m[0] === l[0]));
  const repeat = lines.filter((l, i) => lines.findIndex((x) => x[0] === l[0]) === i).slice(0, 4);
  return { repeat, mine, free: beatsOf(unit.story, 'free') };
}
export function speakingLesson(unit) {
  const { repeat, mine, free } = speakingParts(unit);
  // First with the text in front of you, then only by ear.
  const after = repeat.map((line, i) => ({ type: 'sayline', line, hidden: i >= 2 }));
  const role = unit.dialog ? unit.dialog.lines.flatMap((l, i) => (l[0] === 'du' ? [{ type: 'sayrole', dialog: unit.dialog, at: i, line: l.slice(1) }] : []))
    : mine.map((line) => ({ type: 'sayown', line }));
  return [...after, ...role, { type: 'sayfree', beat: free.at(-1) }];
}

// ---------- screens ----------
const mic = () => `<div data-mic-box></div>`;
const meaning = (line) => `<p class="say-meaning">${esc(tr(line))}</p>`;
const chatLine = ([who, ...line]) => `<div class="bubble ${who === 'du' ? 'mine' : ''}"><div class="who">${who === 'du' ? t('you') : esc(who)}</div><div class="de"><span>${glossed(line[0])}</span> ${say(line[0])}</div></div>`;
// The tasks were written for the keyboard.
const aloud = ({ bn, en }) => ({ bn: bn.replace(/লেখো/g, 'বলো'), en: en.replace(/\bWrite\b/g, 'Say').replace(/\bwrite\b/g, 'say') });

export const SPEAK_SCREENS = {
  sayline: { title: 'say_after', html: ({ line, hidden }) => `<div class="card say-card"><div class="guess-line"><p class="gap-line" data-target ${hidden ? 'hidden' : ''}>${glossed(line[0])}</p>${hidden ? `<p class="gap-line muted" data-secret>${t('say_by_ear')}</p>` : ''}${say(line[0])}</div><div class="muted">${esc(tr(line))}</div></div>${hidden ? `<button class="hint-btn" data-hint>${t('say_text')}</button>` : ''}${mic()}` },
  sayrole: { title: 'say_role', html: (e) => `${e.at < 2 ? `<h2>${esc(L(e.dialog.title))}</h2>` : ''}<div class="chat">${e.dialog.lines.slice(Math.max(0, e.at - 2), e.at).map(chatLine).join('')}</div><div class="story-task say-turn"><div class="task-label">${t('say_your_turn')}</div>${meaning(e.line)}<button class="hint-btn" data-hint>${t('say_show')}</button><p class="gap-line" data-target hidden>${esc(e.line[0])}</p></div>${mic()}` },
  sayown: { title: 'say_german', html: (e) => `<div class="story-task say-turn">${meaning(e.line)}<button class="hint-btn" data-hint>${t('say_show')}</button><p class="gap-line" data-target hidden>${esc(e.line[0])}</p></div>${mic()}` },
  sayfree: { title: 'say_free', html: ({ beat }) => `<div class="story-task say-turn"><p class="say-meaning">${esc(L(aloud(beat.free)))}</p>${beat.use ? `<div class="use-word">${t('use_word')} <b lang="de">${esc(beat.use)}</b></div>` : ''}</div>${mic()}<div data-model></div>` },
};
export const SPEAK_PASSIVE = Object.keys(SPEAK_SCREENS);

// ---------- microphone ----------
const PROBLEM = { quiet: 'say_quiet', denied: 'rec_denied', broken: 'say_broken' };
const why = () => (speechProblem() ? t(speechProblem() === 'denied' ? 'rec_denied' : 'say_no_service') : navigator.onLine === false ? t('say_offline') : '');

// A big button that listens. onSaid(texts) gets the guesses. Without recognition: record, listen and compare yourself.
export function bindMic(box, { onSaid, onSelf = () => {}, long = false }) {
  const fallback = () => {
    box.innerHTML = `${why() ? `<p class="muted small">${why()}</p>` : ''}<p class="muted">${t('say_compare')}</p>${recorderHTML()}`;
    bindRecorder(box);
    onSelf();
  };
  const idle = (note = '', again = false) => {
    if (!speechOn()) { fallback(); return; }
    box.innerHTML = `${note ? `<p class="muted small" role="status">${note}</p>` : ''}<button class="mic ${again ? 'again' : ''}" data-mic><i aria-hidden="true">${icon('mic')}</i><span>${t(again ? 'say_again' : 'say_tap')}</span></button>`;
    box.querySelector('[data-mic]').onclick = start;
  };
  const start = () => {
    stop(); discardRecording();
    box.innerHTML = `<button class="mic on" data-mic ${canFinish() ? '' : 'disabled'}><i aria-hidden="true">${icon('mic')}</i><span>${t(canFinish() ? 'say_listening_tap' : 'say_listening')}</span></button><p class="say-live" lang="de" aria-live="polite"></p>`;
    box.querySelector('[data-mic]').onclick = finishListening;
    const live = box.querySelector('.say-live');
    listen({
      long,
      onText: ([best]) => { live.textContent = best; },
      onEnd: (texts, problem) => {
        if (!box.isConnected) return;
        if (!texts.length) { idle(t(PROBLEM[problem])); return; }
        idle('', true);
        onSaid(texts);
      },
    });
  };
  idle();
}
const marked = (words) => words.map((w) => `<span class="${w.ok ? 'hit' : 'miss'}">${esc(w.text)}</span>`).join(' ');

// onScore(true | false): once, when the learner goes on. Not called when nothing could be judged.
// e.models: several ways to say the same; the one closest to what was heard is compared (js/game/live.js).
export function bindSpeakScreen(e, { stage, foot, next, onScore, onSkip = () => {} }) {
  const $ = (sel) => stage.querySelector(sel);
  const target = $('[data-target]'); const hint = $('[data-hint]');
  const reveal = () => { target.hidden = false; const also = $('[data-also]'); if (also) also.hidden = false; $('[data-secret]')?.remove(); hint?.remove(); };
  if (hint) hint.onclick = () => { target.innerHTML = `${esc(e.line[0])} ${say(e.line[0])}`; if (e.type === 'sayline') target.innerHTML = glossed(e.line[0]); reveal(); };
  const leave = () => { stopListening(); discardRecording(); next(); };
  const skip = () => {
    foot(t('go_on'), leave, { disabled: true, extra: `<button class="hint-btn say-skip" data-skip>${t('say_skip')}</button>` });
    stage.parentElement.querySelector('[data-skip]').onclick = () => { onSkip(); leave(); };
  };
  const self = () => foot(t('said_it'), e.type === 'sayfree' ? model : () => { if (target.hidden) { target.innerHTML = `${esc(e.line[0])} ${say(e.line[0])}`; reveal(); foot(t('go_on'), leave); } else leave(); });

  // Free talk: the text of the learner next to a model answer.
  const model = () => {
    const m = e.beat.model;
    $('[data-model]').innerHTML = `<div class="story-model"><div class="task-label">${t('say_model')}</div><div class="guess-line"><b>${glossed(m[0])}</b>${say(m[0])}</div><div class="muted">${esc(tr(m))}</div></div>`;
    foot(t('go_on'), leave, { cls: 'ok' });
  };
  let bestScore = 0;
  const heard = (texts) => {
    if (e.type === 'sayfree') {
      const own = texts[0]; const used = !e.beat.use || texts.some((x) => usesWord(x, e.beat.use));
      $('[data-model]').innerHTML = '';
      model();
      $('[data-model]').insertAdjacentHTML('afterbegin', `<div class="say-result"><div class="task-label">${t('say_heard')}</div><p class="say-heard" lang="de">${esc(own)}</p>${used ? '' : `<p class="muted small">${t('say_use')} <b lang="de">${esc(e.beat.use)}</b></p>`}</div>`);
      $('[data-model]').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      return;
    }
    const { line, ...r } = (e.models || [e.line]).map((x) => ({ line: x, ...bestOf(x[0], texts) })).reduce((a, b) => (b.score > a.score ? b : a));
    const clear = r.score >= CLEAR;
    bestScore = Math.max(bestScore, r.score);
    target.innerHTML = `${marked(r.words)}${e.type === 'sayline' ? '' : ` ${say(line[0])}`}`;
    reveal();
    const free = e.type !== 'sayline'; // other wording may be right too
    const missed = r.words.filter((w) => !w.ok).length;
    foot(t('go_on'), () => { if (bestScore >= CLEAR) onScore(true); else if (!free) onScore(false); leave(); }, {
      cls: clear ? 'ok' : 'calm',
      extra: `<div class="verdict"><b>${t(clear ? (missed ? 'say_good' : 'say_perfect') : free ? 'say_other' : 'say_almost')}</b></div>${missed || !clear ? `<div class="verdict-answer"><span class="muted">${t('say_heard')}</span> ${esc(r.heard)}</div>` : ''}`,
    });
  };
  skip();
  bindMic($('[data-mic-box]'), { onSaid: heard, onSelf: self });
}

// ---------- speaking tasks of the exams: talk, and read what you said ----------
export const talkHTML = () => `<div class="talk">${recorderHTML()}${speechExists() ? `<details class="card talk-text"><summary><b>${t('talk_title')}</b></summary><p class="muted small">${t('talk_info')}</p><div data-mic-box></div><p class="say-heard" lang="de" data-talk hidden></p><p class="muted small" data-talk-count></p></details>` : ''}</div>`;
export function bindTalk(root) {
  root.querySelectorAll('.talk').forEach((el) => {
    bindRecorder(el);
    const box = el.querySelector('[data-mic-box]'); if (!box) return;
    const out = el.querySelector('[data-talk]'); const all = [];
    bindMic(box, { long: true, onSaid: ([text]) => {
      all.push(text);
      out.hidden = false; out.textContent = all.join('\n');
      el.querySelector('[data-talk-count]').textContent = `${all.join(' ').split(/\s+/).length} ${t('words')}`;
    }, onSelf: () => { box.innerHTML = `<p class="muted small">${why() || t('say_off')}</p>`; } });
  });
}
export const speechNote = () => (speechExists() ? t('speech_note') : t('speech_none'));
