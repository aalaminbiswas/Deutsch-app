// Plays one scene of the story. Everything stays on one page: lines appear one after the
// other, and tasks come up between them as part of the conversation.
import { t, L, lang } from '../i18n.js';
import { md, esc, say, artClass } from '../ui.js';
import * as X from './exercises.js';
import { canRecord, startRecording, stopRecording, discardRecording } from './recorder.js';

const tr = ([, bn, en]) => (lang() === 'bn' ? bn : en);
const TASKS = ['ask', 'reply', 'build', 'write'];
const kindOf = (beat) => ['tell', 'line', 'word', 'tip', 'ask', 'reply', 'build', 'write', 'speak', 'free'].find((k) => k in beat);

// Number of scored tasks in a scene.
export const taskCount = (scene) => scene.beats.filter((b) => TASKS.includes(kindOf(b))).length;

const avatar = (who) => `<span class="avatar av-${who.toLowerCase()}" aria-hidden="true">${who === 'ich' ? 'R' : esc(who[0])}</span>`;
const lineHTML = (who, l) => `<div class="story-line ${who === 'ich' ? 'mine' : ''}">${avatar(who)}<div class="bubble" data-tr><div class="who">${who === 'ich' ? `Rafi (${t('you')})` : esc(who)}</div><div class="de"><span>${esc(l[0])}</span>${say(l[0])}</div><div class="tr" hidden>${esc(tr(l))}</div></div></div>`;
const tellHTML = (l) => `<div class="story-tell" data-tr><div class="de"><span>${esc(l[0])}</span>${say(l[0])}</div><div class="tr" hidden>${esc(tr(l))}</div></div>`;
const task = (label, body) => `<div class="story-task" data-task><div class="task-label">${label}</div>${body}</div>`;
const options = (list) => `<div class="opts">${list.map(([i, text]) => `<button class="opt" data-pick="${i}">${esc(text)}</button>`).join('')}</div>`;

export function playScene({ stage, foot, scene, words, onProgress, onScore, onDone }) {
  stage.innerHTML = `<div class="story"><div class="story-place">${esc(scene.place)}</div><p class="story-hint">${t('story_hint')}</p><div data-feed></div></div>`;
  const feed = stage.querySelector('[data-feed]');
  let at = 0;

  // A tap on a line shows or hides its translation.
  feed.onclick = (e) => {
    if (e.target.closest('.say')) return;
    const line = e.target.closest('[data-tr]');
    if (line) { const el = line.querySelector('.tr'); el.hidden = !el.hidden; }
  };
  const add = (html) => {
    feed.insertAdjacentHTML('beforeend', html);
    const el = feed.lastElementChild;
    requestAnimationFrame(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }));
    return el;
  };
  const go = (label = t('go_on')) => foot(label, next);
  function next() {
    discardRecording();
    onProgress(at / scene.beats.length);
    if (at >= scene.beats.length) { onDone(); return; }
    const beat = scene.beats[at++];
    PLAY[kindOf(beat)](beat);
  }
  // Shows the verdict in the footer; the learner's own line then joins the conversation.
  const verdict = (el, ok, answer, line, note) => {
    onScore(ok);
    el.classList.add('answered');
    if (line) { el.remove(); add(lineHTML('ich', line)); }
    foot(t('go_on'), next, { cls: ok ? 'ok' : 'bad', extra: `<div class="verdict"><b>${ok ? 'Richtig!' : t('not_quite')}</b></div>${ok && !note ? '' : `<div class="verdict-answer">${note ? `${note} ` : ''}${esc(answer)}</div>`}` });
  };
  const choose = (el, answer, done) => {
    foot('', null, { hide: true });
    el.querySelectorAll('[data-pick]').forEach((b) => { b.onclick = () => {
      if (el.classList.contains('answered')) return;
      const ok = +b.dataset.pick === answer;
      el.querySelector(`[data-pick="${answer}"]`).classList.add('correct');
      if (!ok) b.classList.add('wrong');
      done(ok);
    }; });
  };

  const PLAY = {
    tell(b) { add(tellHTML(b.tell)); go(); },
    line(b) { add(lineHTML(b.who, b.line)); go(); },
    tip(b) { add(`<div class="tip story-tip">${md(L(b.tip))}</div>`); go(); },
    word(b) {
      const w = words.find((x) => x.head === b.word);
      add(`<div class="story-word"><div class="grow"><div class="task-label">${t('ex_new')}</div><div class="w ${artClass(w.de)}">${esc(w.de)}</div><div>${esc(lang() === 'bn' ? w.bn : w.en)}</div></div>${say(w.head)}</div>`);
      go();
    },
    ask(b) {
      const el = add(task(t('ex_question'), `<div class="task-q">${esc(b.ask)}</div>${options(X.shuffle(b.options.map((o, i) => [i, o])))}`));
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
      const btn = foot(t('check_one'), () => verdict(el, picked.map((i) => tiles[i]).join(' ') === X.tokens(b.build[0]).join(' '), b.build[0], b.build), { disabled: true });
      const draw = () => {
        slots.innerHTML = picked.map((i) => `<button class="tile-word" data-slot="${i}">${esc(tiles[i])}</button>`).join('');
        el.querySelectorAll('[data-tile]').forEach((x) => x.classList.toggle('used', picked.includes(+x.dataset.tile)));
        btn.disabled = picked.length !== tiles.length;
      };
      el.querySelectorAll('[data-tile]').forEach((x) => { x.onclick = () => { if (!picked.includes(+x.dataset.tile)) { picked.push(+x.dataset.tile); draw(); } }; });
      slots.onclick = (e) => { const x = e.target.closest('[data-slot]'); if (x) { picked.splice(picked.indexOf(+x.dataset.slot), 1); draw(); } };
    },
    write(b) {
      const el = add(task(t('story_write'), `<div class="task-q">${esc(tr(b.write))}</div><textarea class="input" rows="2" lang="de" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="${t('type_ph')}"></textarea>`));
      const input = el.querySelector('textarea');
      const btn = foot(t('check_one'), () => {
        const result = X.compare(input.value, [b.write[0], ...(b.also || [])]);
        verdict(el, result.ok, result.ok ? result.match : b.write[0], result.ok ? [result.match, b.write[1], b.write[2]] : b.write, result.typo ? t('small_typo') : '');
      }, { disabled: true });
      input.oninput = () => { btn.disabled = !input.value.trim(); };
    },
    free(b) {
      const el = add(task(t('story_free'), `<div class="task-q">${esc(L(b.free))}</div><textarea class="input" rows="3" lang="de" spellcheck="false"></textarea>`));
      const input = el.querySelector('textarea');
      const btn = foot(t('story_compare'), () => {
        const own = input.value.trim();
        el.remove();
        add(lineHTML('ich', [own, '', '']).replace(/<div class="tr" hidden><\/div>/, ''));
        add(`<div class="story-model" data-tr><div class="task-label">${t('story_model')}</div><div class="de"><span>${esc(b.model[0])}</span>${say(b.model[0])}</div><div class="tr">${esc(tr(b.model))}</div></div>`);
        go();
      }, { disabled: true });
      input.oninput = () => { btn.disabled = input.value.trim().split(/\s+/).length < 2; };
    },
    speak(b) {
      const el = add(task(t('story_speak'), `<div class="de speak-line"><span>${esc(b.speak[0])}</span>${say(b.speak[0])}</div><div class="tr">${esc(tr(b.speak))}</div>
        ${canRecord() ? `<button class="btn ghost block" data-rec>${t('rec_start')}</button><audio controls hidden></audio>` : ''}`));
      const rec = el.querySelector('[data-rec]'); const audio = el.querySelector('audio');
      let on = false;
      if (rec) rec.onclick = async () => {
        if (on) { stopRecording(); return; }
        try {
          await startRecording((url) => { on = false; audio.src = url; audio.hidden = false; rec.textContent = t('rec_again'); rec.classList.remove('recording'); audio.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
          on = true; audio.hidden = true; rec.textContent = t('rec_stop'); rec.classList.add('recording');
        } catch { rec.outerHTML = `<p class="muted small">${t('rec_denied')}</p>`; }
      };
      foot(t('said_it'), () => { el.classList.add('answered'); el.querySelectorAll('[data-rec], audio').forEach((x) => x.remove()); next(); });
    },
  };
  next();
}
export const leaveScene = () => discardRecording();
