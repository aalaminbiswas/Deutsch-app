// The listening step of a unit: a conversation in a noisy place, spoken short forms, and sentences to write down.
// It comes before the speaking step, where the learner takes part in the same conversation.
import { t, L, lang } from '../i18n.js';
import { esc, say } from '../ui.js';
import { speak, stop } from '../tts.js';
import PLACES from '../../data/listening-places.js';
import DIALOGS from '../../data/dialogs/index.js';
import { shuffle, tokens } from './exercises.js';
import { compareWritten } from '../spoken.js';
import { checkOrder } from './why-data.js';
import { glossed } from './gloss.js';
import { icon } from '../icons.js';

const tr = ([, bn, en]) => (lang() === 'bn' ? bn : en);
export const PLACE_ICON = { cafe: icon('cup'), party: icon('group'), office: icon('building'), station: icon('train'), street: icon('car'), outside: icon('tree'), home: icon('home'), phone: icon('phone') };
// The people in the background: always the same few recordings, so that they are on the phone after the first time.
export const CROWD = ['b1-v-meinung', 'b1-v-umwelt', 'b1-v-gesellschaft'].flatMap((id) => DIALOGS[id].lines.slice(1, 4).map((l) => l[1]));
const MAX_WORDS = { a2: 8, b1: 10, b2: 12 };

const textOf = (b) => b.line || b.tell || b.build || b.write;
const mixed = (options, right) => { const order = shuffle(options.map((_, i) => i)); return { options: order.map((i) => options[i]), answer: order.indexOf(right) }; };

export function listeningParts(unit) {
  const spot = PLACES[unit.id];
  const beats = unit.story.scenes.flatMap((s) => [...s.beats, ...s.practice]);
  const scene = unit.dialog ? null : unit.story.scenes[spot[0]];
  const place = scene ? spot[1] : spot;
  const lines = scene ? scene.beats.filter(textOf).map((b) => [b.who === 'ich' || b.build || b.write ? 'du' : b.who || '', ...textOf(b)]) : unit.dialog.lines;
  const questions = scene ? scene.practice.filter((b) => b.ask).map((b) => ({ q: b.ask, options: b.options, answer: b.answer })) : unit.dialog.q;
  const facts = scene ? scene.practice.filter((b) => b.truth) : [];
  const size = (text) => text.split(/\s+/).length;
  const said = beats.filter((b) => b.line || b.speak || b.build || b.write).map((b) => textOf(b) || b.speak).filter(([de]) => size(de) >= 4 && size(de) <= MAX_WORDS[unit.lvl] && !lines.some((l) => l[1] === de));
  const sentences = said.filter((l, i) => said.findIndex((x) => x[0] === l[0]) === i);
  const real = beats.filter((b) => b.real && tokens(b.real[1]).length >= 3 && tokens(b.real[1]).length <= 10).map((b) => b.real);
  return { place, lines, title: scene ? null : unit.dialog.title, where: scene?.place, questions, facts, sentences, real };
}
export function listeningLesson(unit) {
  const p = listeningParts(unit);
  const spot = { place: p.place, level: unit.lvl };
  const scene = { ...spot, lines: p.lines, title: p.title, where: p.where };
  const asks = [
    ...p.questions.slice(0, 2).map((q) => ({ type: 'hearq', scene, q: q.q, ...mixed(q.options, q.answer) })),
    ...p.facts.slice(0, 1).map((b) => ({ type: 'hearfact', scene, line: b.truth, right: !!b.answer, why: b.why })),
  ];
  const write = shuffle(p.sentences).slice(0, 3).map((line, i) => ({ type: 'dictate', line, ...(i === 2 ? spot : {}) })); // the last one in the same noise
  const forms = shuffle(p.real).slice(0, 2).map((real) => ({ type: 'hearreal', real, tiles: shuffle(tokens(real[1])) }));
  const rest = [write[0], forms[0], write[1], forms[1], write[2]].filter(Boolean);
  return [{ type: 'hearplace', scene }, ...asks, { type: 'hearscript', scene }, ...rest];
}

// ---------- screens ----------
const playBtn = (label = t('listen_play')) => `<button class="play-scene" data-play>${icon('play')} <span>${label}</span></button>`;
const spot = (scene) => `<div class="where">${PLACE_ICON[scene.place]} ${t(`place_${scene.place}`)}${scene.where ? ` · ${esc(scene.where)}` : ''}</div>`;
const name = (who) => (who === 'du' ? t('you') : esc(who));
const helpText = (lines) => `<div class="hear-text" data-text hidden>${lines.map((l) => `<p>${l[0] ? `<b>${name(l[0])}:</b> ` : ''}${esc(l[1])}</p>`).join('')}</div><button class="hint-btn" data-show>${t('listen_cannot')}</button>`;

export const LISTEN_SCREENS = {
  hearplace: { title: 'hear_place', html: ({ scene }) => `${scene.title ? `<h2>${esc(L(scene.title))}</h2>` : ''}${spot(scene)}<p class="muted">${t('hear_place_info')}</p>${playBtn()}` },
  hearq: { title: 'listen_ask', html: (e) => `${spot(e.scene)}${playBtn(t('listen_again'))}<h2 class="q-text" lang="de">${esc(e.q)}</h2><div class="opts game-opts">${e.options.map((o, i) => `<button class="opt" data-pick="${i}">${esc(o)}</button>`).join('')}</div>${helpText(e.scene.lines)}`, answer: (e) => e.options[e.answer] },
  hearfact: { title: 'story_truth', html: (e) => `${spot(e.scene)}${playBtn(t('listen_again'))}<p class="claim" lang="de">${esc(e.line[0])}</p><div class="truth"><button class="opt" data-pick="1">${t('truth_yes')}</button><button class="opt" data-pick="0">${t('truth_no')}</button></div>${helpText(e.scene.lines)}` },
  hearscript: { title: 'hear_script', html: ({ scene }) => `<p class="muted">${t('hear_script_info')}</p>${playBtn(t('hear_clear'))}<div class="script">${scene.lines.map((l) => `<div class="script-line">${l[0] ? `<div class="who">${name(l[0])}</div>` : ''}<div class="de"><b>${glossed(l[1])}</b>${say(l[1])}</div><div class="tr">${esc(tr(l.slice(1)))}</div></div>`).join('')}</div>` },
  hearreal: { title: 'hear_real', html: (e) => `${playBtn()}<p class="muted">${t('hear_real_info')}</p><div class="slots" data-slots></div><div class="tiles">${e.tiles.map((x, i) => `<button class="tile-word" data-tile="${i}">${esc(x)}</button>`).join('')}</div>`, answer: (e) => `${e.real[0]} = ${e.real[1]}` },
  dictate: { title: 'dictate', html: (e) => `${e.place ? spot(e) : ''}${playBtn()}<textarea class="input" rows="2" lang="de" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" placeholder="${t('dictate_ph')}"></textarea><p class="gap-line" data-marks hidden></p>`, answer: (e) => `${e.line[0]} = ${tr(e.line)}` },
};
export const LISTEN_PASSIVE = ['hearplace', 'hearscript'];

function bindPlay(stage, lines, place, onPlay = () => {}) {
  const b = stage.querySelector('[data-play]');
  b.onclick = () => {
    if (b.classList.contains('playing')) { stop(); return; }
    b.classList.add('playing');
    speak(lines, { place: place && { name: place.place, level: place.level, crowd: CROWD }, onend: () => b.classList.remove('playing') });
    onPlay();
  };
  const show = stage.querySelector('[data-show]');
  if (show) show.onclick = () => { stage.querySelector('[data-text]').hidden = false; show.remove(); };
}
const spoken = (scene) => scene.lines.map(([s, text]) => ({ s, t: text }));

export function bindListenScreen(e, { stage, foot, next, answered }) {
  const $ = (sel) => stage.querySelector(sel);
  if (e.type === 'hearplace') { const go = foot(t('go_on'), next, { disabled: true }); bindPlay(stage, spoken(e.scene), e.scene, () => { go.disabled = false; }); }
  if (e.type === 'hearscript') { bindPlay(stage, spoken(e.scene)); foot(t('go_on'), next); }
  if (e.type === 'hearq' || e.type === 'hearfact') {
    const right = e.type === 'hearq' ? e.answer : +e.right;
    foot('', null, { hide: true });
    bindPlay(stage, spoken(e.scene), e.scene);
    stage.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => {
      $(`[data-pick="${right}"]`).classList.add('correct');
      if (+b.dataset.pick !== right) b.classList.add('wrong');
      answered(e, +b.dataset.pick === right, e.why ? { answer: L(e.why).replace(/\*\*/g, '') } : {});
    }; });
  }
  if (e.type === 'hearreal') {
    const picked = [];
    bindPlay(stage, [{ t: e.real[0] }]);
    const go = foot(t('check_one'), () => {
      const ok = !!checkOrder(e.real[1], picked.map((i) => e.tiles[i]));
      $('[data-slots]').classList.add(ok ? 'correct' : 'wrong');
      answered(e, ok, { note: ok ? ' ' : '' });
    }, { disabled: true });
    const draw = () => {
      $('[data-slots]').innerHTML = picked.map((i) => `<button class="tile-word" data-slot="${i}">${esc(e.tiles[i])}</button>`).join('');
      stage.querySelectorAll('[data-tile]').forEach((b) => b.classList.toggle('used', picked.includes(+b.dataset.tile)));
      go.disabled = picked.length !== e.tiles.length;
    };
    stage.querySelectorAll('[data-tile]').forEach((b) => { b.onclick = () => { if (!picked.includes(+b.dataset.tile)) { picked.push(+b.dataset.tile); draw(); } }; });
    $('[data-slots]').onclick = (ev) => { const b = ev.target.closest('[data-slot]'); if (b) { picked.splice(picked.indexOf(+b.dataset.slot), 1); draw(); } };
  }
  if (e.type === 'dictate') {
    const input = $('textarea');
    bindPlay(stage, [{ t: e.line[0] }], e.place && e);
    const go = foot(t('check_one'), () => {
      if (input.disabled) return;
      input.disabled = true;
      const r = compareWritten(e.line[0], input.value);
      const marks = $('[data-marks]'); marks.hidden = false;
      marks.innerHTML = r.words.map((w) => `<span class="${w.ok ? 'hit' : 'miss'}">${esc(w.text)}</span>`).join(' ');
      answered(e, r.score === 1, { note: r.score === 1 ? (r.typo ? t('small_typo') : ' ') : '', heading: t(r.score >= 0.6 ? 'dictate_almost' : 'dictate_look'), answer: tr(e.line) });
    }, { disabled: true });
    input.oninput = () => { go.disabled = !input.value.trim(); };
    input.onkeydown = (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); if (!go.disabled) go.click(); } };
  }
}
