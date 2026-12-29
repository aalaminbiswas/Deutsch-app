// Entry point: picks the screen for the address, draws it and passes clicks on.
import { store } from './store.js';
import { myLevel } from './my-level.js';
import { t, lang, forgetTexts, translateTexts } from './i18n.js';
import { stop, speed, nextSpeed } from './tts.js';
import { playOn } from './play-button.js';
import { migrateProgress } from './migrate.js';
import { toast, notFound, setBackTo, langButton } from './ui.js';
import { clickGerman } from './german.js';
import { listenForTaps } from './game/gloss.js';
import { listenForWhy } from './game/why.js';
import { viewPath, bindPath, showCurrent, viewUnit } from './game/path-view.js';
import { catchUpGrammar } from './game/progress.js';
import { textReady, loadText } from './game/story-text.js';
import { mountPlayer, unmountPlayer, listenForKeys } from './game/player.js';
import { viewLibrary, viewLevel, viewSection, viewItem, bindItem, clickLibrary } from './screens/library.js';
import { viewExam, bindExam, clickExam, stopTimer, leaveExam } from './screens/exam.js';
import { discardRecording } from './game/recorder.js';
import { stopListening } from './speech.js';
import { viewDaily, viewGarden, viewOwn, bindOwn, viewWord, clickDaily } from './screens/daily.js';
import { viewVerbs, viewVerb, bindVerbs } from './screens/verbs.js';
import { viewSearch, bindSearch, resetSearch } from './screens/search.js';
import { viewSettings, bindSettings, clickSettings, changeSettings, applyTheme } from './screens/settings.js';
import { viewMistakes, viewRules, viewRule, clickMistakes } from './screens/mistakes.js';
import { viewToday, clickToday } from './screens/today.js';
import { wake } from './couple.js';
import { viewExamHome, clickExamHome } from './screens/exam-home.js';
import { viewMore } from './screens/more.js';
import { viewTalks } from './screens/talks.js';
import { viewSounds, viewSound, bindSound } from './screens/sounds.js';
import { viewReport } from './screens/report.js';
import { viewHowto, bindHowto, clickHowto } from './screens/howto.js';
import { viewCheats, viewCheat, bindCheat } from './screens/cheats.js';
import { keepQuiz } from './screens/quiz.js';
import { viewTest, bindTest } from './screens/big-test.js';
import { viewInfoList, viewInfo } from './screens/info.js';
import { follow, goBackTo, replacePage, canGoBack } from './trail.js';
import { watchKeyboard } from './typing.js';
import { clickLevel, lockedLevel, sayChanged, tellOffline, viewLocked } from './switch-level.js';

const app = document.getElementById('app');

// ---------- router ----------
const TABS = { '': 1, path: 1, library: 1, daily: 1, pruefung: 1, more: 1 }; // no back button here
// One level of the Levelwelt. A1 has cheat sheets only.
function viewInLevel(lvl, sec, id, test) {
  if (id) return test === 'test' ? viewTest(id) : viewItem(lvl, sec, id);
  if (sec === 'cheats' || (lvl === 'a1' && !sec)) return viewCheats(lvl);
  return sec ? viewSection(lvl, sec) : viewLevel(lvl);
}
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return p; } });
  const [a, b, c, d, e] = parts;
  if (a !== 'exam') { stopTimer(); }
  let html, nav = 'more';
  const locked = lockedLevel(parts);
  if (locked) { html = viewLocked(locked, a === 'locked' ? `#/${c || ''}` : ''); nav = { unit: 'path', play: 'path', exam: 'exam', pruefung: 'exam', report: 'more' }[a] || (a === 'locked' && { path: 'path', pruefung: 'exam', talks: 'more' }[c]) || 'library'; }
  else if (!a) { html = viewToday(); nav = 'today'; }
  else if (a === 'path') { html = viewPath(); nav = 'path'; }
  else if (a === 'unit') { html = viewUnit(b); nav = 'path'; }
  else if (a === 'play') html = '';
  else if (a === 'library') { html = viewLibrary(); nav = 'library'; }
  else if (a === 'pruefung' || (a === 'level' && c === 'exam')) { html = viewExamHome(b); nav = 'exam'; }
  else if (a === 'level') { html = viewInLevel(b, c, d, e); nav = 'library'; }
  else if (a === 'exam') { html = viewExam(b, c); nav = 'exam'; }
  else if (a === 'verbs' && b) html = viewVerb(b);
  else if (a === 'verbs') html = viewVerbs();
  else if (a === 'search') { html = viewSearch(); nav = ''; }
  else if (a === 'daily' && b === 'garden') { html = viewGarden(); nav = 'daily'; }
  else if (a === 'daily' && b === 'own') { html = viewOwn(); nav = 'daily'; }
  else if (a === 'daily' && b === 'word') { html = viewWord(c); nav = 'daily'; }
  else if (a === 'daily' || a === 'flashcards') { html = viewDaily(); nav = 'daily'; } // #/flashcards: old links
  else if (a === 'info' && b) html = viewInfo(b);
  else if (a === 'info') html = viewInfoList();
  else if (a === 'mistakes') { html = viewMistakes(); nav = 'today'; }
  else if (a === 'rules') html = b ? viewRule(b) : viewRules();
  else if (a === 'settings') html = viewSettings();
  else if (a === 'more') html = viewMore();
  else if (a === 'talks') html = viewTalks();
  else if (a === 'sounds') html = b ? viewSound(b) : viewSounds();
  else if (a === 'report') html = viewReport(b);
  else if (a === 'howto') html = viewHowto(b);
  else if (a === 'cheats') { html = c === 'test' ? viewTest(b) : b ? viewCheat(b) : viewLibrary(); nav = 'library'; } // #/cheats: old links
  else html = notFound();
  if (TABS[a || ''] || a === 'talks') setBackTo(a ? `#/${a}` : '#/');
  return { html, nav, parts, locked };
}

const START = 'deutsch-app:heute'; // the last "Heute", shown by index.html while the app is still loading
let shown = location.hash.replace(/^#?\/?/, '') ? null : localStorage.getItem(START);

// These pages use the texts of the stories or the translations of the sentences, which arrive a moment after the app itself.
const WITH_TEXT = ['play', 'level', 'cheats', 'rules', 'mistakes', 'exam'];
function waitForText() {
  app.innerHTML = '<div class="boot"><img src="icons/icon-192.png" alt=""></div>';
  loadText().then(render, () => {
    app.innerHTML = `<div class="card empty"><p>${t('load_failed')}</p><button class="btn primary">${t('try_again')}</button></div>`;
    app.querySelector('button').onclick = render;
  });
}

let day = ''; // when the page was drawn
function render() {
  day = store.today();
  if (!textReady() && WITH_TEXT.includes(location.hash.split('/')[1])) { shown = null; waitForText(); return; }
  stop();
  forgetTexts();
  resetSearch();
  const { html, nav, parts, locked } = route();
  const playing = parts[0] === 'play' && !locked;
  document.body.classList.toggle('playing', playing);
  document.body.dataset.tab = nav;
  document.body.classList.toggle('home', !parts.length); // the picture reaches under the top bar
  unmountPlayer();
  if (html !== shown || playing) app.innerHTML = html; // already on the screen: no need to draw it twice
  shown = null;
  if (!parts.length) { try { localStorage.setItem(START, html); } catch { /* full: the start is only a little slower */ } }
  if (playing) mountPlayer(app, parts[1], parts[2]);
  document.querySelectorAll('.bottomnav a').forEach((el) => el.classList.toggle('active', el.dataset.nav === nav));
  document.getElementById('backBtn').hidden = parts.length < 2 && !!TABS[parts[0] || ''];
  drawLang();
  if (locked) wake(app); else afterRender(parts);
}

// The same language everywhere. In the middle of a task only the texts change: nothing that was answered or written is lost.
const drawLang = () => document.querySelectorAll('[data-lang]').forEach((b) => { b.outerHTML = langButton(); });
const inTask = () => /^#\/play\/|\/test$/.test(location.hash) || app.querySelector('textarea[readonly]');
function setLang(to) {
  store.setting('lang', to);
  if (!inTask()) { keepQuiz(); render(); return; }
  drawLang(); translateTexts(app);
  app.querySelectorAll('[data-lang-to]').forEach((b) => b.classList.toggle('on', b.dataset.langTo === to));
}

function afterRender(parts) {
  const [a, b, c, d, e] = parts;
  if (a === 'path') bindPath(app, render);
  if (a === 'cheats' && c === 'test') bindTest(app, b, `#/cheats/${b}`);
  else if (a === 'cheats' && b) bindCheat(app, b, render);
  if (a === 'level' && e === 'test') bindTest(app, d, `#/level/${b}/${c}/${d}`);
  else if (a === 'level' && d) bindItem(app, parts, render);
  if (a === 'sounds' && b) bindSound(app, b);
  if (a === 'exam') bindExam(parts, render);
  if (a === 'search') bindSearch(app);
  if (a === 'howto') bindHowto();
  if (a === 'settings') bindSettings();
  if (a === 'verbs' && !b) bindVerbs(app);
  if (a === 'daily' && b === 'own') bindOwn(app, render);
  wake(app);
  app.querySelectorAll('[data-sent]').forEach((ta) => { ta.oninput = () => localStorage.setItem('sent:' + ta.dataset.sent, ta.value); });
}

// ---------- events ----------
const CLICKS = [clickLevel, clickGerman, clickToday, clickLibrary, clickDaily, clickSettings, clickExam, clickExamHome, clickMistakes, clickHowto];
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-speed]')) { nextSpeed(); document.querySelectorAll('[data-speed]').forEach((b) => { b.textContent = `${speed()}×`; }); return; }
  if (e.target.closest('[data-lang]')) { setLang(lang() === 'bn' ? 'en' : 'bn'); return; }
  const back = e.target.closest('[data-back-to]');
  if (back) { goBackTo(back.dataset.backTo); return; }
  const sayBtn = e.target.closest('[data-say]');
  if (sayBtn) { playOn(sayBtn, [{ t: sayBtn.dataset.say, v: sayBtn.dataset.voice }]); return; }
  const linesBtn = e.target.closest('[data-lines]');
  if (linesBtn) { playOn(linesBtn, JSON.parse(linesBtn.dataset.lines).map((x) => ({ t: x }))); return; }
  CLICKS.some((click) => click(e, render));
});
document.addEventListener('change', (e) => changeSettings(e, render));
// Android: a long press on a link or button opens no menu (iPhone: see css/style.css). The right mouse button still works.
document.addEventListener('contextmenu', (e) => { if (e.pointerType !== 'mouse' && e.target.closest?.('a, button')) e.preventDefault(); });
// Lernweg tapped while the map is open: back to the unit the learner is in.
document.querySelector('.bottomnav [data-nav="path"]').onclick = (e) => { if (location.hash === '#/path') { e.preventDefault(); showCurrent(app); } };
document.getElementById('backBtn').onclick = () => (canGoBack() ? history.back() : replacePage('#/'));
document.getElementById('themeBtn').onclick = () => {
  const cur = document.documentElement.dataset.theme; store.setting('theme', cur === 'dark' ? 'light' : 'dark'); applyTheme();
};
window.addEventListener('hashchange', () => { follow(); if (!location.hash.startsWith('#/exam')) leaveExam(); discardRecording(); stopListening(); window.scrollTo(0, 0); render(); });
// The app comes back to the front, maybe on another day, or after something was done in a second window.
// Only the main pages are drawn again: nobody loses a half-done task or a text.
function wakeUp() {
  const news = store.sync();
  if (!news && day === store.today()) return;
  const [a = '', b] = location.hash.replace(/^#\/?/, '').split('/');
  if (b || !(TABS[a] || ['mistakes', 'report'].includes(a))) return;
  if (news && store.get().settings.myLevel !== myLevel) { location.reload(); return; }
  if (news) applyTheme();
  const y = window.scrollY; render(); window.scrollTo(0, y);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wakeUp(); });
window.addEventListener('focus', wakeUp);
window.addEventListener('storage', wakeUp);
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme); // the phone turns dark in the evening
migrateProgress();
localStorage.removeItem('deutsch-app:start'); // the start screen of the design before
catchUpGrammar();
listenForTaps();
listenForKeys();
listenForWhy(setLang);
applyTheme();
follow();
watchKeyboard();
render();
sayChanged();
setTimeout(() => loadText().catch(() => {}), 200); // after the first screen is drawn

// ---------- offline and updates ----------
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  tellOffline().then(() => navigator.serviceWorker.register('sw.js')).then((reg) => {
    if (!navigator.serviceWorker.controller) reg.addEventListener('updatefound', () => {
      reg.installing?.addEventListener('statechange', (ev) => { if (ev.target.state === 'activated') toast(t('offline_ready')); });
    });
    // Check for a new version whenever the app comes back to the foreground.
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
  }).catch(() => {});
  // When a new version takes over, reload once so the update shows: by itself only when the app is put away,
  // because a reload while someone looks at it feels like a slow start (never in the middle of a mock test).
  // Until then a bar offers the update.
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded) return;
    reloaded = true;
    const update = () => { if (document.visibilityState === 'hidden' && !/^#\/(exam|play)/.test(location.hash)) location.reload(); };
    document.addEventListener('visibilitychange', update);
    update();
    document.body.insertAdjacentHTML('beforeend', `<div class="update-bar" role="status"><span>${t('update_ready')}</span><button class="btn primary" data-update>${t('update_now')}</button></div>`);
    document.querySelector('[data-update]').onclick = () => location.reload();
  });
}
