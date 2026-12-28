// Lesson player: shows one exercise at a time, gives feedback, repeats mistakes at the end.
// A lesson that is left in the middle goes on at the same place later (paused.js).
// Sound plays only when the learner taps a speaker button, never by itself.
import { store } from '../store.js';
import { t, L, both } from '../i18n.js';
import { stop, hasGermanVoice } from '../tts.js';
import { dueIds, review } from '../srs.js';
import { WORDS, wordById } from '../../data/words/index.js';
import { langButton, esc, md, say, artClass, table, backTo, speedBtn, toast } from '../ui.js';
import { unitById } from './units.js';
import * as X from './exercises.js';
import { saveLesson, loadLesson, dropLesson, pausedAt } from './paused.js';
import { playScene, leaveScene, taskCount } from './story.js';
import { useGlosses, closeGloss } from './gloss.js';
import { goBackTo, replacePage, cameFrom } from '../trail.js';
import { drillsOf, drillLesson, drillFor, checkDrill, isGrammarCard, isRuleCard } from './grammar.js';
import { checkOrder, whyOf } from './why-data.js';
import { whyButton } from './why.js';
import { wrongSentence, wrongDrill, wrongWord, wentRight, openMistakes, exerciseFor, ruleExercise } from './mistakes.js';
import { sceneLesson, bindSceneScreen, SCENE_SCREENS, SCENE_PASSIVE } from './scenes.js';
import { listeningLesson, bindListenScreen, LISTEN_SCREENS, LISTEN_PASSIVE } from './listening.js';
import { speakingLesson, bindSpeakScreen, SPEAK_SCREENS, SPEAK_PASSIVE } from './speaking.js';
import { liveLesson, bindLiveScreen, LIVE_SCREENS, LIVE_PASSIVE } from './live.js';
import { stopListening } from '../speech.js';
import { planDone } from './plan.js';
import { reviewWord, buildRound } from './round.js';
import { FLIP_SCREENS, bindFlip, stagesOf, roundResult } from './flip.js';
import { levelLine } from '../level-progress.js';
import { PASS, stepState, starsFor, finishStep, finishReview, gameLevel } from './progress.js';
import { icon } from '../icons.js';
import { balloon, CHEST, RAYS, STAR } from '../art.js';
import { couple, comment, aside, confetti } from '../couple.js';
import { answerTip } from '../tips.js';
import { helpButton, bindHelp } from './help-button.js';

const REVIEW_SIZE = 15;
const REVIEW_GRAMMAR = 5; // places kept for grammar, however many words are waiting
const REVIEW_RULES = 3; // and for the rules behind wrong sentences
const PRACTICE_SIZE = 10; // mistakes practised in one go
const PRAISE = ['Super!', 'Genau!', 'Prima!', 'Richtig!', 'Sehr gut!', 'Klasse!'];
const tr = (o) => both(o.bn, o.en);

let run = null; // the lesson being played
// Where a lesson leads to: the tab it was opened from; practising mistakes leads back to the notebook.
const home = () => (cameFrom(location.hash) === '#/mistakes' ? '#/mistakes' : backTo());

// ---------- review words ----------
function dueExercises(n, except = []) {
  const { cards } = store.get().srs;
  const words = dueIds().map(reviewWord).filter((w) => w && !except.includes(w.card)).slice(0, n);
  const pool = words.map((w) => w).concat(WORDS.filter((w) => w.lvl === gameLevel()).map((w) => ({ ...w, head: w.de })));
  return words.map((w) => X.reviewExercise(w, pool, cards[w.card].reps, hasGermanVoice()));
}

function reviewQueue() {
  const { cards } = store.get().srs;
  const grammar = dueIds().filter(isGrammarCard).map((id) => drillFor(id, cards[id])).filter(Boolean).slice(0, REVIEW_GRAMMAR);
  const rules = dueIds().filter(isRuleCard).map((id) => ruleExercise(id, cards[id])).filter(Boolean).slice(0, REVIEW_RULES);
  grammar.push(...rules.filter((r, i) => rules.findIndex((x) => x.de === r.de) === i));
  const words = dueExercises(REVIEW_SIZE - grammar.length);
  // Spread the grammar between the words.
  const gap = Math.ceil(words.length / (grammar.length + 1));
  return grammar.length ? [...grammar.flatMap((g, i) => [...words.slice(i * gap, (i + 1) * gap), g]), ...words.slice(grammar.length * gap)] : words;
}

const mistakeQueue = () => openMistakes().map((m) => exerciseFor(m, (card) => {
  const w = reviewWord(card);
  return w && X.reviewExercise(w, WORDS.filter((x) => x.lvl === gameLevel()).map((x) => ({ ...x, head: x.de })), 2, false);
})).filter(Boolean).slice(0, PRACTICE_SIZE);

export function exercisesFor(unit, step) {
  const audio = hasGermanVoice();
  if (step.kind === 'words') return X.wordLesson(step.words, unit.words, { warm: step.warm, due: dueExercises(3, unit.words.map((w) => w.card)), audio });
  if (step.kind === 'story') return [{ type: 'story', scene: { ...step.scene, warm: step.warm.map((w) => ({ recall: w.head, warm: true })) } }, ...X.sceneTest(step.words, unit.words, { due: dueExercises(2, unit.words.map((w) => w.card)), audio })];
  if (step.scene) return sceneLesson(step.scene, step.words, unit.words);
  if (step.kind === 'hear') return listeningLesson(unit);
  if (step.kind === 'say') return speakingLesson(unit);
  if (step.kind === 'live') return liveLesson(step.talk);
  if (step.kind === 'grammar') return X.grammarLesson(step.topic);
  if (step.kind === 'drill') return drillLesson(step.topic);
  if (step.kind === 'talk') return X.talkLesson(step.dialog);
  return X.challenge(unit, { audio });
}

// ---------- exercise screens ----------
const wordBig = (w) => `<div class="big-word ${artClass(w.head)}">${esc(w.head)}</div>`;
const optionList = (labels) => `<div class="opts game-opts">${labels.map((l, i) => `<button class="opt" data-pick="${i}">${esc(l)}</button>`).join('')}</div>`;
const gapLine = (g, slot) => `<p class="gap-line">${esc(g.before)}${slot}${esc(g.after)}</p>`;
const bubble = ([who, de, bn, en], tail = '') => `<div class="bubble ${who === 'du' ? 'mine' : ''}"><div class="who">${who === 'du' ? t('you') : esc(who)}</div><div class="de">${esc(de)} ${say(de)}</div><div class="tr">${esc(tr({ bn, en }))}</div>${tail}</div>`;
const tileBoard = (tiles) => `<div class="slots" data-slots></div><div class="tiles">${tiles.map((x, i) => `<button class="tile-word" data-tile="${i}">${esc(x)}</button>`).join('')}</div>`;

// The rule can be opened while writing, but not in the challenge.
const ruleHelp = (topic) => (topic && run.step?.kind !== 'boss' ? `<details class="rule-help"><summary>${t('show_rule')}</summary>${table(topic.table)}</details>` : '');
const bold = (o) => md(L(o)).replace(/^<p>|<\/p>$/g, '');

const SCREENS = {
  ...SCENE_SCREENS, ...LISTEN_SCREENS, ...SPEAK_SCREENS, ...LIVE_SCREENS, ...FLIP_SCREENS,
  intro: { title: 'ex_new', html: ({ w }) => `<div class="card word-hero intro-card"><div class="intro-top">${`<div class="big-word ${artClass(w.de)}">${esc(w.de)}</div>`}${say(w.head)}</div><div class="meaning">${esc(tr(w))}</div>
    ${w.ex ? `<div class="ex-line">${say(w.ex[0])}<div><div class="de">${esc(w.ex[0])}</div><div class="tr">${esc(tr({ bn: w.ex[1], en: w.ex[2] }))}</div></div></div>` : ''}</div>` },
  rule: { title: 'ex_rule', html: ({ topic }) => `<h2>${esc(topic.de)}</h2><div class="card explain">${md(L(topic.explain))}</div>${table(topic.table)}${topic.tip ? `<div class="tip" style="margin-top:12px">${icon('bulb')} ${esc(L(topic.tip))}</div>` : ''}` },
  dialog: { title: 'ex_dialog', html: ({ dialog }) => `<h2>${esc(L(dialog.title))}</h2><div class="chat" data-chat></div>` },
  meaning: { title: 'ex_meaning', html: (e) => `<div class="ask">${wordBig(e.w)}${say(e.w.head)}</div>${optionList(e.options.map(tr))}`, answer: (e) => tr(e.w) },
  word: { title: 'ex_word', html: (e) => `<div class="ask"><div class="big-word">${esc(tr(e.w))}</div></div>${optionList(e.options.map((o) => o.head))}`, answer: (e) => e.w.head },
  listen: { title: 'ex_listen', html: (e) => `<div class="ask"><button class="listen-btn" data-say="${esc(e.w.head)}" aria-label="${t('play')}">${icon('speaker')}</button></div>${optionList(e.options.map((o) => o.head))}`, answer: (e) => `${e.w.head} = ${tr(e.w)}` },
  article: { title: 'ex_article', html: ({ w }) => `<div class="ask"><div class="big-word">${esc(X.bare(w.head))}</div><div class="muted">${esc(tr(w))}</div></div><div class="articles">${[['der', '#2b78d6'], ['die', '#d93a72'], ['das', '#0f8a79']].map(([a, colour]) => `<button class="balloon" data-article="${a}" aria-label="${a}">${balloon(a, colour)}</button>`).join('')}</div>`, answer: (e) => e.w.head },
  cloze: { title: 'ex_cloze', html: (e) => `<div class="card">${gapLine(e.gap, '<span class="gap"></span>')}<div class="tr muted">${esc(tr({ bn: e.w.ex[1], en: e.w.ex[2] }))}</div></div>${optionList(e.options.map((o) => X.bare(o.head)))}`, answer: (e) => e.w.ex[0] },
  type: { title: 'ex_type', html: (e) => `<div class="card">${gapLine(e.gap, `<span class="gap hint">${esc(e.gap.form[0])}</span>`)}<div class="tr muted">${esc(tr({ bn: e.w.ex[1], en: e.w.ex[2] }))}</div></div><p class="muted">${esc(tr(e.w))}</p>
    <form data-type><input class="input" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" placeholder="${t('type_ph')}"></form>${helpButton()}`, answer: (e) => e.w.ex[0] },
  recall: { title: 'ex_recall', html: ({ w }) => `<div class="ask"><div class="big-word">${esc(tr(w))}</div></div><form data-type><input class="input" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" placeholder="${t('type_ph')}"></form>${helpButton()}`, answer: (e) => e.w.head },
  guess: { title: 'story_guess', html: (e) => `<div class="card"><div class="guess-line"><p class="gap-line">${esc(X.gap(e.w).before)}<mark>${esc(X.gap(e.w).form)}</mark>${esc(X.gap(e.w).after)}</p>${say(e.w.ex[0])}</div></div>${optionList(e.options.map(tr))}` },
  truth: { title: 'truth_word', html: (e) => `<div class="card"><div class="guess-line"><p class="gap-line">${esc(e.w.ex[0])}</p>${say(e.w.ex[0])}</div></div><p class="claim"><b lang="de">${esc(e.w.head)}</b> = ${esc(tr(e.claim))}</p><div class="truth"><button class="opt" data-truth="1">${t('truth_yes')}</button><button class="opt" data-truth="0">${t('truth_no')}</button></div>`, answer: (e) => `${e.w.head} = ${tr(e.w)}` },
  make: { title: 'make_own', html: ({ w }) => `<div class="ask"><div class="big-word ${artClass(w.de)}">${esc(w.head)}</div>${say(w.head)}</div><p class="muted">${esc(tr(w))}</p>${X.mustUse(w) ? `<p class="use-word">${t('use_word')} <b lang="de">${esc(X.mustUse(w))}</b></p>` : ''}<textarea class="input" rows="3" lang="de" autocapitalize="sentences" spellcheck="false" data-own></textarea><div data-model></div>` },
  build: { title: 'ex_build', html: (e) => `${e.partner ? `${bubble(e.partner)}<div class="prompt mine">${esc(tr(e))}</div>` : `<div class="said">${couple()}<p class="prompt">${esc(tr(e))}</p></div>`}${tileBoard(e.tiles)}`, answer: (e) => e.de },
  match: { title: 'ex_match', html: (e) => `<div class="pairs"><div>${e.left.map((w) => `<button class="opt" data-l="${esc(w.id)}">${esc(w.head)}</button>`).join('')}</div><div>${e.right.map((w) => `<button class="opt" data-r="${esc(w.id)}">${esc(tr(w))}</button>`).join('')}</div></div>` },
  fill: { title: 'ex_fill', html: ({ drill: d, topic }) => `<div class="card"><p class="gap-line">${esc(d.text).replace('___', '<span class="gap"></span>')}</p><p class="muted">(${esc(d.hint)})</p><div class="tr muted">${esc(L(d.meaning))}</div></div>
    <form data-type><input class="input" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de" placeholder="${t('type_ph')}"></form>${helpButton()}${ruleHelp(topic)}`, answer: (e) => e.drill.de },
  turn: { title: 'ex_turn', html: ({ drill: d, topic }) => `<div class="card"><p class="gap-line">${esc(d.given)}</p></div><p class="drill-task">${bold(d.task)}</p>
    <form data-type><textarea class="input" rows="2" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" lang="de" placeholder="${t('type_ph')}"></textarea></form>${helpButton()}${ruleHelp(topic)}`, answer: (e) => e.drill.de },
  own: { title: 'ex_own', html: ({ drill: d, topic }) => `<p class="drill-task" data-task>${bold(d.task)}</p><textarea class="input" rows="3" lang="de" autocapitalize="sentences" spellcheck="false" data-own></textarea><div data-model></div>${ruleHelp(topic)}` },
  question: { title: 'ex_question', html: (e) => `<h2 class="q-text">${esc(e.q)}</h2>${optionList(e.options)}`, answer: (e) => e.options[e.answer] },
};
const passive = (type) => ['intro', 'rule', 'dialog', 'story', 'guess', 'make', 'own', ...SCENE_PASSIVE, ...LISTEN_PASSIVE, ...SPEAK_PASSIVE, ...LIVE_PASSIVE].includes(type);
const scored = (e) => (e.type === 'story' ? taskCount(e.scene) : passive(e.type) || e.fresh ? 0 : 1);

// ---------- frame ----------
export function mountPlayer(root, unitId, stepKey) {
  if (unitId === 'review') {
    const queue = reviewQueue();
    start(root, { queue, unit: null, step: null, round: 'review' });
    return;
  }
  if (unitId === 'mistakes') { start(root, { queue: mistakeQueue(), unit: null, step: null, round: 'mistakes' }); return; }
  if (unitId === 'words') { const queue = buildRound({ audio: hasGermanVoice() }); start(root, { queue, unit: null, step: null, round: 'words', before: stagesOf(queue), marks: [], combo: 0, best: 0 }); return; }
  const unit = unitById(unitId);
  const step = unit?.steps.find((s) => s.key === stepKey);
  if (!step || stepState(unit, step) === 'locked') { setTimeout(() => replacePage(backTo())); return; }
  const id = `${unit.id}/${step.key}`; const saved = loadLesson(id);
  const old = saved?.queue.every((e) => e.type === 'story' || SCREENS[e.type]) ? saved : null; // an update may have dropped a kind of exercise
  const fresh = () => start(root, { queue: exercisesFor(unit, step), unit, step });
  if (old) askWhere(root, unit, id, { resume: () => start(root, { queue: old.queue, unit, step }, old), fresh }); else fresh();
}
// The lesson was left in the middle before: go on there, or begin again?
function askWhere(root, unit, id, { resume, fresh }) {
  const share = Math.round(pausedAt(id).share * 100);
  root.innerHTML = `<div class="player lv-${unit.lvl}"><div class="player-top"><button class="icon-btn" data-back-to="${home()}" aria-label="${t('leave')}">${icon('x')}</button><div class="bar"><i style="width:${share}%"></i></div>${langButton()}</div>
    <div class="stage"><div class="finish fade-in">${couple('happy')}<h1>${t('where_q')}</h1><p>${t('where_done').replace('{n}', share)}</p></div></div>
    <div class="player-foot"><button class="btn game block" data-resume>${t('where_resume')}</button><button class="btn ghost block" style="margin-top:10px" data-fresh>${t('where_fresh')}</button></div></div>`;
  root.querySelector('[data-resume]').onclick = resume;
  root.querySelector('[data-fresh]').onclick = () => { dropLesson(id); fresh(); };
}
// Writes down where the learner is. `at` is the exercise that comes next: after an answer that is the one behind it.
function keepLesson(at = run.at) {
  if (!run.step || (at === 0 && !run.scene?.part && !run.scene?.at)) return; // nothing done yet
  const story = run.queue[0].type === 'story';
  const share = at > 0 ? shareAt(at) : story ? run.scene.share * SCENE_SHARE : 0;
  const { queue, base, wrong, firstTry, skipped, asked, scene } = run;
  run.kept = saveLesson(`${run.unit.id}/${run.step.key}`, share, { queue, at, base, wrong, firstTry, skipped, asked, scene: at ? null : scene });
}
export function unmountPlayer() { leaveScene(); stopListening(); useGlosses(null); run = null; }

function start(root, setup, old = null) {
  useGlosses(setup.step?.kind === 'live' ? 'talks' : setup.unit?.id);
  run = { ...setup, root, at: 0, base: setup.queue.length, wrong: 0, firstTry: 0, skipped: 0, asked: setup.queue.reduce((n, e) => n + scored(e), 0) };
  if (old) Object.assign(run, { at: old.at, base: old.base, wrong: old.wrong, firstTry: old.firstTry, skipped: old.skipped || 0, asked: old.asked, scene: old.scene, kept: true });
  if (!run.queue.length) {
    root.innerHTML = `<div class="player"><div class="finish"><div class="finish-mark">${icon('check')}</div><h1>${t('no_due')}</h1></div><div class="player-foot"><button class="btn game block" data-back-to="${home()}">${t('go_back')}</button></div></div>`;
    return;
  }
  root.innerHTML = `<div class="player lv-${run.unit?.lvl || gameLevel()}">
    <div class="player-top"><button class="icon-btn" data-quit aria-label="${t('leave')}">${icon('x')}</button>${run.marks ? '<div class="segs" data-segs></div><span class="combo" data-combo></span>' : '<div class="bar"><i></i></div>'}${speedBtn()}${langButton()}</div>
    <div class="stage" data-stage></div>
    <div class="player-foot" data-foot></div></div>`;
  // No question: a lesson goes on where it was left, and in reviews and word rounds every answer already counts.
  root.querySelector('[data-quit]').onclick = () => { if (run.kept) toast(t('lesson_kept')); goBackTo(home()); };
  show();
}
const $ = (sel) => run.root.querySelector(sel);
const $$ = (sel) => [...run.root.querySelectorAll(sel)];

function foot(label, onClick, { disabled = false, extra = '', cls = '', hide = false, about = {} } = {}) {
  const el = $('[data-foot]');
  if (hide) { el.innerHTML = ''; el.className = 'player-foot idle'; return null; }
  el.className = `player-foot ${cls}`;
  el.innerHTML = `<div data-extra>${extra}</div><button class="btn game block" data-go ${disabled ? 'disabled' : ''}>${label}</button>`;
  el.querySelector('[data-go]').onclick = onClick;
  if (cls === 'ok' || cls === 'bad') {
    $('.on-look')?.remove();
    comment(el.querySelector('[data-extra]'), cls === 'ok', answerTip(cls === 'ok', run.unit?.id, about)); // the couple says why, or something worth knowing
    if (cls === 'ok') confetti(16, 0.7);
  }
  return el.querySelector('[data-go]');
}

// Now and then the couple has a tip while the learner is thinking, if there is room for it.
function lookOn(e) {
  if (!run.unit || e.type === 'story' || passive(e.type) || FLIP_SCREENS[e.type] || run.at % 3 !== 1) return;
  const stage = $('[data-stage]');
  if (window.innerHeight - stage.firstElementChild.getBoundingClientRect().bottom - $('[data-foot]').offsetHeight > 170) aside(stage, run.unit.id);
}

function show() {
  stop(); closeGloss();
  if (run.at >= run.queue.length) { finish(); return; }
  keepLesson();
  const e = run.queue[run.at];
  if (e.type === 'story') { showScene(e.scene); return; }
  const screen = SCREENS[e.type];
  setBar(shareAt(run.at));
  $('[data-stage]').innerHTML = `<div class="fade-in">${screen.title === '' ? '' : `<div class="ex-title">${t(e.rule ? 'rule_again' : e.say ? 'ex_say' : e.warm ? 'story_warm' : e.type === 'intro' ? X.newLabel(e.w.head) : screen.title)}</div>`}${screen.html(e)}</div>`;
  window.scrollTo(0, 0);
  if (e.type === 'dialog') playDialog(e.dialog);
  else if (SCENE_SCREENS[e.type]) bindSceneScreen(e, { stage: $('[data-stage]'), foot, next, answered });
  else if (LISTEN_SCREENS[e.type]) bindListenScreen(e, { stage: $('[data-stage]'), foot, next, answered });
  else if (SPEAK_SCREENS[e.type]) bindSpeakScreen(e, { stage: $('[data-stage]'), foot, next, onScore: spokenScore, onSkip: () => { run.skipped++; } });
  else if (LIVE_SCREENS[e.type]) bindLiveScreen(e, { stage: $('[data-stage]'), foot, next, answered, onScore: spokenScore });
  else if (FLIP_SCREENS[e.type]) bindFlip(e, { stage: $('[data-stage]'), foot, footer: $('[data-foot]'), next: (ok) => { if (!e.fresh) count(e, ok); else run.marks[run.at] = true; if (!ok) run.queue.push({ ...e, again: true }); next(); } });
  else if (BIND[e.type]) BIND[e.type](e);
  else if (passive(e.type)) foot(t('go_on'), next);
  else bindOptions(e);
  if (run && run.queue[run.at] === e) lookOn(e);
}
const spokenScore = (ok) => { run.asked++; if (ok) run.firstTry++; else run.wrong++; };
function next() { run.at++; show(); }
// A scene takes longer than the test after it, so it fills more than half of the bar.
const SCENE_SHARE = 0.6;
const shareAt = (at) => (run.queue[0].type === 'story' ? SCENE_SHARE + (1 - SCENE_SHARE) * ((at - 1) / (run.queue.length - 1)) : at / run.queue.length);
const setBar = (share) => { if (run.marks) drawSegments(); else $('.bar > i').style.width = `${share * 100}%`; };
// A word round shows one mark per card, and how many answers in a row were right.
function drawSegments() {
  $('[data-segs]').innerHTML = run.queue.map((_, i) => `<i class="${i < run.at ? (run.marks[i] ? 'ok' : 'bad') : i === run.at ? 'now' : ''}"></i>`).join('');
  $('[data-combo]').innerHTML = run.combo > 1 ? `${icon('flame')} ${run.combo}` : '';
}
function count(e, ok) {
  if (!e.again) { if (ok) run.firstTry++; else run.wrong++; }
  if (!run.marks) return;
  run.marks[run.at] = ok;
  run.combo = ok ? run.combo + 1 : 0;
  run.best = Math.max(run.best, run.combo);
  drawSegments();
}

function showScene(scene) {
  playScene({
    stage: $('[data-stage]'), foot, scene, words: run.unit.words, unit: run.unit.id,
    from: run.scene,
    onProgress: (share) => setBar(share * SCENE_SHARE),
    onPlace: (place) => { run.scene = place; keepLesson(); },
    onScore: (ok) => { if (ok) run.firstTry++; else run.wrong++; },
    onMiss: (w) => { if (!run.queue.some((e) => e.again && e.w === w)) run.queue.push({ ...X.recall(w), again: true }); },
    onDone: () => {
      keepLesson(1);
      $('[data-stage]').innerHTML = `<div class="finish fade-in">${couple('happy')}<h1>${t('test_title')}</h1><p>${t('test_info')}</p></div>`;
      window.scrollTo(0, 0);
      foot(t('start'), next);
    },
  });
}

// ---------- answers ----------
// Keeps the mistake notebook up to date. The repeat at the end of a lesson does not count as solved.
function remember(e, ok, typed) {
  if (e.again) return;
  if (e.type === 'build') { if (ok) wentRight(`s:${e.de}`); else wrongSentence([e.de, e.bn, e.en], typed); }
  else if (e.drill) {
    const topic = e.topic?.id || e.topicId || e.review.split(':')[2];
    if (ok) wentRight(`g:${topic}:${e.drill.de}`); else wrongDrill(topic, e.drill, typed);
  } else if (e.w?.card) { if (ok) wentRight(e.w.card); else wrongWord(e.w.card); }
}

function answered(e, ok, { note = '', heading = '', answer: given = '', typed = '', picked = null, helped = false } = {}) {
  $('[data-stage]').classList.add('locked');
  const known = ok && !helped;
  count(e, known);
  remember(e, known, helped ? '' : typed);
  if (e.review && !(e.again && ok)) review(e.review, known ? 2 : 0);
  // What was heard wrong twice is left for another day; everything else returns until it is right.
  // A conversation goes on.
  if ((!ok || (helped && !e.again)) && !['boss', 'live'].includes(run.step?.kind) && !(e.again && LISTEN_SCREENS[e.type])) run.queue.push({ ...e, again: true });
  keepLesson(run.at + 1);
  const answer = given || SCREENS[e.type].answer?.(e) || '';
  const spoken = e.spoken ? e.spoken : e.type === 'build' ? e.de : e.drill ? e.drill.de : e.gap ? e.w.ex[0] : e.w?.head;
  const why = e.drill ? `<div class="verdict-why">${bold(e.drill.meaning)}</div>` : ''; // the reason itself is told by the couple
  // Only sentences the learner put together are explained as wrong; elsewhere the structure is extra.
  const built = e.type === 'build' || e.type === 'turn';
  const explain = spoken && whyOf(spoken) ? whyButton(spoken, { given: ok || !built ? '' : typed, wrong: !ok && built }) : '';
  const showAnswer = !ok || e.drill || e.type === 'question' || e.type === 'cloze' || e.type === 'type' || e.type === 'listen' || e.type === 'hearline' || e.type === 'written' || note;
  const extra = `<div class="verdict"><b>${ok ? PRAISE[Math.floor(Math.random() * PRAISE.length)] : heading || t('not_quite')}</b>${spoken ? say(spoken) : ''}</div>
    ${showAnswer ? `<div class="verdict-answer">${note ? `${note} ` : ''}${esc(answer)}</div>` : ''}${helped ? `<div class="verdict-answer small">${t('help_back')}</div>` : ''}${ok && e.say ? `<div class="verdict-answer">${t('say_aloud')}</div>` : ''}${why}${explain}`;
  foot(t('go_on'), () => { $('[data-stage]').classList.remove('locked'); next(); }, { extra, cls: ok ? 'ok' : 'bad', about: { why: reason(e), w: e.w, picked, article: e.type === 'article', de: e.type === 'build' || e.type === 'turn' ? e.de : '', typed } }).focus({ preventScroll: true });
}

// A reason that was written for this very exercise.
const reason = (e) => { const x = e.drill ? e.drill.why : e.tip || (e.type === 'question' && e.explain); return x || ''; };

function bindOptions(e) {
  $('[data-foot]').innerHTML = ''; $('[data-foot]').className = 'player-foot idle';
  const correct = e.type === 'question' ? e.answer : e.options.indexOf(e.w);
  $$('[data-pick]').forEach((b) => { b.onclick = () => {
    const i = +b.dataset.pick;
    $$('[data-pick]')[correct].classList.add('correct');
    if (i !== correct) b.classList.add('wrong');
    answered(e, i === correct, { picked: e.options[i]?.head ? e.options[i] : null });
  }; });
}
// What has to be typed, and answers of the same kind to choose from when the learner needs help.
const typedAnswer = (e) => (e.drill ? e.drill.answers[0] : e.type === 'recall' ? e.w.head : e.gap.form);
function typedPool(e) {
  if (e.drill) return drillsOf(e.topic?.id || e.topicId || e.review?.split(':')[2]).filter((d) => d.kind === e.drill.kind).flatMap((d) => d.answers);
  const words = [...(run.unit?.words || []), ...WORDS.filter((w) => w.lvl === (run.unit?.lvl || gameLevel())).map((w) => ({ ...w, head: w.de }))].filter((w) => w.t === e.w.t && !X.isPhrase(w.head));
  return X.shuffle(words).slice(0, 40).map((w) => (e.type === 'recall' ? w.head : X.bare(w.head)));
}
const BIND = {
  guess(e) {
    foot('', null, { hide: true });
    $$('[data-pick]').forEach((b) => { b.onclick = () => {
      const right = e.options.indexOf(e.w); const ok = +b.dataset.pick === right;
      $$('[data-pick]')[right].classList.add('correct');
      if (!ok) b.classList.add('wrong');
      $('[data-stage]').classList.add('locked');
      foot(t('go_on'), () => { $('[data-stage]').classList.remove('locked'); next(); }, { cls: ok ? 'ok' : 'calm', extra: `<div class="verdict"><b>${t(ok ? 'guess_right' : 'guess_wrong')}</b></div>` });
    }; });
  },
  truth(e) {
    foot('', null, { hide: true });
    $$('[data-truth]').forEach((b) => { b.onclick = () => {
      const ok = (b.dataset.truth === '1') === e.right;
      $(`[data-truth="${e.right ? 1 : 0}"]`).classList.add('correct');
      if (!ok) b.classList.add('wrong');
      answered(e, ok);
    }; });
  },
  make(e) {
    const input = $('[data-own]'); const must = X.mustUse(e.w);
    const go = foot(t('story_compare'), () => {
      if (must && !X.usesWord(input.value, must)) { $('.use-word').classList.add('missing'); return; }
      input.readOnly = true;
      $('[data-model]').innerHTML = `<div class="story-model"><div class="task-label">${t('story_model')}</div><div class="guess-line"><b>${esc(e.w.ex[0])}</b>${say(e.w.ex[0])}</div><div class="muted">${esc(tr({ bn: e.w.ex[1], en: e.w.ex[2] }))}</div></div>`;
      foot(t('go_on'), next);
    }, { disabled: true });
    input.oninput = () => { go.disabled = input.value.trim().split(/\s+/).length < 3; };
  },
  own({ drill: d }) {
    const input = $('[data-own]');
    const go = foot(t('story_compare'), () => {
      if (!d.pattern.test(input.value)) { $('[data-task]').classList.add('missing'); return; }
      $('[data-task]').classList.remove('missing');
      input.readOnly = true;
      $('[data-model]').innerHTML = `<div class="story-model"><div class="task-label">${t('story_model')}</div><div class="guess-line"><b>${esc(d.model.de)}</b>${say(d.model.de)}</div><div class="muted">${esc(tr(d.model))}</div></div>`;
      foot(t('go_on'), next);
    }, { disabled: true });
    input.oninput = () => { go.disabled = input.value.trim().split(/\s+/).length < 3; };
  },
  fill(e) { return BIND.type(e); },
  turn(e) { return BIND.type(e); },
  recall(e) { return BIND.type(e); },
  article(e) {
    $('[data-foot]').innerHTML = ''; $('[data-foot]').className = 'player-foot idle';
    const right = e.w.head.split(' ')[0];
    $$('[data-article]').forEach((b) => { b.onclick = () => {
      $(`[data-article="${right}"]`).classList.add('correct');
      if (b.dataset.article !== right) b.classList.add('wrong'); // it falls; the right one flies off
      answered(e, b.dataset.article === right);
    }; });
    return true;
  },
  type(e) {
    const form = $('[data-type]'); const input = form.querySelector('input, textarea');
    const submit = () => {
      const got = X.norm(input.value); if (!got) return;
      input.disabled = true;
      const helped = help.used;
      if (e.drill) { const r = checkDrill(input.value, e.drill); answered(e, r.ok, { helped, note: r.typo ? t('small_typo') : '', answer: r.match && e.type === 'turn' ? r.match : '', typed: input.value.trim() }); return; }
      if (e.type === 'recall') { const r = X.checkRecall(input.value, e.w); answered(e, r.ok, { helped, note: r.note && t(r.note) }); return; }
      answered(e, got === X.norm(e.gap.form) || got === X.norm(e.w.head), { helped });
    };
    const right = (x) => (e.drill ? checkDrill(x, e.drill).ok : e.type === 'recall' ? X.checkRecall(x, e.w).ok : X.norm(x) === X.norm(e.gap.form));
    const help = bindHelp($('[data-stage]'), { input, answer: typedAnswer(e), pool: typedPool(e), right, seen: e.type === 'type',
      onShow: () => { input.disabled = true; answered(e, false, { helped: true, heading: t('help_answer') }); } });
    const go = foot(t('check_one'), submit, { disabled: true });
    input.oninput = () => { go.disabled = !input.value.trim(); };
    if (input.tagName === 'TEXTAREA') input.onkeydown = (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); if (!go.disabled) go.click(); } };
    form.onsubmit = (ev) => { ev.preventDefault(); if (!input.disabled) submit(); };
    input.focus();
    return true;
  },
  build(e) {
    const picked = [];
    const slots = $('[data-slots]');
    const go = foot(t('check_one'), () => {
      const got = picked.map((i) => e.tiles[i]);
      const want = X.tokens(e.de);
      const order = checkOrder(e.de, got); const ok = !!order;
      slots.classList.add(ok ? 'correct' : 'wrong');
      answered(e, ok, { heading: got.length === want.length ? t('order_off') : '', note: order === 'also' ? t('also_right') : '', typed: got.join(' ') });
    }, { disabled: true });
    const draw = () => {
      slots.innerHTML = picked.map((i) => `<button class="tile-word" data-slot="${i}">${esc(e.tiles[i])}</button>`).join('');
      $$('[data-tile]').forEach((b) => b.classList.toggle('used', picked.includes(+b.dataset.tile)));
      go.disabled = picked.length !== e.tiles.length;
    };
    $$('[data-tile]').forEach((b) => { b.onclick = () => { const i = +b.dataset.tile; if (!picked.includes(i)) { picked.push(i); draw(); } }; });
    slots.onclick = (ev) => { const b = ev.target.closest('[data-slot]'); if (b) { picked.splice(picked.indexOf(+b.dataset.slot), 1); draw(); } };
    draw();
    return true;
  },
  match(e) {
    $('[data-foot]').innerHTML = ''; $('[data-foot]').className = 'player-foot idle';
    let sel = null; let done = 0; let slips = 0;
    $$('[data-l], [data-r]').forEach((b) => { b.onclick = () => {
      if (b.classList.contains('correct')) return;
      const side = 'l' in b.dataset ? 'l' : 'r';
      if (!sel || sel.side === side) { sel?.b.classList.remove('sel'); sel = { b, side }; b.classList.add('sel'); return; }
      const first = sel.b; sel = null; first.classList.remove('sel');
      if (first.dataset[side === 'l' ? 'r' : 'l'] === b.dataset[side]) {
        [first, b].forEach((x) => x.classList.add('correct'));
        if (++done === e.words.length) { count(e, slips <= 1); keepLesson(run.at + 1); foot(t('go_on'), next, { cls: 'ok', extra: `<div class="verdict"><b>${t('good_job')}</b></div>` }); }
      } else {
        slips++;
        [first, b].forEach((x) => { x.classList.add('wrong'); setTimeout(() => x.classList.remove('wrong'), 500); });
      }
    }; });
    return true;
  },
};

function playDialog(dialog) {
  let i = 0;
  const step = () => {
    const l = dialog.lines[i++];
    $('[data-chat]').insertAdjacentHTML('beforeend', bubble(l));
    $('[data-chat]').lastElementChild.scrollIntoView({ block: 'center', behavior: 'smooth' });
    foot(i < dialog.lines.length ? t('next_line') : t('go_on'), i < dialog.lines.length ? step : next);
  };
  step();
}

// ---------- result ----------
function showRoundResult(xp) {
  drawSegments();
  $('[data-stage]').innerHTML = roundResult({ before: run.before, best: run.best, xp });
  const { root } = run;
  foot(t('round_again'), () => mountPlayer(root, 'words'));
  $('[data-foot]').insertAdjacentHTML('beforeend', `<button class="btn ghost block" style="margin-top:10px" data-back-to="${home()}">${t('round_garden')}</button>`);
}
// Lines that were not spoken cost stars: all skipped is one star, some skipped is two.
const spokenStars = ({ queue, skipped }) => (!skipped ? 3 : skipped >= queue.filter((e) => SPEAK_SCREENS[e.type]).length ? 1 : 2);
function finish() {
  const { unit, step, wrong, firstTry, asked, root } = run;
  const share = asked ? firstTry / asked : 1;
  const boss = step?.kind === 'boss';
  const won = !boss || share >= PASS;
  const stars = boss ? (share === 1 ? 3 : share >= 0.9 ? 2 : 1) : Math.min(starsFor(wrong), spokenStars(run));
  const xp = !won ? 0 : step ? finishStep(unit, step, { stars, firstTry }) : finishReview(firstTry);
  if (step) dropLesson(`${unit.id}/${step.key}`);
  if (run.round) planDone(run.round);
  if (run.marks) { showRoundResult(xp); return; }
  root.querySelector('.bar > i').style.width = '100%';
  $('[data-stage]').innerHTML = `<div class="finish fade-in">
    <h1>${boss ? t(won ? 'boss_won' : 'boss_lost') : t('lesson_done')}</h1>
    ${won ? `<button class="chest" data-chest aria-label="${t('chest')}">${RAYS}${CHEST}${(step ? [1, 2, 3] : [1]).map((i) => `<span class="chest-star ${!step || i <= stars ? '' : 'off'}" style="--n:${step ? i - 2 : 0}">${STAR}</span>`).join('')}<b class="chest-hint">${t('chest')}</b></button>` : `<div class="couple-box"><div class="couple-talk"></div>${couple('oops')}</div>`}
    <div class="finish-stats">${step?.kind === 'say' ? (asked ? `<div><b>${firstTry}/${asked}</b><span>${t('say_clear')}</span></div>` : '') : `<div><b>${Math.round(share * 100)}%</b><span>${t('first_try')}</span></div>`}<div><b>+${xp}</b><span>XP</span></div><div><b>${store.streakNow()}</b><span>${t('streak')}</span></div></div>
    ${won && step ? levelLine(unit.lvl) : ''}
    ${won && step?.words ? `<div class="finish-words"><b>${t('back_tomorrow')}</b><div>${step.words.map((w) => `<span>${esc(w.head)}</span>`).join('')}</div></div>` : ''}</div>`;
  if (won) {
    foot(t('go_on'), () => goBackTo(home()));
    $('[data-chest]').onclick = (ev) => { if (ev.currentTarget.classList.contains('opened')) return; ev.currentTarget.classList.add('opened'); confetti(50, 0.35); setTimeout(() => confetti(30, 0.35), 350); };
  } else {
    foot(t('try_again'), () => { const { root: r, unit: u, step: s } = run; mountPlayer(r, u.id, s.key); });
    $('[data-foot]').insertAdjacentHTML('beforeend', `<button class="btn ghost block" style="margin-top:10px" data-back-to="${home()}">${t('go_back')}</button>`);
  }
}

// With the keyboard of a computer: Enter presses the big button, the arrows turn a flip card away. Called once when the app starts.
export function listenForKeys() {
  document.addEventListener('keydown', (ev) => {
    if (!run || ev.repeat || ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey || document.querySelector('.sheet')) return;
    const foot = run.root.querySelector('[data-foot]'); const el = ev.target.closest?.('a, button, input, textarea, summary');
    const answeredNow = /\b(ok|bad|calm)\b/.test(foot?.className);
    if (el && !(answeredNow && el.matches('.opt, .balloon, .tile-word'))) return; // it does something of its own
    const button = foot?.querySelector({ Enter: '[data-go]', ArrowLeft: '[data-no]', ArrowRight: '[data-yes]' }[ev.key] || '[data-none]');
    if (!button || button.disabled) return;
    ev.preventDefault(); button.click();
  });
}
