// Plays one scene. The story comes first and runs without a break: lines appear one after the
// other and the learner speaks for Rafi. Words and exercises follow on a page of their own.
// onPlace({ part, at, share }) tells which beat comes next; with this as `from` the scene goes on there.
import { t, L, both } from '../i18n.js';
import { md, esc, say, artClass } from '../ui.js';
import * as X from './exercises.js';
import { canRecord, discardRecording } from './recorder.js';
import { bindRecorder } from './scenes.js';
import { checkOrder } from './why-data.js';
import { whyButton } from './why.js';
import { wrongSentence, wrongWord, wentRight } from './mistakes.js';
import { hintsFor } from '../screens/write-check.js';
import { glossed, glossesOn, unlock, closeGloss } from './gloss.js';
import { helpButton, bindHelp } from './help-button.js';
import { icon } from '../icons.js';
import { banner } from '../art.js';
import { talkingCouple, tipBox, wake } from '../couple.js';
import { simple } from '../look.js';

const tr = ([, bn, en]) => both(bn, en);
const TASKS = ['order', 'ask', 'reply', 'build', 'write', 'truth', 'recall'];
const kindOf = (beat) => ['guess', 'loud', 'hear', 'real', 'truth', 'recall', 'tell', 'line', 'word', 'tip', 'order', 'ask', 'reply', 'build', 'write', 'speak', 'free'].find((k) => k in beat);

// Number of scored tasks in a scene.
export const taskCount = (scene) => [...(scene.warm || []), ...scene.beats, ...scene.practice].filter((b) => TASKS.includes(kindOf(b))).length;

const avatar = (who) => `<span class="avatar av-${who.toLowerCase()}" aria-hidden="true">${who === 'ich' ? 'R' : esc(who[0])}</span>`;
// The learner's own words have no translation, and no speaker button: there is no recording of them.
const lineHTML = (who, l) => `<div class="story-line ${who === 'ich' ? 'mine' : ''}">${avatar(who)}<div class="bubble" data-tr><div class="who">${who === 'ich' ? `Rafi (${t('you')})` : esc(who)}</div><div class="de"><span>${l[1] ? glossed(l[0]) : esc(l[0])}</span>${l[1] ? say(l[0]) : ''}</div><div class="tr" hidden>${esc(tr(l))}</div></div></div>`;
const tellHTML = (l, secret) => `<div class="story-tell" data-tr><div class="de"><span>${glossed(l[0], secret)}</span>${say(l[0])}</div><div class="tr" hidden>${esc(tr(l))}</div></div>`;
const task = (label, body) => `<div class="story-task" data-task><div class="task-label">${label}</div>${body}</div>`;
const options = (list) => `<div class="opts">${list.map(([i, text]) => `<button class="opt" data-pick="${i}">${esc(text)}</button>`).join('')}</div>`;

export function playScene({ stage, foot, scene, words, unit, from = null, onProgress, onPlace = () => {}, onScore, onMiss, onDone }) {
  const recap = scene.recap ? `<div class="story-recap" data-tr><div class="task-label">${t('story_before')}</div><div class="de"><span>${glossed(scene.recap[0])}</span>${say(scene.recap[0])}</div><div class="tr" hidden>${esc(tr(scene.recap))}</div></div>` : '';
  const parts = [
    { beats: scene.warm || [], head: '' },
    { beats: scene.beats, head: `<div class="story-pic">${banner(unit, talkingCouple('small', unit))}</div>${simple() ? tipBox(unit) : ''}<div class="story-place">${esc(scene.place)}</div><p class="story-hint">${t(glossesOn() ? 'story_hint_word' : 'story_hint')}</p>${recap}`, story: true },
    { beats: scene.practice, head: `<h2>${t('practice_title')}</h2><p class="story-hint">${t('practice_info')}</p>` },
  ].filter((p) => p.beats.length);
  const total = parts.reduce((n, p) => n + p.beats.length, 0);
  let part = 0; let done = 0;
  stage.innerHTML = '<div class="story"><div data-head></div><div data-feed></div></div>';
  const feed = stage.querySelector('[data-feed]');
  let at = 0;

  // A tap on a line shows or hides its translation.
  stage.firstChild.onclick = (e) => {
    if (e.target.closest('.say')) return;
    const line = e.target.closest('[data-tr]');
    if (line) { const el = line.querySelector('.tr'); el.hidden = !el.hidden; }
  };
  const reveal = (el) => requestAnimationFrame(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  const add = (html) => {
    feed.insertAdjacentHTML('beforeend', html);
    const el = feed.lastElementChild;
    reveal(el);
    return el;
  };
  const go = (label = t('go_on')) => foot(label, next);
  const settle = () => onPlace({ part, at, share: done / total }); // this beat is over: it does not come again
  function next() {
    discardRecording(); closeGloss();
    onProgress(done / total);
    if (at >= parts[part].beats.length) {
      if (++part >= parts.length) { onDone(); return; }
      open();
      return;
    }
    settle(); // left now, this beat is shown again
    done++;
    const beat = parts[part].beats[at++];
    PLAY[kindOf(beat)](beat);
  }
  // Shows the verdict in the footer; the learner's own line then joins the conversation.
  const wordOf = (head) => words.find((x) => x.head === head);
  // `typed` is what the learner built or wrote; only then can the order be explained.
  const verdict = (el, ok, answer, line, { note = '', typed = '', sentence = null, w = null, why = '', helped = false, heading = '' } = {}) => {
    if (sentence) { if (ok && !helped) wentRight(`s:${sentence[0]}`); else wrongSentence(sentence, helped ? '' : typed); }
    onScore(ok && !helped); settle();
    el.querySelector('[data-steps]')?.remove();
    el.classList.add('answered');
    if (line && parts[part].story) { el.remove(); add(lineHTML('ich', line)); }
    foot(t('go_on'), next, { cls: ok ? 'ok' : 'bad', extra: `<div class="verdict"><b>${ok ? 'Richtig!' : heading || t('not_quite')}</b></div>${helped ? `<div class="verdict-answer small">${t('help_back')}</div>` : ''}${ok && !note ? '' : `<div class="verdict-answer">${note ? `${note} ` : ''}${esc(answer)}</div>`}${sentence ? whyButton(answer, { given: ok ? '' : typed, wrong: !ok }) : ''}`, about: { de: sentence?.[0], typed, w, why } });
    if (!line || !parts[part].story) reveal(el);
  };
  const choose = (el, answer, then) => {
    foot('', null, { hide: true });
    el.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => {
      if (el.classList.contains('answered')) return;
      const ok = +b.dataset.pick === answer;
      el.querySelector(`[data-pick="${answer}"]`).classList.add('correct');
      if (!ok) b.classList.add('wrong');
      then(ok); settle();
    }; });
  };

  const PLAY = {
    tell(b) { add(tellHTML(b.tell)); go(); },
    line(b) { add(lineHTML(b.who, b.line)); go(); },
    // Heard first: the text stays hidden until the learner has said what it means. Not scored.
    hear(b) {
      const el = add(task(`${esc(b.who)} · ${t('story_hear')}`, `<button class="play-scene small" data-say="${esc(b.line[0])}">${icon('play')} <span>${t('listen_play')}</span></button><button class="hint-btn" data-show>${t('listen_cannot')}</button><div class="task-q">${t('what_said')}</div>${options(X.shuffle(b.hear.map((o, i) => [i, both(o[0], o[1])])))}`));
      const show = el.querySelector('[data-show]');
      show.onclick = () => { show.outerHTML = `<div class="task-q">${esc(b.line[0])}</div>`; };
      choose(el, 0, (ok) => {
        el.remove();
        add(lineHTML(b.who, b.line));
        foot(t('go_on'), next, { cls: ok ? 'ok' : 'calm', extra: `<div class="verdict"><b>${t(ok ? 'good_job' : 'heard_wrong')}</b></div>` });
      });
    },
    loud(b) {
      const el = add(task(`${esc(b.who)} · ${t('read_loud')}`, `<div class="task-q">${glossed(b.line[0])}</div>`));
      foot(t('read_done'), () => { el.remove(); add(lineHTML(b.who, b.line)); go(); });
    },
    real(b) {
      add(`<div class="real"><div class="task-label">${t('real_title')}</div><div class="real-row"><span>${icon('talk')}</span><b>${glossed(b.real[0])}</b>${say(b.real[0])}</div><div class="real-row"><span>${icon('pen')}</span><span>${glossed(b.real[1])}</span></div><div class="tr">${esc(tr(b.real.slice(1)))}</div></div>`);
      go();
    },
    tip(b) { add(`<div class="tip story-tip">${md(L(b.tip))}</div>`); go(); },
    word(b) {
      const w = wordOf(b.word); const phrase = X.isPhrase(w.head);
      add(`<div class="story-word ${phrase ? 'phrase' : ''}"><div class="grow"><div class="task-label">${t(X.newLabel(w.head))}</div><div class="w ${artClass(w.de)}">${esc(w.de)}</div><div>${esc(both(w.bn, w.en))}</div></div>${say(w.head)}${b.hook ? `<div class="hook"><span aria-hidden="true">${icon('brain')}</span>${md(L(b.hook))}</div>` : ''}</div>`);
      go();
    },
    // The word appears in its sentence and the learner guesses first. A wrong guess costs nothing.
    guess(b) {
      const line = add(tellHTML(b.tell, [b.guess]));
      line.removeAttribute('data-tr'); // the translation would give the answer away
      const el = add(task(t('story_guess'), `<div class="task-q">${esc(b.guess)}</div>${options(X.shuffle(b.options.map((o, i) => [i, both(o[0], o[1])])))}`));
      choose(el, b.answer, (ok) => {
        el.classList.add('answered');
        line.setAttribute('data-tr', ''); unlock(line);
        foot(t('go_on'), next, { cls: ok ? 'ok' : 'calm', extra: `<div class="verdict"><b>${t(ok ? 'guess_right' : 'guess_wrong')}</b></div>` });
        reveal(el);
      });
    },
    truth(b) {
      const el = add(task(t(b.sense ? 'story_sense' : 'story_truth'), `<div data-tr><div class="de task-q"><span>${glossed(b.truth[0], scene.words)}</span>${say(b.truth[0])}</div><div class="tr" hidden>${esc(tr(b.truth))}</div></div><div class="truth">${[[1, 'yes'], [0, 'no']].map(([i, k]) => `<button class="opt" data-pick="${i}">${t(`${b.sense ? 'sense' : 'truth'}_${k}`)}</button>`).join('')}</div>`));
      choose(el, b.answer ? 1 : 0, (ok) => {
        onScore(ok);
        el.classList.add('answered'); unlock(el);
        foot(t('go_on'), next, { cls: ok ? 'ok' : 'bad', extra: `<div class="verdict"><b>${t(ok ? 'good_job' : 'not_this')}</b></div>`, about: { why: b.why } });
        reveal(el);
      });
    },
    recall(b) {
      const w = wordOf(b.recall);
      const el = add(task(t(b.warm ? 'story_warm' : 'ex_recall'), `<div class="task-q">${esc(both(w.bn, w.en))}</div><input class="input" lang="de" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${t('type_ph')}">${helpButton()}`));
      const input = el.querySelector('input');
      const check = () => {
        if (!input.value.trim() || input.disabled) return;
        const r = X.checkRecall(input.value, w);
        end(r.ok, { note: r.note && t(r.note), helped: help.used });
      };
      const end = (ok, extra) => {
        input.disabled = true;
        if (ok && !extra.helped) wentRight(w.card); else { onMiss(w); wrongWord(w.card); }
        verdict(el, ok, w.head, null, { w, ...extra });
      };
      const help = bindHelp(el, { input, answer: w.head, pool: X.shuffle(words).filter((x) => x.t === w.t).map((x) => x.head), right: (x) => X.checkRecall(x, w).ok, onShow: () => end(false, { helped: true, heading: t('help_answer') }) });
      const btn = foot(t('check_one'), check, { disabled: true });
      input.oninput = () => { btn.disabled = !input.value.trim(); };
      input.onkeydown = (e) => { if (e.key === 'Enter') check(); };
    },
    // Bring the events of the story into the right order.
    order(b) {
      const items = X.shuffle(b.order.map((text, i) => ({ text, i }))); const picked = [];
      const el = add(task(t('story_order'), `<div class="opts">${items.map((x, i) => `<button class="opt order-opt" data-item="${i}"><b></b><span>${esc(x.text)}</span></button>`).join('')}</div>`));
      const btn = foot(t('check_one'), () => {
        const ok = picked.every((p, i) => items[p].i === i);
        verdict(el, ok, b.order.map((x, i) => `${i + 1}. ${x}`).join(' '));
      }, { disabled: true });
      el.querySelectorAll('[data-item]').forEach((x) => { x.onclick = () => {
        if (el.classList.contains('answered')) return;
        const i = +x.dataset.item;
        if (picked.includes(i)) picked.splice(picked.indexOf(i), 1); else picked.push(i);
        el.querySelectorAll('[data-item]').forEach((o) => { const n = picked.indexOf(+o.dataset.item); o.firstChild.textContent = n < 0 ? '' : n + 1; o.classList.toggle('sel', n >= 0); });
        btn.disabled = picked.length !== items.length;
      }; });
    },
    ask(b) {
      const el = add(task(t('ex_question'), `<div class="task-q">${glossed(b.ask)}</div>${options(X.shuffle(b.options.map((o, i) => [i, o])))}`));
      choose(el, b.answer, (ok) => verdict(el, ok, b.options[b.answer]));
    },
    reply(b) {
      const el = add(task(t('story_reply'), `<div class="task-q">${esc(L(b.reply))}</div>${options(X.shuffle(b.options.map((o, i) => [i, o[0]])))}`));
      choose(el, b.answer, (ok) => verdict(el, ok, b.options[b.answer][0], b.options[b.answer]));
    },
    build(b) {
      const tiles = X.shuffle(X.tokens(b.build[0])); const picked = [];
      const el = add(task(t('story_build'), `<div class="task-q">${esc(tr(b.build))}</div><div class="slots" data-slots></div><div class="tiles">${tiles.map((x, i) => `<button class="tile-word" data-tile="${i}">${esc(x)}</button>`).join('')}</div>`));
      const slots = el.querySelector('[data-slots]');
      const btn = foot(t('check_one'), () => {
        const got = picked.map((i) => tiles[i]); const order = checkOrder(b.build[0], got);
        verdict(el, !!order, b.build[0], b.build, { note: order === 'also' ? t('also_right') : '', typed: got.join(' '), sentence: b.build });
      }, { disabled: true });
      const draw = () => {
        slots.innerHTML = picked.map((i) => `<button class="tile-word" data-slot="${i}">${esc(tiles[i])}</button>`).join('');
        el.querySelectorAll('[data-tile]').forEach((x) => x.classList.toggle('used', picked.includes(+x.dataset.tile)));
        btn.disabled = picked.length !== tiles.length;
      };
      el.querySelectorAll('[data-tile]').forEach((x) => { x.onclick = () => { if (!picked.includes(+x.dataset.tile)) { picked.push(+x.dataset.tile); draw(); } }; });
      slots.onclick = (e) => { const x = e.target.closest('[data-slot]'); if (x) { picked.splice(picked.indexOf(+x.dataset.slot), 1); draw(); } };
    },
    write(b) {
      const el = add(task(t('story_write'), `<div class="task-q">${esc(tr(b.write))}</div><textarea class="input" rows="2" lang="de" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="${t('type_ph')}"></textarea>${helpButton()}`));
      const input = el.querySelector('textarea');
      const help = bindHelp(el, { input, answer: b.write[0], onShow: () => verdict(el, false, b.write[0], b.write, { sentence: b.write, helped: true, heading: t('help_answer') }) });
      const btn = foot(t('check_one'), () => {
        const result = X.compare(input.value, [b.write[0], ...(b.also || [])]);
        verdict(el, result.ok, result.ok ? result.match : b.write[0], result.ok ? [result.match, b.write[1], b.write[2]] : b.write, { note: result.typo ? t('small_typo') : '', typed: input.value.trim(), sentence: b.write, helped: help.used });
      }, { disabled: true });
      input.oninput = () => { btn.disabled = !input.value.trim(); };
      input.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); if (!btn.disabled) btn.click(); } };
    },
    free(b) {
      const el = add(task(t('story_free'), `<div class="task-q">${esc(L(b.free))}</div>${b.use ? `<div class="use-word">${t('use_word')} <b lang="de">${esc(b.use)}</b></div>` : ''}<textarea class="input" rows="3" lang="de" spellcheck="false"></textarea>`));
      const input = el.querySelector('textarea');
      let hinted = false;
      const btn = foot(t('story_compare'), async () => {
        const own = input.value.trim();
        if (b.use && !X.usesWord(own, b.use)) { el.querySelector('.use-word').classList.add('missing'); return; }
        // The first try may be corrected once, before the model gives the sentence away.
        const hint = hinted ? '' : await hintsFor(own); hinted = true;
        if (hint) { input.insertAdjacentHTML('afterend', hint); input.nextElementSibling.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
        el.remove();
        add(lineHTML('ich', [own, '', '']).replace(/<div class="tr" hidden><\/div>/, ''));
        add(`<div class="story-model" data-tr><div class="task-label">${t('story_model')}</div><div class="de"><span>${glossed(b.model[0])}</span>${say(b.model[0])}</div><div class="tr">${esc(tr(b.model))}</div></div>`);
        settle(); go();
      }, { disabled: true });
      input.oninput = () => { btn.disabled = input.value.trim().split(/\s+/).length < 2; };
    },
    speak(b) {
      const el = add(task(t('story_speak'), `<div class="de speak-line"><span>${glossed(b.speak[0])}</span>${say(b.speak[0])}</div><div class="tr">${esc(tr(b.speak))}</div>
        ${canRecord() ? `<button class="btn ghost block" data-rec>${t('rec_start')}</button><audio controls hidden></audio>` : ''}`));
      bindRecorder(el);
      foot(t('said_it'), () => { el.classList.add('answered'); el.querySelectorAll('[data-rec], audio').forEach((x) => x.remove()); next(); });
    },
  };
  // What the learner already read, when a scene goes on: the story again up to here, without its tasks.
  function past(b) {
    const kind = kindOf(b);
    const mine = { reply: () => b.options[b.answer], build: () => b.build, write: () => b.write, speak: () => b.speak, free: () => b.model }[kind];
    if (['tell', 'line', 'real', 'tip', 'word'].includes(kind)) PLAY[kind](b);
    else if (kind === 'guess') add(tellHTML(b.tell));
    else if (kind === 'hear' || kind === 'loud') add(lineHTML(b.who, b.line));
    else if (mine && parts[part].story) add(lineHTML('ich', mine()));
  }
  function open(start = 0) {
    at = start;
    feed.innerHTML = '';
    stage.querySelector('[data-head]').innerHTML = parts[part].head;
    wake(stage);
    window.scrollTo(0, 0);
    parts[part].beats.slice(0, at).forEach(past);
    next();
  }
  if (from && from.part < parts.length) { part = from.part; done = parts.slice(0, part).reduce((n, p) => n + p.beats.length, 0) + from.at; }
  open(from ? from.at : 0);
}
export const leaveScene = () => discardRecording();
