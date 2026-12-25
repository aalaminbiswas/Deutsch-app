// Settings: language, theme, speech, backup and reset.
import { store } from '../store.js';
import { t, lang } from '../i18n.js';
import { ttsAvailable, hasGermanVoice } from '../tts.js';
import { toast } from '../ui.js';

export function viewSettings() {
  const s = store.get().settings;
  const seg = (name, opts) => `<div class="seg">${opts.map(([v, label]) => `<button data-set="${name}" data-val="${v}" class="${String(s[name]) === String(v) ? 'on' : ''}">${label}</button>`).join('')}</div>`;
  return `<section class="fade-in"><h1>${t('settings')}</h1>
    <div class="card"><label class="lbl">${t('language')}</label>${seg('lang', [['bn', 'বাংলা'], ['en', 'English']])}
      <label class="lbl">${t('theme')}</label>${seg('theme', [['light', t('light')], ['dark', t('dark')], ['auto', t('auto')]])}
      <label class="lbl">${t('speech_rate')}</label>${seg('rate', [[0.7, '0.7×'], [0.9, '0.9×'], [1, '1×']])}
      ${ttsAvailable() ? `<div class="btn-row"><button class="btn ghost" data-say="Guten Tag! Ich lerne Deutsch.">🔊 Test</button></div>` : ''}${hasGermanVoice() ? '' : `<p class="muted small" style="margin:10px 0 0">${t('no_voice')}</p>`}</div>
    <div class="section-title"><h2>${t('backup')}</h2></div>
    <div class="card"><p class="muted small">${lang() === 'bn' ? 'তোমার প্রোগ্রেস শুধু এই ফোনে সেভ থাকে। ফোন বদলানোর আগে ব্যাকআপ ফাইল ডাউনলোড করে রাখো।' : 'Your progress is stored only on this device. Download a backup before switching phones.'}</p>
      <div class="btn-row"><button class="btn ghost" data-export>⬇ ${t('export')}</button><label class="btn ghost">⬆ ${t('import')}<input type="file" accept="application/json" data-import hidden></label></div>
      <div class="btn-row"><button class="btn ghost" style="color:var(--bad)" data-reset>${t('reset')}</button></div></div>
    <p class="muted small" style="text-align:center;margin-top:20px">Deutsch A2–B2 · v2.0</p></section>`;
}

export function applyTheme() {
  let th = store.get().settings.theme;
  if (th === 'auto') th = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = th;
  document.querySelector('meta[name=theme-color]').content = th === 'dark' ? '#0f1218' : '#1f2937';
}

export function clickSettings(e, render) {
  const set = e.target.closest('[data-set]');
  if (set) {
    const k = set.dataset.set; const v = k === 'rate' ? +set.dataset.val : set.dataset.val;
    store.setting(k, v); if (k === 'theme') applyTheme(); render(); return true;
  }
  if (e.target.closest('[data-export]')) {
    const blob = new Blob([store.exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `deutsch-backup-${store.today()}.json`; a.click();
    return true;
  }
  if (!e.target.closest('[data-reset]')) return false;
  if (confirm(t('reset_q'))) { store.reset(); render(); }
  return true;
}
export function changeSettings(e, render) {
  const file = e.target.matches('[data-import]') && e.target.files[0];
  if (!file) return;
  file.text().then((txt) => { try { store.importJSON(txt); applyTheme(); toast('✓'); render(); } catch { toast('✗ Datei ungültig'); } });
}
