// Search over all content.
import { t, L, lang } from '../i18n.js';
import { LEVELS } from '../../data/levels.js';
import VERBS from '../../data/words/verbs.js';
import CHEATS from '../../data/cheats/index.js';
import INFO from '../../data/info.js';
import { WORDS } from '../../data/words/index.js';
import { esc } from '../ui.js';
import { meaning } from './word.js';
import { icon } from '../icons.js';
import { isOpen } from '../my-level.js';

let searchIndex = null;
function buildIndex() {
  const idx = [];
  CHEATS.forEach((c) => idx.push({ k: `${c.de} ${c.forms} ${c.title.bn} ${c.title.en} ${c.tables.flatMap((tb) => tb.rows.flat()).join(' ')}`, title: c.de, sub: `${c.lvl.toUpperCase()} · ${t('cheats')} · ${L(c.title)}`, href: `#/cheats/${c.id}` }));
  LEVELS.forEach((lv) => {
    const d = lv.data;
    d.grammar.forEach((g) => idx.push({ k: `${g.de} ${g.title.en} ${g.title.bn}`, title: g.de, sub: `${lv.name} · ${t('grammar')}`, href: `#/level/${lv.id}/grammar/${g.id}` }));
    d.vocab.forEach((th) => th.words.forEach((w) => idx.push({ k: w.join(' '), title: w[0], sub: `${lv.name} · ${lang() === 'bn' ? w[2] : w[1]}`, href: `#/level/${lv.id}/vocab/${th.id}` })));
    d.reading.forEach((r) => idx.push({ k: `${r.de} ${r.text}`, title: r.de, sub: `${lv.name} · ${t('reading')}`, href: `#/level/${lv.id}/reading/${r.id}` }));
    d.listening.forEach((r) => idx.push({ k: `${r.de} ${r.title.en}`, title: r.de, sub: `${lv.name} · ${t('listening')}`, href: `#/level/${lv.id}/listening/${r.id}` }));
    d.writing.forEach((r) => idx.push({ k: `${r.de} ${r.task}`, title: r.de, sub: `${lv.name} · ${t('writing')}`, href: `#/level/${lv.id}/writing/${r.id}` }));
    d.redemittel.forEach((r) => r.phrases.forEach((p) => idx.push({ k: p.join(' '), title: p[0], sub: `${lv.name} · ${t('redemittel')}`, href: `#/level/${lv.id}/redemittel/${r.id}` })));
  });
  WORDS.filter((w) => isOpen(w.lvl)).forEach((w) => idx.push({ k: `${w.de} ${w.en} ${w.bn}`, title: w.de, sub: `${t('daily')} · ${meaning(w)}`, href: `#/daily/word/${encodeURIComponent(w.id)}` }));
  INFO.forEach((p) => idx.push({ k: `${p.de} ${p.title.bn} ${p.title.en} ${p.md}`, title: L(p.title), sub: t('info'), href: `#/info/${p.id}` }));
  VERBS.forEach((v) => idx.push({ k: `${v.inf} ${v.en} ${v.bn}`, title: v.inf, sub: t('verbs'), href: `#/verbs/${encodeURIComponent(v.inf)}` }));
  return idx;
}
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/([aou])e/g, '$1');
function searchResults(q) {
  if (!q.trim()) return '';
  searchIndex = searchIndex || buildIndex();
  const n = norm(q.trim());
  const res = searchIndex.filter((r) => norm(r.k).includes(n)).slice(0, 60);
  if (!res.length) return `<div class="empty">${t('no_results')}</div>`;
  return res.map((r) => `<a class="card row" href="${r.href}"><div class="grow"><div class="title">${esc(r.title)}</div><div class="sub">${esc(r.sub)}</div></div><span class="chev">${icon('chev')}</span></a>`).join('');
}
export function viewSearch() {
  return `<section class="fade-in"><h1>${t('search')}</h1><input class="input search-box" id="q" type="search" placeholder="${t('search_ph')}" autocomplete="off"><div class="list" id="results" style="margin-top:12px"></div></section>`;
}

export function bindSearch(root) {
  const q = root.querySelector('#q'); const out = root.querySelector('#results');
  q.value = sessionStorage.getItem('q') || ''; out.innerHTML = searchResults(q.value);
  q.oninput = () => { sessionStorage.setItem('q', q.value); out.innerHTML = searchResults(q.value); };
  q.focus();
}
// The index holds translated text, so it is rebuilt after a language change.
export function resetSearch() { searchIndex = null; }
