// Entry point: picks the screen for the address, draws it and passes clicks on.
import { store } from './store.js';
import { t, lang } from './i18n.js';
import { speak, stop, speed, nextSpeed } from './tts.js';
import { migrateProgress } from './migrate.js';
import { toast, notFound, setBackTo } from './ui.js';
import { listenForTaps } from './game/gloss.js';
import { listenForWhy } from './game/why.js';
import { viewPath, bindPath, viewUnit } from './game/path-view.js';
import { catchUpGrammar } from './game/progress.js';
import { mountPlayer, unmountPlayer } from './game/player.js';
import { viewLibrary, viewLevel, viewSection, viewItem, bindItem, clickLibrary } from './screens/library.js';
import { viewExam, bindExam, clickExam, stopTimer, leaveExam } from './screens/exam.js';
import { discardRecording } from './game/recorder.js';
import { stopListening } from './speech.js';
import { viewDaily, viewGarden, viewOwn, bindOwn, viewWord, clickDaily } from './screens/daily.js';
import { viewVerbs, viewVerb, bindVerbs } from './screens/verbs.js';
import { viewSearch, bindSearch, resetSearch } from './screens/search.js';
import { viewSettings, bindSettings, clickSettings, changeSettings, applyTheme } from './screens/settings.js';
import { viewMistakes, viewRules, viewRule, clickMistakes } from './screens/mistakes.js';
import { viewToday } from './screens/today.js';
import { viewExamHome, clickExamHome } from './screens/exam-home.js';
import { viewMore } from './screens/more.js';
import { viewTalks } from './screens/talks.js';
import { viewReport } from './screens/report.js';
import { viewHowto, bindHowto, clickHowto } from './screens/howto.js';
import { viewCheats, viewCheat, bindCheat, clickCheats } from './screens/cheats.js';
import { viewTest, bindTest } from './screens/big-test.js';
import { viewInfoList, viewInfo } from './screens/info.js';

const app = document.getElementById('app');

// ---------- router ----------
const TABS = { '': 1, path: 1, daily: 1, pruefung: 1, more: 1 }; // no back button here
function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return p; } });
  const [a, b, c, d, e] = parts;
  if (a !== 'exam') { stopTimer(); }
  let html, nav = 'more';
  if (!a) { html = viewToday(); nav = 'today'; }
  else if (a === 'path') { html = viewPath(); nav = 'path'; }
  else if (a === 'unit') { html = viewUnit(b); nav = 'path'; }
  else if (a === 'play') html = '';
  else if (a === 'library') html = viewLibrary();
  else if (a === 'pruefung' || (a === 'level' && c === 'exam')) { html = viewExamHome(b); nav = 'exam'; }
  else if (a === 'level' && d) html = e === 'test' ? viewTest(d) : viewItem(b, c, d);
  else if (a === 'level' && c) html = viewSection(b, c);
  else if (a === 'level') html = viewLevel(b);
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
  else if (a === 'report') html = viewReport(b);
  else if (a === 'howto') html = viewHowto(b);
  else if (a === 'cheats') html = c === 'test' ? viewTest(b) : b ? viewCheat(b) : viewCheats();
  else html = notFound();
  if (TABS[a || ''] || a === 'talks') setBackTo(a ? `#/${a}` : '#/');
  return { html, nav, parts };
}

const START = 'deutsch-app:start'; // the last "Heute", shown by index.html while the app is still loading
let shown = location.hash.replace(/^#?\/?/, '') ? null : localStorage.getItem(START);

function render() {
  stop();
  resetSearch();
  const { html, nav, parts } = route();
  const playing = parts[0] === 'play';
  document.body.classList.toggle('playing', playing);
  document.body.classList.toggle('home', !parts.length); // the picture of the town reaches under the top bar
  unmountPlayer();
  if (html !== shown || playing) app.innerHTML = html; // already on the screen: no need to draw it twice
  shown = null;
  if (!parts.length) { try { localStorage.setItem(START, html); } catch { /* full: the start is only a little slower */ } }
  if (playing) mountPlayer(app, parts[1], parts[2]);
  document.querySelectorAll('.bottomnav a').forEach((el) => el.classList.toggle('active', el.dataset.nav === nav));
  document.getElementById('backBtn').hidden = parts.length < 2 && !!TABS[parts[0] || ''];
  document.getElementById('langBtn').textContent = lang() === 'bn' ? 'বাং' : 'EN';
  afterRender(parts);
}

function afterRender(parts) {
  const [a, b, c, d, e] = parts;
  if (a === 'path') bindPath(app, render);
  if (a === 'cheats' && c === 'test') bindTest(app, b, `#/cheats/${b}`);
  else if (a === 'cheats' && b) bindCheat(app, b, render);
  if (a === 'level' && e === 'test') bindTest(app, d, `#/level/${b}/${c}/${d}`);
  else if (a === 'level' && d) bindItem(app, parts, render);
  if (a === 'exam') bindExam(parts, render);
  if (a === 'search') bindSearch(app);
  if (a === 'howto') bindHowto();
  if (a === 'settings') bindSettings();
  if (a === 'verbs' && !b) bindVerbs(app);
  if (a === 'daily' && b === 'own') bindOwn(app, render);
  app.querySelectorAll('[data-sent]').forEach((ta) => { ta.oninput = () => localStorage.setItem('sent:' + ta.dataset.sent, ta.value); });
}

// ---------- events ----------
const CLICKS = [clickLibrary, clickDaily, clickSettings, clickExam, clickExamHome, clickMistakes, clickCheats, clickHowto];
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-speed]')) { nextSpeed(); document.querySelectorAll('[data-speed]').forEach((b) => { b.textContent = `${speed()}×`; }); return; }
  const sayBtn = e.target.closest('[data-say]');
  if (sayBtn) { sayBtn.classList.add('playing'); speak(sayBtn.dataset.say, { onend: () => sayBtn.classList.remove('playing') }); return; }
  CLICKS.some((click) => click(e, render));
});
document.addEventListener('change', (e) => changeSettings(e, render));
document.getElementById('backBtn').onclick = () => (history.length > 1 ? history.back() : (location.hash = '#/'));
document.getElementById('langBtn').onclick = () => { store.setting('lang', lang() === 'bn' ? 'en' : 'bn'); render(); };
document.getElementById('themeBtn').onclick = () => {
  const cur = document.documentElement.dataset.theme; store.setting('theme', cur === 'dark' ? 'light' : 'dark'); applyTheme();
  if (document.body.classList.contains('home')) render(); // another picture of the town
};
window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/exam')) leaveExam(); discardRecording(); stopListening(); render(); window.scrollTo(0, 0); });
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
