// Settings: language, look, day or night, speech, backup and reset.
import { store } from '../store.js';
import { t, lang } from '../i18n.js';
import { ttsAvailable, hasGermanVoice, audioStatus, downloadAudio, AUDIO_MB, SPEEDS } from '../tts.js';
import { toast, bar } from '../ui.js';
import { speechExists } from '../speech.js';
import { speechNote } from '../game/speaking.js';
import { PLAN_MINUTES } from '../game/plan.js';
import { icon } from '../icons.js';
import { myLevel } from '../my-level.js';
import { levelSwitches } from '../switch-level.js';

export function viewSettings() {
  const s = store.get().settings;
  const seg = (name, opts) => `<div class="seg">${opts.map(([v, label]) => `<button data-set="${name}" data-val="${v}" class="${String(s[name]) === String(v) ? 'on' : ''}">${label}</button>`).join('')}</div>`;
  return `<section class="fade-in"><h1>${t('settings')}</h1>
    <div class="card"><label class="lbl">${t('my_level')}</label>${levelSwitches()}<p class="muted small" style="margin:8px 0 0">${t('my_level_note')}</p>
      <label class="lbl">${t('plan_minutes')}</label>${seg('planMinutes', PLAN_MINUTES.map((n) => [n, `${n} ${t('minutes')}`]))}
      <label class="lbl">${t('language')}</label>${seg('lang', [['bn', 'বাংলা'], ['en', 'English']])}
      <label class="lbl">${t('look')}</label>${seg('look', [['game', t('look_game')], ['simple', t('look_simple')]])}<p class="muted small" style="margin:8px 0 0">${t('look_note')}</p>
      <label class="lbl">${t('theme')}</label>${seg('theme', [['light', t('light')], ['dark', t('dark')], ['auto', t('auto')]])}
      <label class="lbl">${t('speech_rate')}</label>${seg('speed', SPEEDS.map((n) => [n, `${n}×`]))}
      <label class="lbl">${t('open_units')}</label>${seg('openUnits', [[true, t('on')], [false, t('off')]])}<p class="muted small" style="margin:8px 0 0">${t('open_units_note')}</p>
      ${speechExists() ? `<label class="lbl">${t('speech_set')}</label>${seg('speech', [[true, t('on')], [false, t('off')]])}` : ''}<p class="muted small" style="margin:8px 0 0">${speechNote()}</p>
      ${ttsAvailable() ? `<div class="btn-row"><button class="btn ghost" data-say="Guten Tag! Ich lerne Deutsch.">${icon('speaker')} Test</button></div>` : ''}${hasGermanVoice() ? '' : `<p class="muted small" style="margin:10px 0 0">${t('no_voice')}</p>`}</div>
    ${AUDIO_MB ? `<div class="section-title"><h2>${t('audio_title')}</h2></div>
    <div class="card"><p class="muted small">${t('audio_note').replace('{mb}', AUDIO_MB)}</p><div data-audio-box></div></div>` : ''}
    <div class="section-title"><h2>${t('backup')}</h2></div>
    <div class="card"><p class="muted small">${lang() === 'bn' ? 'তোমার প্রোগ্রেস শুধু এই ফোনে সেভ থাকে। ফোন বদলানোর আগে ব্যাকআপ ফাইল ডাউনলোড করে রাখো।' : 'Your progress is stored only on this device. Download a backup before switching phones.'}</p>
      <div class="btn-row"><button class="btn ghost" data-export>⬇ ${t('export')}</button><label class="btn ghost">⬆ ${t('import')}<input type="file" accept=".json,application/json,application/octet-stream,text/plain" data-import hidden></label></div>
      <div class="btn-row"><button class="btn ghost" style="color:var(--bad)" data-reset>${t('reset')}</button></div></div>
    <p class="muted small" style="text-align:center;margin-top:20px">Deutsch A2–B2 · v2.0</p></section>`;
}

// The download goes on while the learner uses other screens; the box shows it when they come back.
let progress = null; // [saved, total] while downloading
function drawAudio(state, failed = false) {
  const box = document.querySelector('[data-audio-box]'); if (!box) return;
  const [saved, total] = state;
  box.innerHTML = saved >= total ? `<b>${icon('check')} ${t('audio_done')}</b>`
    : `${bar((saved / total) * 100)}<p class="muted small" style="margin:8px 0">${failed ? t('audio_fail') : `${saved} / ${total}`}</p>${progress ? '' : `<button class="btn ghost block" data-audio-get>⬇ ${t('audio_get')}</button>`}`;
}
export async function bindSettings() {
  if (progress) { drawAudio(progress); return; }
  const { saved, total } = await audioStatus();
  drawAudio(progress || [saved, total]);
}
async function getAudio() {
  if (progress) return;
  const { saved, total } = await audioStatus();
  progress = [saved, total]; drawAudio(progress);
  let last = progress; let failed = false;
  try { await downloadAudio((n, all) => { last = progress = [n, all]; if (n % 10 === 0) drawAudio(progress); }); } catch { failed = true; }
  progress = null; drawAudio(last, failed);
}

export function applyTheme() {
  let th = store.get().settings.theme;
  if (th === 'auto') th = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  Object.assign(document.documentElement.dataset, { theme: th, look: store.get().settings.look });
}

// A backup or a reset can bring another level (js/my-level.js), which is loaded at the start of the app.
const restart = (render) => { if (store.get().settings.myLevel === myLevel) render(); else location.reload(); };

export function clickSettings(e, render) {
  const set = e.target.closest('[data-set]');
  if (set) {
    const k = set.dataset.set; const v = ['speed', 'planMinutes'].includes(k) ? +set.dataset.val : ['openUnits', 'speech'].includes(k) ? set.dataset.val === 'true' : set.dataset.val;
    store.setting(k, v); if (k === 'theme' || k === 'look') applyTheme();
    if (k === 'look') localStorage.removeItem('deutsch-app:heute'); // the saved "Heute" has the other look
    render(); return true;
  }
  if (e.target.closest('[data-audio-get]')) { getAudio(); return true; }
  if (e.target.closest('[data-export]')) {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `deutsch-backup-${store.today()}.json`; a.click();
    return true;
  }
  if (!e.target.closest('[data-reset]')) return false;
  if (confirm(t('reset_q'))) { store.reset(); localStorage.removeItem('deutsch-app:heute'); restart(render); }
  return true;
}
export function changeSettings(e, render) {
  const file = e.target.matches('[data-import]') && e.target.files[0];
  if (!file) return;
  e.target.value = ''; // so that the same file can be chosen again
  file.text().then((txt) => { try { store.importJSON(txt); applyTheme(); toast('✓'); restart(render); } catch { toast('Datei ungültig'); } });
}
