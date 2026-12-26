// Entry point: picks the screen for the address, draws it and passes clicks on.
import { store } from './store.js';
import { t, lang } from './i18n.js';
import { speak, stop } from './tts.js';
import { migrateProgress } from './migrate.js';
import { toast, notFound } from './ui.js';
import { listenForTaps } from './game/gloss.js';
import { listenForWhy } from './game/why.js';
import { viewPath, bindPath, viewUnit } from './game/path-view.js';
import { catchUpGrammar } from './game/progress.js';
import { mountPlayer, unmountPlayer } from './game/player.js';
import { viewLibrary, viewLevel, viewSection, viewItem, bindItem, clickLibrary } from './screens/library.js';
import { viewExam, bindExam, clickExam, stopTimer, leaveExam } from './screens/exam.js';
import { discardRecording } from './game/recorder.js';
import { viewFlashcards, bindFlashcards, clickFlashcards, leaveFlashcards } from './screens/flashcards.js';
import { viewDaily, viewLearn, viewWord, clickDaily } from './screens/daily.js';
import { viewVerbs, viewVerb, bindVerbs } from './screens/verbs.js';
import { viewSearch, bindSearch, resetSearch } from './screens/search.js';
import { viewSettings, bindSettings, clickSettings, changeSettings, applyTheme } from './screens/settings.js';
import { viewMistakes, viewRules, viewRule, clickMistakes } from './screens/mistakes.js';
import { viewInfoList, viewInfo } from './screens/info.js';

const app = document.getElementById('app');

// ---------- router ----------
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return p; } });
  const [a, b, c, d] = parts;
  if (a !== 'exam') { stopTimer(); }
  let html, nav = 'home';
  if (!a) html = viewPath();
  else if (a === 'unit') html = viewUnit(b);
  else if (a === 'play') html = '';
  else if (a === 'library') { html = viewLibrary(); nav = 'library'; }
  else if (a === 'level' && d) { html = viewItem(b, c, d); nav = 'library'; }
  else if (a === 'level' && c) { html = viewSection(b, c); nav = 'library'; }
  else if (a === 'level') { html = viewLevel(b); nav = 'library'; }
  else if (a === 'exam') { html = viewExam(b, c); nav = 'library'; }
  else if (a === 'flashcards') { html = viewFlashcards(); nav = 'daily'; }
  else if (a === 'verbs' && b) { html = viewVerb(b); nav = 'library'; }
  else if (a === 'verbs') { html = viewVerbs(); nav = 'library'; }
  else if (a === 'search') { html = viewSearch(); nav = 'search'; }
  else if (a === 'daily' && b === 'learn') { html = viewLearn(); nav = 'daily'; }
  else if (a === 'daily' && b === 'word') { html = viewWord(c); nav = 'daily'; }
  else if (a === 'daily') { html = viewDaily(); nav = 'daily'; }
  else if (a === 'info' && b) { html = viewInfo(b); nav = 'library'; }
  else if (a === 'info') { html = viewInfoList(); nav = 'library'; }
  else if (a === 'mistakes') html = viewMistakes();
  else if (a === 'rules') html = b ? viewRule(b) : viewRules();
  else if (a === 'settings') { html = viewSettings(); nav = 'settings'; }
  else html = notFound();
  return { html, nav, parts };
}

function render() {
  stop();
  resetSearch();
  const { html, nav, parts } = route();
  const playing = parts[0] === 'play';
  document.body.classList.toggle('playing', playing);
  unmountPlayer();
  app.innerHTML = html;
  if (playing) mountPlayer(app, parts[1], parts[2]);
  document.querySelectorAll('.bottomnav a').forEach((el) => el.classList.toggle('active', el.dataset.nav === nav));
  document.getElementById('backBtn').hidden = parts.length === 0;
  document.getElementById('langBtn').textContent = lang() === 'bn' ? 'বাং' : 'EN';
  afterRender(parts);
}

function afterRender(parts) {
  const [a, b, , d] = parts;
  if (!a) bindPath(app, render);
  if (a === 'level' && d) bindItem(app, parts, render);
  if (a === 'exam') bindExam(parts, render);
  if (a === 'search') bindSearch(app);
  if (a === 'settings') bindSettings();
  if (a === 'verbs' && !b) bindVerbs(app);
  if (a === 'flashcards') bindFlashcards(app, render);
  app.querySelectorAll('[data-sent]').forEach((ta) => { ta.oninput = () => localStorage.setItem('sent:' + ta.dataset.sent, ta.value); });
}

// ---------- events ----------
const CLICKS = [clickLibrary, clickFlashcards, clickDaily, clickSettings, clickExam, clickMistakes];
document.addEventListener('click', (e) => {
  const sayBtn = e.target.closest('[data-say]');
  if (sayBtn) { sayBtn.classList.add('playing'); speak(sayBtn.dataset.say, { onend: () => sayBtn.classList.remove('playing') }); return; }
  CLICKS.some((click) => click(e, render));
});
document.addEventListener('change', (e) => changeSettings(e, render));
document.getElementById('backBtn').onclick = () => (history.length > 1 ? history.back() : (location.hash = '#/'));
document.getElementById('langBtn').onclick = () => { store.setting('lang', lang() === 'bn' ? 'en' : 'bn'); render(); };
document.getElementById('themeBtn').onclick = () => {
  const cur = document.documentElement.dataset.theme; store.setting('theme', cur === 'dark' ? 'light' : 'dark'); applyTheme();
};
window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/exam')) leaveExam(); leaveFlashcards(); discardRecording(); render(); window.scrollTo(0, 0); });
migrateProgress();
catchUpGrammar();
listenForTaps();
listenForWhy(render);
applyTheme();
render();

// ---------- offline and updates ----------
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    if (!navigator.serviceWorker.controller) reg.addEventListener('updatefound', () => {
      reg.installing?.addEventListener('statechange', (ev) => { if (ev.target.state === 'activated') toast(t('offline_ready')); });
    });
    // Check for a new version whenever the app comes back to the foreground.
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
  }).catch(() => {});
  // When a new version takes over, reload once so the update shows (not in the middle of a mock test).
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded || /^#\/(exam|play)/.test(location.hash)) return;
    reloaded = true; location.reload();
  });
}
