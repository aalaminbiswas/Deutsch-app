// Small HTML helpers shared by all screens.
import { ttsAvailable, speed } from './tts.js';
import { t, lang } from './i18n.js';
import { icon } from './icons.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const md = (s) => esc(s).split(/\n{2,}/).map((p) => `<p>${p.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>')}</p>`).join('');
// One line of text with **bold** parts, without a paragraph around it.
export const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
// Switches the speed of all recordings: 1 → 1.25 → 0.75.
export const speedBtn = () => (ttsAvailable() ? `<button class="speed" data-speed aria-label="${t('speech_rate')}">${speed()}×</button>` : '');
// On every page: the language of the explanations and translations. js/app.js reacts to the tap.
export const langButton = () => `<button class="pill-btn lang-btn" data-lang aria-label="বাংলা / English">${[['bn', 'বাং'], ['en', 'EN']].map(([l, name]) => `<span class="${lang() === l ? 'on' : ''}">${name}</span>`).join('')}</button>`;
export const say = (text) => (ttsAvailable() ? `<button class="say" data-say="${esc(text)}" aria-label="Anhören">${icon('speaker')}</button>` : '');
export const bar = (pct, cls = '') => `<div class="bar ${cls}"><i style="width:${Math.round(pct)}%"></i></div>`;
export const artClass = (w) => { const m = /^(der|die|das)\s/.exec(w); return m ? `art-${m[1]}` : ''; };
export const plainWord = (w) => w.split(',')[0].trim();
export const table = (tb) => (tb ? `<div class="tbl-wrap" style="margin-top:12px"><table class="tbl"><thead><tr>${tb.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${tb.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '');
// Where lessons lead back to: the tab they were opened from.
let back = '#/';
export const backTo = () => back;
export const setBackTo = (hash) => { back = hash; };
export const toast = (msg) => { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 1800); };
export const notFound = () => `<div class="card empty"><div class="big">${icon('help')}</div>404</div>`;
