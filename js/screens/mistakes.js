// The mistake notebook and the rule book.
import { t, lang } from '../i18n.js';
import { esc, md, say, notFound } from '../ui.js';
import { SECTIONS } from '../../data/rules.js';
import { store } from '../store.js';
import { wordById } from '../../data/words/index.js';
import { mistakes, openMistakes, forget } from '../game/mistakes.js';
import { whyButton, whyLang, langSwitch, ruleBody } from '../game/why.js';
import { ruleById } from '../game/why-data.js';
import { icon } from '../icons.js';

const inWhyLang = (o) => (whyLang() === 'bn' ? o.bn : o.en);
const line = (rule) => md(inWhyLang(rule.line)).replace(/^<p>|<\/p>$/g, '');
const wordOf = (card) => {
  if (card.startsWith('u:')) { const c = store.get().srs.custom.find((x) => x.id === card); return c && { de: c.de, bn: c.meaning, en: c.meaning }; }
  return wordById(card.slice(2));
};

function itemHTML(m) {
  const isWord = !/^[sg]:/.test(m.key);
  const x = isWord ? wordOf(m.key) : m;
  if (!x) return '';
  const times = m.n > 1 ? ` · ${m.n}×` : '';
  return `<div class="card mistake ${m.ok ? 'solved' : ''}">
    <div class="guess-line"><b lang="de">${esc(x.de)}</b>${say(x.de)}</div>
    <div class="muted">${esc(lang() === 'bn' ? x.bn : x.en)}</div>
    ${!isWord && m.given && !m.ok ? `<div class="given"><span class="muted">${t('you_wrote')}:</span> <span lang="de">${esc(m.given)}</span></div>` : ''}
    <div class="mistake-foot">${isWord ? '' : whyButton(m.de, { given: m.given, wrong: !m.ok })}<span class="muted small">${m.ok ? `${icon('check')} ${t('mistake_ok')}` : `${t(isWord ? 'mistake_word' : 'mistake_sentence')}${times}`}</span>
      ${m.ok ? `<button class="hint-btn" data-forget="${esc(m.key)}">${t('mistake_forget')}</button>` : ''}</div></div>`;
}

export function viewMistakes() {
  const list = mistakes(); const open = openMistakes();
  const solved = list.filter((m) => m.ok).slice(0, 30);
  // The rules that go wrong most often come first.
  const count = {}; open.forEach((m) => { if (m.rule) count[m.rule] = (count[m.rule] || 0) + 1; });
  const rules = Object.entries(count).sort((a, b) => b[1] - a[1]).map(([id, n]) => [ruleById(id), n]).filter(([r]) => r).slice(0, 3);
  return `<section class="fade-in notebook"><h1>${t('mistakes')}</h1><p class="muted">${t('mistakes_sub')}</p>
    ${open.length ? `<a class="btn primary block" href="#/play/mistakes">${t('mistakes_go')} (${Math.min(open.length, 10)})</a>` : `<div class="card empty"><div class="big">${list.length ? icon('trophy') : icon('notebook')}</div>${t(list.length ? 'mistakes_all_ok' : 'mistakes_none')}</div>`}
    ${rules.length ? `<div class="section-title"><h2>${t('mistakes_rules')}</h2></div><div class="list">${rules.map(([r, n]) => `<a class="card row" href="#/rules/${r.id}"><div class="num">${n}×</div><div class="grow"><div class="title">${esc(inWhyLang(r.title))}</div></div><span class="chev">${icon('chev')}</span></a>`).join('')}</div>` : ''}
    ${open.length ? `<div class="section-title"><h2>${t('mistakes_open')} (${open.length})</h2></div><div class="list">${open.map(itemHTML).join('')}</div>` : ''}
    ${solved.length ? `<div class="section-title"><h2>${t('mistakes_solved')}</h2></div><div class="list">${solved.map(itemHTML).join('')}</div>` : ''}
    <a class="btn ghost block" style="margin-top:18px" href="#/rules">${t('rules')}</a></section>`;
}

export const viewRules = () => `<section class="fade-in"><div class="why-top"><h1>${t('rules')}</h1>${langSwitch()}</div><p class="muted">${t('rules_sub')}</p>
  ${SECTIONS.map((s) => `<div class="section-title"><h2>${esc(inWhyLang(s.title))}</h2></div>
  <div class="list">${s.ids.map(ruleById).map((r) => `<a class="card row" href="#/rules/${r.id}"><div class="grow"><div class="title">${esc(inWhyLang(r.title))}</div><div class="sub">${line(r)}</div></div><span class="chev">${icon('chev')}</span></a>`).join('')}</div>`).join('')}</section>`;

export function viewRule(id) {
  const r = ruleById(id); if (!r) return notFound();
  return `<section class="fade-in"><div class="why-top"><h1>${esc(inWhyLang(r.title))}</h1>${langSwitch()}</div><div class="rule-main"><p>${line(r)}</p></div><div class="card">${ruleBody(r, { link: true })}</div></section>`;
}

export function clickMistakes(e, render) {
  const b = e.target.closest('[data-forget]');
  if (!b) return false;
  forget(b.dataset.forget); render();
  return true;
}
