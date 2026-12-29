// The pronunciation game (#/sounds): first hear which of two words was said, then say some of them yourself.
import SOUNDS from '../../data/sounds.js';
import { store } from '../store.js';
import { t, L, lang, both } from '../i18n.js';
import { esc, bold, bar, notFound } from '../ui.js';
import { icon } from '../icons.js';
import { ttsAvailable } from '../tts.js';
import { playOn } from '../play-button.js';
import { bindMic } from '../game/speaking.js';
import { discardRecording } from '../game/recorder.js';
import { stopListening } from '../speech.js';
import { groupOf, newRound, wordsToSay, percent, understood, bestIn, hasPassed, PASS } from '../sounds.js';

const num = (n) => (lang() === 'bn' ? String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : String(n));
const meaning = ([, bn, en]) => esc(both(bn, en));
const sound = ([word], voice = 'lena') => (ttsAvailable() ? `<button class="say" data-say="${esc(word)}" data-voice="${voice}" aria-label="${t('play')}">${icon('speaker')}</button>` : '');
const wordCard = (word, voice, cls = '') => `<div class="sound-word ${cls}">${sound(word, voice)}<b lang="de">${esc(word[0])}</b><span>${meaning(word)}</span></div>`;
const couple = (pair, voice, right = -1) => `<div class="sound-pair">${pair.map((w, i) => wordCard(w, voice, i === right ? 'right' : '')).join('')}</div>`;

export function viewSounds() {
  return `<section class="fade-in"><h1>${t('sounds')}</h1><p class="muted">${t('sounds_info')}</p><div class="list">${SOUNDS.map((g) => {
    const best = bestIn(g.id); const passed = hasPassed(g.id);
    return `<a class="card row ${passed ? 'cheat-passed' : ''}" href="#/sounds/${g.id}"><div class="num ${passed ? 'done' : ''}">${icon(passed ? 'check' : 'ear')}</div><div class="grow"><div class="title" lang="de">${esc(g.de)}</div><div class="sub">${esc(L(g.title))}</div></div>${best === undefined ? '' : `<span class="chip ${passed ? 'passed' : 'failed'}">${num(best)}%</span>`}<span class="chev">${icon('chev')}</span></a>`;
  }).join('')}</div></section>`;
}

export function viewSound(id) {
  const g = groupOf(id); if (!g) return notFound();
  return `<section class="fade-in ctest"><h1 lang="de">${esc(g.de)}</h1><div data-stage>
    <div class="card"><h2>${icon('bulb')} ${t('sounds_how')}</h2><p>${bold(L(g.how))}</p></div>
    <p class="muted">${t('sounds_first')}</p>${g.pairs.slice(0, 3).map((p) => couple(p, 'lena')).join('')}
    <button class="btn primary block" data-begin>${t('sounds_start')}</button></div></section>`;
}

export function bindSound(root, id) {
  const g = groupOf(id); const stage = root.querySelector('[data-stage]');
  if (!g || !stage) return;
  let round; let answers; let missed;
  const show = (html) => { stage.innerHTML = html; window.scrollTo(0, 0); };
  const begin = () => { round = newRound(g); answers = []; missed = []; hear(); };

  function hear() {
    const k = answers.length;
    if (k === round.length) { store.saveSound(id, percent(answers)); speakPart(wordsToSay(g, missed), 0); return; }
    const { pair, right, voice } = round[k];
    show(`${bar(k / round.length * 100)}<p class="muted">${num(k + 1)} / ${num(round.length)}</p><h2>${t('sounds_which')}</h2>
      <div class="ask"><button class="listen-btn" data-play aria-label="${t('play')}">${icon('speaker')}</button></div><p class="muted small sound-tap" data-tap>${t('sounds_tap')}</p>
      <div class="opts sound-opts">${pair.map((w, i) => `<button class="opt" data-pick="${i}" disabled><b lang="de">${esc(w[0])}</b><span>${meaning(w)}</span></button>`).join('')}</div><div data-verdict></div>`);
    const play = stage.querySelector('[data-play]');
    play.onclick = () => { playOn(play, [{ t: pair[right][0], v: voice }]); stage.querySelector('[data-tap]')?.remove(); if (answers.length === k) stage.querySelectorAll('[data-pick]').forEach((b) => { b.disabled = false; }); };
    stage.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => {
      if (answers.length > k) return;
      const ok = +b.dataset.pick === right; answers.push(ok);
      if (!ok && !missed.includes(pair)) missed.push(pair);
      stage.querySelector('.bar > i').style.width = `${answers.length / round.length * 100}%`;
      stage.querySelector('.sound-opts').remove();
      const box = stage.querySelector('[data-verdict]');
      box.innerHTML = `<div class="cverdict ${ok ? 'good' : ''}" role="status"><b>${icon(ok ? 'check' : 'x')} ${t(ok ? 'sounds_right' : 'sounds_wrong')}</b><p>${t('sounds_compare')}</p></div>${couple(pair, voice, right)}<button class="btn primary block" data-next>${t('go_on')}</button>`;
      const next = box.querySelector('[data-next]'); next.onclick = hear; next.focus({ preventScroll: true }); next.scrollIntoView({ block: 'nearest' });
    }; });
  }

  // Saying them is practice only: the phone can mishear a single word, so it gives no marks.
  function speakPart(list, k) {
    stopListening(); discardRecording();
    if (k === list.length) { done(); return; }
    const { pair, right } = list[k]; const word = pair[right];
    show(`<p class="muted">${num(k + 1)} / ${num(list.length)}</p><h2>${t('sounds_say')}</h2>${wordCard(word, 'lena', 'big')}
      <details class="card"><summary><b>${t('sounds_how')}</b></summary><p>${bold(L(g.how))}</p></details><div data-mic-box></div><div data-verdict></div>
      <button class="btn block" data-next>${t(k + 1 === list.length ? 'sounds_end' : 'go_on')}</button>`);
    stage.querySelector('[data-next]').onclick = () => speakPart(list, k + 1);
    bindMic(stage.querySelector('[data-mic-box]'), { onSaid: (texts) => {
      const got = understood(texts, list[k]); const heard = got === 'other' ? pair[1 - right][0] : texts[0];
      stage.querySelector('[data-verdict]').innerHTML = `<div class="cverdict ${got === 'right' ? 'good' : ''}" role="status"><b>${got === 'right' ? `${icon('check')} ${t('sounds_said')}` : `${t('sounds_heard')} <span lang="de">${esc(heard)}</span>`}</b>${got === 'right' ? '' : `<p>${t(got === 'other' ? 'sounds_other' : 'sounds_unclear')}</p>`}</div>${got === 'other' ? couple(pair, 'lena', right) : ''}`;
    } });
  }

  function done() {
    const pct = percent(answers); const good = pct >= PASS; const after = SOUNDS[SOUNDS.indexOf(g) + 1];
    show(`<div class="card result"><div class="score-big ${good ? 'good' : ''}">${num(pct)}%</div><p><b>${t(good ? 'sounds_won' : 'sounds_lost').replace('{p}', num(PASS))}</b></p></div>
      ${missed.length ? `<h2>${t('sounds_missed')}</h2>${missed.map((p) => couple(p, 'lena')).join('')}` : ''}
      <button class="btn ${good ? '' : 'primary'} block" data-again>${t('sounds_again')}</button>${after ? `<a class="btn ${good ? 'primary' : ''} block" href="#/sounds/${after.id}">${t('sounds_next')}: <span lang="de">${esc(after.de)}</span></a>` : ''}<a class="btn block" href="#/sounds">${t('sounds_list')}</a>`);
    stage.querySelector('[data-again]').onclick = begin;
  }
  stage.querySelector('[data-begin]').onclick = begin;
}
