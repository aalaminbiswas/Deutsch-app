// Scenes from everyday life (data/scenes/): listening, reading aloud, a phone call or a chat.
// Each kind has its own order of exercises, so that lessons do not all feel the same.
import { t, L, lang } from '../i18n.js';
import { esc, say } from '../ui.js';
import { speak, stop } from '../tts.js';
import { glossed, glossesOn } from './gloss.js';
import { shuffle, intro, meaningOf, recall } from './exercises.js';
import { canRecord, startRecording, stopRecording, discardRecording } from './recorder.js';
import { icon } from '../icons.js';

const tr = ([bn, en]) => (lang() === 'bn' ? bn : en);

// The first option is always the right one in the data; it is shuffled here.
function mixed(options) {
  const order = shuffle(options.map((_, i) => i));
  return { options: order.map((i) => options[i]), answer: order.indexOf(0) };
}
const asks = (scene, type) => scene.ask.map((a) => ({ type, scene, q: a.q, ...mixed(a.options) }));
const catches = (scene) => scene.catch.map((c) => ({ type: 'hearline', line: scene.lines[c.line], ...mixed(c.options) }));
const written = (scene) => scene.written.map((w) => ({ type: 'written', line: scene.lines[w.line], ...mixed(w.options) }));
const reply = (scene) => ({ type: 'hearreply', line: scene.lines[scene.reply.to], ...mixed(scene.reply.options) });

const LESSON = {
  listen: (scene, words, pool) => [
    { type: 'hearscene', scene }, ...asks(scene, 'hearask'), ...catches(scene), { type: 'script', scene },
    ...words.map(intro), ...shuffle(words).map((w) => meaningOf(w, pool)), reply(scene),
    { type: 'shadow', text: scene.say }, { type: 'hearagain', scene },
  ],
  read: (scene, words) => [
    { type: 'scenestart', scene, info: 'read_info' }, ...scene.lines.map((line, i) => ({ type: 'readline', scene, line, i })),
    ...asks(scene, 'readask'), ...written(scene),
    ...words.map(intro), ...shuffle(words).map(recall), reply(scene), { type: 'shadow', text: scene.say },
  ],
  phone: (scene, words, pool) => [
    { type: 'scenestart', scene, info: 'phone_info' }, ...scene.turns.map((x) => ({ type: 'phoneturn', scene, line: x.line, ...mixed(x.options) })),
    ...asks(scene, 'readask'), { type: 'script', scene }, ...words.map(intro), ...shuffle(words).map((w) => meaningOf(w, pool)),
    ...catches(scene), ...shuffle(words).slice(0, 2).map(recall), { type: 'shadow', text: scene.say },
  ],
  chat: (scene, words) => {
    const sent = []; // the learner's own messages, shown in the chat above the next one
    return [
      { type: 'scenestart', scene, info: 'chat_info' }, ...scene.turns.map((turn, i) => ({ type: 'chatturn', scene, turn, i, sent })),
      { type: 'script', scene }, ...words.map(intro), ...written(scene), ...shuffle(words).map(recall),
    ];
  },
};
export const sceneLesson = (scene, words, pool) => LESSON[scene.mode](scene, words, pool);

const playBtn = (label = t('listen_play')) => `<button class="play-scene" data-play>${icon('play')} <span>${label}</span></button>`;
const opts = (list) => `<div class="opts game-opts">${list.map((x, i) => `<button class="opt" data-pick="${i}">${esc(x)}</button>`).join('')}</div>`;
const name = (l) => (l.s === 'du' ? t('you') : esc(l.s));
const lineHTML = (l) => `<div class="script-line"><div class="who">${name(l)}</div><div class="de"><b>${glossed(l.t)}</b>${say(l.t)}</div>${l.std ? `<div class="std">${icon('pen')} <span>${glossed(l.std)}</span></div>` : ''}<div class="tr">${esc(tr([l.bn, l.en]))}</div></div>`;
const plain = (lines, label = 'listen_cannot') => `<div class="hear-text" data-text hidden>${lines.map((l) => `<p><b>${name(l)}:</b> ${esc(l.t)}</p>`).join('')}</div><button class="hint-btn" data-show>${t(label)}</button>`;
const bubble = (l) => `<div class="bubble ${l.s === 'du' ? 'mine' : ''}"><div class="who">${name(l)}</div><div class="de"><span>${l.own ? esc(l.t) : glossed(l.t)}</span></div></div>`;
const where = (scene) => `<div class="where">${icon('pin')} ${esc(L(scene.where))}</div>`;

export const SCENE_SCREENS = {
  scenestart: { title: 'scene_new', html: ({ scene, info }) => `<h2>${esc(L(scene.title))}</h2>${where(scene)}<p>${t(info)}</p>` },
  readline: { title: 'read_loud', html: (e) => `<div class="muted">${e.i + 1} / ${e.scene.lines.length}</div><p class="read-line" lang="de">${glossed(e.line.t)}</p><div data-after hidden><div class="script">${lineHTML(e.line)}</div></div>` },
  readask: { title: 'listen_ask', html: (e) => `<h2 class="q-text">${esc(L(e.q))}</h2>${opts(e.options.map(tr))}${plain(e.scene.lines, 'show_lines')}`, answer: (e) => tr(e.options[e.answer]) },
  written: { title: 'written_how', html: (e) => `<div class="card"><div class="guess-line"><p class="gap-line">${esc(e.line.t)}</p>${say(e.line.t)}</div></div>${opts(e.options)}`, answer: (e) => e.options[e.answer] },
  phoneturn: { title: 'phone_turn', html: (e) => `<div class="chat">${e.scene.lines.slice(0, e.line).map(bubble).join('')}</div>${playBtn()}${plain([e.scene.lines[e.line]])}${opts(e.options.map((o) => o[0]))}`, answer: (e) => `${e.options[e.answer][0]} = ${tr(e.options[e.answer].slice(1))}` },
  chatturn: { title: 'chat_turn', html: (e) => `<div class="chat">${e.scene.lines.slice(0, e.i + 1).map((l, i) => bubble(l) + (e.sent[i] ? bubble({ s: 'du', t: e.sent[i], own: true }) : '')).join('')}</div><p class="muted chat-tr">${esc(tr([e.scene.lines[e.i].bn, e.scene.lines[e.i].en]))}</p><p class="chat-task">${icon('pen')} ${esc(L(e.turn.task))}</p><textarea class="input" rows="2" lang="de" autocapitalize="sentences" spellcheck="false" placeholder="${t('type_ph')}"></textarea><div data-model></div>` },
  hearscene: { title: 'listen_first', html: ({ scene }) => `<h2>${esc(L(scene.title))}</h2>${where(scene)}<p class="muted">${t('listen_info')}</p>${playBtn()}${plain(scene.lines)}` },
  hearask: { title: 'listen_ask', html: (e) => `${playBtn(t('listen_again'))}${plain(e.scene.lines)}<h2 class="q-text">${esc(L(e.q))}</h2>${opts(e.options.map(tr))}`, answer: (e) => tr(e.options[e.answer]) },
  hearline: { title: 'listen_exact', html: (e) => `${playBtn()}${opts(e.options)}`, answer: (e) => (e.line.std ? `${e.options[e.answer]} = ${e.line.std}` : e.options[e.answer]) },
  script: { title: 'listen_script', html: ({ scene }) => `<p class="muted">${t('listen_script_info')}${glossesOn() ? ` ${t('gloss_hint')}` : ''}</p><div class="script">${scene.lines.map(lineHTML).join('')}</div>` },
  hearreply: { title: 'story_reply', html: (e) => `${playBtn()}${plain([e.line])}${opts(e.options.map((o) => o[0]))}`, answer: (e) => e.options[e.answer][0] },
  shadow: { title: 'listen_shadow', html: ({ text }) => `<div class="card"><div class="guess-line"><p class="gap-line">${glossed(text[0])}</p>${say(text[0])}</div><div class="muted">${esc(tr([text[1], text[2]]))}</div></div>${canRecord() ? `<button class="btn ghost block" data-rec>${t('rec_start')}</button><audio controls hidden></audio>` : ''}` },
  hearagain: { title: 'listen_last', html: ({ scene }) => `${where(scene)}${playBtn()}<div class="opts game-opts">${['all', 'most', 'little'].map((k) => `<button class="opt" data-feel="${k}">${t(`feel_${k}`)}</button>`).join('')}</div>` },
};
export const SCENE_PASSIVE = ['scenestart', 'readline', 'chatturn', 'hearscene', 'script', 'shadow', 'hearagain'];

// Connects the play buttons of a screen; onPlay is called once something was heard or shown.
export function bindSound(root, lines, onPlay = () => {}) {
  root.querySelectorAll('[data-play]').forEach((b) => { b.onclick = () => {
    if (b.classList.contains('playing')) { stop(); b.classList.remove('playing'); return; }
    root.querySelectorAll('.playing').forEach((x) => x.classList.remove('playing'));
    b.classList.add('playing');
    speak(lines, { onend: () => b.classList.remove('playing') });
    onPlay();
  }; });
  const show = root.querySelector('[data-show]');
  if (show) show.onclick = () => { root.querySelector('[data-text]').hidden = false; show.remove(); onPlay(); };
}

export function bindSceneScreen(e, { stage, foot, next, answered }) {
  const pick = () => {
    foot('', null, { hide: true });
    stage.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => {
      const ok = +b.dataset.pick === e.answer;
      stage.querySelector(`[data-pick="${e.answer}"]`).classList.add('correct');
      if (!ok) b.classList.add('wrong');
      answered(e, ok);
    }; });
  };
  if (e.type === 'hearscene') { const go = foot(t('go_on'), next, { disabled: true }); bindSound(stage, e.scene.lines, () => { go.disabled = false; }); }
  if (e.type === 'hearask') { bindSound(stage, e.scene.lines); pick(); }
  if (e.type === 'hearline' || e.type === 'hearreply') { bindSound(stage, [e.line]); pick(); }
  if (e.type === 'phoneturn') { bindSound(stage, [e.scene.lines[e.line]]); pick(); }
  if (e.type === 'readask') { bindSound(stage, e.scene.lines); pick(); }
  if (e.type === 'written') pick();
  if (e.type === 'script' || e.type === 'scenestart') foot(t('go_on'), next);
  if (e.type === 'readline') foot(t('read_done'), () => {
    stage.querySelector('.read-line').hidden = true;
    stage.querySelector('[data-after]').hidden = false;
    foot(t('go_on'), next);
  });
  if (e.type === 'chatturn') {
    const input = stage.querySelector('textarea'); const { use, model } = e.turn;
    const send = foot(t('send'), () => {
      const text = input.value.trim();
      if (use && !text.toLowerCase().includes(use.toLowerCase())) {
        stage.querySelector('[data-model]').innerHTML = `<p class="muted">${t('use_word')} <b lang="de">${esc(use)}</b></p>`;
        return;
      }
      e.sent[e.i] = text;
      stage.querySelector('.chat').insertAdjacentHTML('beforeend', bubble({ s: 'du', t: text, own: true }));
      input.remove();
      stage.querySelector('[data-model]').innerHTML = `<div class="card"><div class="muted">${t('chat_model')}</div><div class="guess-line"><p class="gap-line">${glossed(model[0])}</p>${say(model[0])}</div><div class="muted">${esc(tr(model.slice(1)))}</div></div>`;
      foot(t('go_on'), next, { cls: 'ok' });
    }, { disabled: true });
    input.oninput = () => { send.disabled = !input.value.trim(); };
  }
  if (e.type === 'shadow') { bindRecorder(stage); foot(t('said_it'), () => { discardRecording(); next(); }); }
  if (e.type === 'hearagain') {
    foot('', null, { hide: true });
    bindSound(stage, e.scene.lines);
    stage.querySelectorAll('[data-feel]').forEach((b) => { b.onclick = () => {
      stage.querySelectorAll('[data-feel]').forEach((x) => x.classList.toggle('sel', x === b));
      foot(t('go_on'), next, { cls: 'ok', extra: `<div class="verdict-answer">${t(`feel_${b.dataset.feel}_tip`)}</div>` });
    }; });
  }
}

// Record button and player for the learner's own voice.
export const recorderHTML = () => (canRecord() ? `<div class="recorder"><button class="btn ghost block" data-rec>${t('rec_start')}</button><audio controls hidden></audio></div>` : '');
export function bindRecorder(root) {
  const rec = root.querySelector('[data-rec]'); const audio = root.querySelector('audio');
  if (!rec) return;
  let on = false;
  rec.onclick = async () => {
    if (on) { stopRecording(); return; }
    try {
      await startRecording((url) => { on = false; audio.src = url; audio.hidden = false; rec.textContent = t('rec_again'); rec.classList.remove('recording'); audio.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
      on = true; audio.hidden = true; rec.textContent = t('rec_stop'); rec.classList.add('recording');
    } catch { rec.outerHTML = `<p class="muted small">${t('rec_denied')}</p>`; }
  };
}
