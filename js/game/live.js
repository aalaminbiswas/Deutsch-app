// A live talk (data/talks/): other people speak in a noisy place, without text, and the learner answers at once.
// "Wie bitte?" always helps: the same is said again in simpler words, as a friendly person would do it.
import { t, L, lang } from '../i18n.js';
import { esc, md, say } from '../ui.js';
import { speak, stop } from '../tts.js';
import { shuffle } from './exercises.js';
import { glossed } from './gloss.js';
import { CROWD, PLACE_ICON } from './listening.js';
import { bindSpeakScreen } from './speaking.js';
import { icon } from '../icons.js';

const tr = ([, bn, en]) => (lang() === 'bn' ? bn : en);
const inline = (x) => md(L(x)).replace(/^<p>|<\/p>$/g, '');
const ANSWER_IN = 8; // seconds in which people expect an answer; nothing happens when they are over

// ---------- lesson ----------
const mixed = (options) => { const order = shuffle(options.map((_, i) => i)); return { options: order.map((i) => options[i]), answer: order.indexOf(0) }; };
export const ownLine = (turn) => (turn.say ? turn.say.models[0] : turn.pick.options[0]);

export function liveLesson(talk) {
  const turns = talk.turns.flatMap((turn, i) => {
    const e = { talk, turn, i };
    return [
      ...(turn.note ? [{ ...e, type: 'livenote', q: turn.note.q, ...mixed(turn.note.options) }] : []),
      turn.say ? { ...e, type: 'livesay', second: !!turn.note, models: turn.say.models, line: turn.say.models[0] }
        : { ...e, type: 'livepick', second: !!turn.note, tip: turn.pick.why, spoken: turn.pick.options[0][0], ...mixed(turn.pick.options) },
    ];
  });
  return [{ type: 'livestart', talk }, ...turns, { type: 'livescript', talk }];
}

// ---------- screens ----------
const COLORS = ['var(--c-reading)', 'var(--c-grammar)', 'var(--c-vocab)'];
const people = (talk, now = []) => `<div class="live-people">${Object.keys(talk.cast).map((who, i) => `<span class="${!now.length || now.includes(who) ? '' : 'quiet'}"><i style="--pc:${COLORS[i % COLORS.length]}" aria-hidden="true">${esc(who.replace(/^(Herr|Frau) /, '')[0])}</i>${esc(who)}</span>`).join('')}</div>`;
const place = (talk) => `<div class="where">${PLACE_ICON[talk.place]} ${esc(L(talk.title))}</div>`;
const line = (l) => `<div class="script-line ${l[0] === 'du' ? 'mine' : ''}"><div class="who">${l[0] === 'du' ? t('you') : esc(l[0])}</div><div class="de"><b>${glossed(l[1])}</b>${say(l[1])}</div><div class="tr">${esc(tr(l.slice(1)))}</div></div>`;

// What the learner said last, so that the conversation keeps its thread.
const before = ({ talk, i, second }) => (i && !second ? `<div class="live-before"><span>${t('you')}:</span> ${esc(ownLine(talk.turns[i - 1])[0])}</div>` : '');
const hearing = (e) => `${place(e.talk)}${people(e.talk, e.turn.hear.map((l) => l[0]))}${before(e)}
  <button class="play-scene ${e.second ? 'small' : ''}" data-play>${icon('play')} <span>${t(e.second ? 'listen_again' : 'live_hear')}</span></button>
  <div class="live-tools">${e.turn.again ? `<button class="hint-btn" data-again><b lang="de">„Wie bitte?“</b> ${t('live_again')}</button>` : ''}<button class="hint-btn" data-show>${t('live_text')}</button></div>
  <div class="script" data-text hidden>${e.turn.hear.map(line).join('')}</div>`;
const clock = `<div class="live-clock" data-clock hidden><i></i><span>${t('live_now')}</span></div>`;
const options = (e, label) => `<p class="muted" data-first>${t('live_first')}</p><div class="opts game-opts" data-task hidden>${e.options.map((o, i) => `<button class="opt" data-pick="${i}">${label(o)}</button>`).join('')}</div>`;

export const LIVE_SCREENS = {
  livestart: { title: 'live_title', html: ({ talk }) => `<h2>${esc(L(talk.title))}</h2><p>${esc(L(talk.about))} ${t('live_you')}</p>${people(talk)}
    <div class="card live-goal"><div class="task-label">${icon('target')} ${t('live_goal')}</div><b>${esc(L(talk.goal))}</b></div>
    <h3>${t('live_help')}</h3><div class="card">${talk.help.map((h) => `<div class="ex-line">${say(h[0])}<div><div class="de">${glossed(h[0])}</div><div class="tr">${esc(tr(h))}</div></div></div>`).join('')}</div>` },
  livenote: { title: 'live_note', html: (e) => `${hearing(e)}<h2 class="q-text">${inline(e.q)}</h2>${options(e, (o) => esc(L({ bn: o[0], en: o[1] })))}`, answer: (e) => L({ bn: e.options[e.answer][0], en: e.options[e.answer][1] }) },
  livepick: { title: 'live_react', html: (e) => `${hearing(e)}${clock}${options(e, (o) => `<span lang="de">${esc(o[0])}</span>`)}`, answer: (e) => `${e.options[e.answer][0]} = ${tr(e.options[e.answer])}` },
  livesay: { title: 'live_react', html: (e) => `${hearing(e)}${clock}<div class="story-task say-turn"><div class="task-label">${t('say_your_turn')}</div><p class="say-meaning">${esc(L(e.turn.say.task))}</p><button class="hint-btn" data-hint>${t('say_show')}</button><p class="gap-line" data-target hidden></p>
    <div class="muted small" data-also hidden>${e.models.slice(1).map((m) => `${t('live_also')}: <span lang="de">${esc(m[0])}</span> ${say(m[0])}`).join('<br>')}</div></div><div data-mic-box></div>` },
  livescript: { title: 'live_script', html: ({ talk }) => `<p class="muted">${t('hear_script_info')}</p><button class="play-scene small" data-all>${icon('play')} <span>${t('hear_clear')}</span></button><div class="script">${linesOf(talk).map(line).join('')}</div>` },
};
export const LIVE_PASSIVE = ['livestart', 'livesay', 'livescript'];

// The conversation as it should have gone: [speaker, de, bn, en], 'du' is the learner.
export const linesOf = (talk) => talk.turns.flatMap((turn) => [...turn.hear.map((l) => l.slice(0, 4)), ['du', ...ownLine(turn)]]);

function bindPlayer(button, lines, noise, { onPlay = () => {}, onEnd = () => {} } = {}) {
  button.onclick = () => {
    if (button.classList.contains('playing')) { stop(); return; }
    button.classList.add('playing');
    onPlay();
    speak(lines, { place: noise, onend: () => { button.classList.remove('playing'); if (button.isConnected) onEnd(); } });
  };
}

export function bindLiveScreen(e, ctx) {
  const { stage, foot, next, answered } = ctx;
  const $ = (sel) => stage.querySelector(sel);
  if (e.type === 'livestart') { foot(t('start'), next); return; }
  if (e.type === 'livescript') { bindPlayer($('[data-all]'), linesOf(e.talk).map(([s, text]) => ({ s, t: text }))); foot(t('go_on'), next); return; }

  const noise = { name: e.talk.place, level: 'b1', crowd: CROWD };
  const showTask = () => { const task = $('[data-task]'); if (task) { task.hidden = false; $('[data-first]')?.remove(); } };
  const bar = $('[data-clock]'); let started = false;
  const startClock = () => {
    if (!bar || started) return;
    started = true; bar.hidden = false; bar.style.setProperty('--in', `${ANSWER_IN}s`);
    bar.querySelector('i').onanimationend = () => { bar.classList.add('over'); bar.querySelector('span').textContent = t('live_calm'); };
  };
  bindPlayer($('[data-play]'), e.turn.hear.map(([s, text, , , early]) => ({ s, t: text, early })), noise, { onPlay: showTask, onEnd: startClock });
  const again = $('[data-again]');
  if (again) bindPlayer(again, [{ s: e.turn.again[0], t: e.turn.again[1] }], noise, { onPlay: showTask });
  $('[data-show]').onclick = (ev) => { $('[data-text]').hidden = false; ev.currentTarget.remove(); showTask(); };
  if (e.second) showTask();

  if (e.type === 'livesay') { bindSpeakScreen(e, ctx); return; }
  foot('', null, { hide: true });
  stage.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => {
    const ok = +b.dataset.pick === e.answer;
    if (bar) bar.hidden = true;
    $(`[data-pick="${e.answer}"]`).classList.add('correct');
    if (!ok) b.classList.add('wrong');
    answered(e, ok, { note: ok && e.type === 'livepick' ? ' ' : '' });
  }; });
}
