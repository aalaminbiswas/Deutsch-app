// Exam information pages, written as simple Markdown in data/info.js.
import { t, L } from '../i18n.js';
import INFO from '../../data/info.js';
import { esc, notFound } from '../ui.js';
import { icon } from '../icons.js';

const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a class="lnk" href="$2" target="_blank" rel="noopener">$1</a>');
// Small Markdown renderer for info pages: ##, ###, -, 1., | tables |, **bold**, [links](url)
function mdPage(src) {
  const out = []; const lines = src.split('\n'); let i = 0;
  while (i < lines.length) {
    const l = lines[i].trim();
    if (!l) { i++; continue; }
    if (l.startsWith('### ')) { out.push(`<h3>${inline(l.slice(4))}</h3>`); i++; continue; }
    if (l.startsWith('## ')) { out.push(`<h2>${inline(l.slice(3))}</h2>`); i++; continue; }
    if (l.startsWith('|')) {
      const rows = []; while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(lines[i].trim()); i++; }
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const body = rows.filter((r, k) => k !== 1 || !/^\|[\s:|-]+\|$/.test(r));
      out.push(`<div class="tbl-wrap info-tbl"><table class="tbl"><thead><tr>${cells(body[0]).map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.slice(1).map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (/^(- |\d+\. )/.test(l)) {
      const ordered = /^\d+\. /.test(l); const items = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^(- |\d+\. )/, '')); i++; }
      out.push(`<${ordered ? 'ol' : 'ul'} class="info-list">${items.map((x) => `<li>${inline(x)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`);
      continue;
    }
    const para = []; while (i < lines.length && lines[i].trim() && !/^(#|\||- |\d+\. )/.test(lines[i].trim())) { para.push(lines[i].trim()); i++; }
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('');
}

export function viewInfoList() {
  return `<section class="fade-in"><h1>${t('info')}</h1><p class="muted">${t('info_sub')}</p>
    <div class="list">${INFO.map((p) => `<a class="card row" href="#/info/${p.id}"><div class="num">${icon(p.icon || 'info')}</div><div class="grow"><div class="title">${esc(L(p.title))}</div><div class="sub">${esc(p.de)}${p.updated ? ' · ' + esc(p.updated) : ''}</div></div><span class="chev">${icon('chev')}</span></a>`).join('')}</div></section>`;
}
export function viewInfo(id) {
  const p = INFO.find((x) => x.id === id); if (!p) return notFound();
  return `<section class="fade-in lesson info-page"><div class="chips" style="margin-bottom:8px"><span class="chip">${t('info')}</span>${p.updated ? `<span class="chip">${esc(p.updated)}</span>` : ''}</div>
    <h1>${esc(L(p.title))}</h1><div class="card">${mdPage(p.md)}</div></section>`;
}
