// Verb tables.
import { t, lang } from '../i18n.js';
import { conjugate, partizip, PERSONS } from '../conjugate.js';
import VERBS from '../../data/words/verbs.js';
import { esc, say, notFound } from '../ui.js';
import { wordHead, wordDetail } from './word.js';
import { icon } from '../icons.js';

function verbList(q = '') {
  const n = q.trim().toLowerCase();
  const list = VERBS.filter((v) => [v.inf, v.en, v.bn].some((x) => x.toLowerCase().includes(n)));
  if (!list.length) return `<div class="empty">${t('no_results')}</div>`;
  return list.map((v) => `<a class="card row" href="#/verbs/${encodeURIComponent(v.inf)}"><div class="grow"><div class="title">${esc(v.inf)}</div><div class="sub">${esc(lang() === 'bn' ? v.bn : v.en)} · ${v.aux === 'sein' ? 'ist' : 'hat'} ${esc(partizip(v))}</div></div><span class="chip">${(v.lvl || '').toUpperCase()}</span><span class="chev">${icon('chev')}</span></a>`).join('');
}
export function viewVerbs() {
  return `<section class="fade-in"><h1>${t('verbs')}</h1>
    <input class="input search-box" id="verbQ" placeholder="z. B. fahren" autocomplete="off" autocapitalize="off">
    <div class="list" id="verbList" style="margin-top:12px">${verbList()}</div></section>`;
}
export function viewVerb(inf) {
  const v = VERBS.find((x) => x.inf === inf); if (!v) return notFound();
  if (v.ex) return `<section class="fade-in">${wordHead(v)}${wordDetail(v, { compact: false })}</section>`;
  const c = conjugate(v);
  return `<section class="fade-in"><div class="row" style="padding:0;gap:10px"><h1 style="margin:0">${esc(v.inf)}</h1>${say(v.inf)}</div><p class="muted">${esc(lang() === 'bn' ? v.bn : v.en)}</p>
    ${Object.entries(c).map(([tense, forms]) => `<h2>${tense}</h2><div class="tbl-wrap"><table class="tbl"><tbody>${forms.map((f, i) => `<tr><td class="muted">${PERSONS[i]}</td><td><b>${esc(f)}</b></td><td style="width:40px">${say(`${PERSONS[i].split('/')[0]} ${f}`)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</section>`;
}

export function bindVerbs(root) {
  const q = root.querySelector('#verbQ');
  q.oninput = () => { root.querySelector('#verbList').innerHTML = verbList(q.value); }; // the field itself stays: the keyboard of Android is in the middle of a word
}
