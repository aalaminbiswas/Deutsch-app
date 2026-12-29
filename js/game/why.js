// The "Why?" button and its sheet: the sentence in coloured parts, what went wrong, and the rule.
// The explanation has its own language switch, because many learners read rules best in Bengali
// while the rest of the app is in English.
import { store } from '../store.js';
import { t, lang, both } from '../i18n.js';
import { esc, md, say, table } from '../ui.js';
import { LEVELS } from '../../data/levels.js';
import { whyOf, diagnose, ruleById, parse, verbPlace } from './why-data.js';
import { tokens } from './exercises.js';
import { icon } from '../icons.js';
import { closeOnBack } from '../close.js';

const W = {
  title: ['বাক্যটা এভাবে কেন?', 'Why is it built this way?'],
  yours: ['তোমার উত্তর', 'Your answer'],
  right: ['ঠিক বাক্য', 'Correct sentence'],
  rule: ['নিয়ম', 'The rule'],
  also: ['এই বাক্যে আরও আছে', 'Also in this sentence'],
  more: ['পুরো নিয়মটা পড়ো', 'Read the full rule'],
  lesson: ['গ্রামার পাঠ', 'Grammar lesson'],
  close: ['বুঝেছি', 'Got it'],
  verb: ['এখানে ক্রিয়া **{a}** বসার কথা, কিন্তু তুমি আগে **{b}** বসিয়েছ।', 'The verb **{a}** belongs here, but you put **{b}** first.'],
  early: ['ক্রিয়া **{a}** বেশি আগে চলে এসেছে। তার আগে বসে **{b}**।', 'The verb **{a}** came too early. **{b}** goes before it.'],
  end: ['**{a}** বসে শেষে, তার আগে **{b}**।', '**{a}** goes to the end, after **{b}**.'],
  split: ['**{a}** একটাই অংশ, একসাথে থাকে।', '**{a}** is one part and stays together.'],
  start: ['বাক্যটা এখানে শুরু হয় **{a}** দিয়ে।', 'Here the sentence starts with **{a}**.'],
  middle: ['এখানে আগে **{a}**, তারপর **{b}**।', 'Here **{a}** comes before **{b}**.'],
  words: ['মিলিয়ে দেখো, এই অংশটা এমন হবে: **{a}**', 'Compare: this part should be **{a}**'],
};
const w = (key) => both(...W[key]);
const X = (o) => both(o.bn, o.en);
const inline = (s) => md(s).replace(/^<p>|<\/p>$/g, '');

const ROLE = {
  s: ['কর্তা', 'subject'], v: ['ক্রিয়া', 'verb'], e: ['ক্রিয়ার বাকি অংশ', 'rest of the verb'], f: ['ক্রিয়া, শেষে', 'verb, at the end'],
  c: ['সংযোগ', 'connector'], d: ['কাকে (Dativ)', 'whom (dative)'], o: ['কী / কাকে (Akk.)', 'what / whom (acc.)'], r: ['নিজেকে', 'reflexive'],
  p: ['preposition সহ', 'with preposition'], x: ['কেমন / কী', 'what it is'], t: ['কখন', 'when'], w: ['কেন', 'why'], h: ['কীভাবে', 'how'], l: ['কোথায়', 'where'],
  n: ['না', 'not'], a: ['বাড়তি কথা', 'extra word'], q: ['প্রশ্নের শব্দ', 'question word'], k: ['গোনার বাইরে', 'not counted'],
};
const COLOUR = { s: 'subj', v: 'verb', e: 'verb', f: 'verb', d: 'obj', o: 'obj', r: 'obj', p: 'obj', c: 'link', k: 'out' }; // the rest: 'info'
const digit = (n) => (lang() === 'bn' ? '০১২'[n] : n);

export function partsHTML(clauses) {
  return `<div class="parts">${clauses.map((clause, i) => {
    // After a subordinate clause at the start the verb still counts as second.
    const place = i > 0 && clauses[i - 1][0].role === 'c' && clause[0].role === 'v' ? 2 : verbPlace(clause);
    const main = clause[0].role !== 'c';
    return `<div class="clause">${clause.map((p) => {
      const no = p.first ? 1 : p.role === 'v' && main ? place : 0;
      return `<span class="part p-${COLOUR[p.role] || 'info'}"><small>${no ? `<i>${digit(no)}</i>` : ''}${both(...ROLE[p.role])}</small><b lang="de">${esc(p.text.replace(/^[–/]\s/, ''))}</b></span>`;
    }).join('')}</div>`;
  }).join('')}</div>`;
}

const topicOf = (id) => LEVELS.flatMap((l) => l.data.grammar.map((g) => ({ lvl: l.id, g }))).find((x) => x.g.id === id);
// The whole rule: explanation, coloured examples and, if there is one, the table of the grammar lesson.
export function ruleBody(rule, { link = false } = {}) {
  const topic = rule.topic && topicOf(rule.topic);
  return `<div class="rule-body">${md(X(rule.explain))}${rule.examples.map((e) => `${partsHTML(parse(e.parts))}<p class="muted">${esc(X(e))}</p>`).join('')}
    ${topic ? (link ? `<a class="btn ghost block" href="#/level/${topic.lvl}/grammar/${topic.g.id}">${w('lesson')}: ${esc(topic.g.de)}</a>` : `<h3>${w('lesson')}: ${esc(topic.g.de)}</h3>${md(X(topic.g.explain))}${table(topic.g.table)}`) : ''}</div>`;
}
const ruleCard = (rule, open) => `<details class="rule-card" ${open ? 'open' : ''}><summary><b>${esc(X(rule.title))}</b><span>${inline(X(rule.line))}</span></summary>${ruleBody(rule)}</details>`;

export const langSwitch = () => `<div class="seg why-lang">${[['bn', 'বাংলা'], ['en', 'English']].map(([v, name]) => `<button data-lang-to="${v}" class="${lang() === v ? 'on' : ''}">${name}</button>`).join('')}</div>`;

const yours = (given, d) => `<p class="why-yours" lang="de">${tokens(given).map((x, i) => (d.bad.includes(i) ? `<mark>${esc(x)}</mark>` : esc(x))).join(' ')}</p>`;
export const verdictTexts = (d) => W[d.kind].map((x) => x.replace('{a}', d.a).replace('{b}', d.b)); // [Bengali, English]
export const verdictOf = (d) => inline(both(...verdictTexts(d)));

function sheetHTML(de, given) {
  const e = whyOf(de); const d = given ? diagnose(de, given) : null;
  const [first, ...rest] = [...new Set([d?.rule, ...e.rules].filter(Boolean))].map(ruleById);
  return `<div class="sheet-body why" role="dialog" aria-modal="true" aria-labelledby="whyTitle">
    <div class="why-top"><h2 id="whyTitle">${w('title')}</h2>${langSwitch()}</div>
    <div class="why-scroll">
      ${d && (d.a || d.bad.length) ? `<div class="task-label">${w('yours')}</div>${yours(given, d)}${d.a ? `<p>${verdictOf(d)}</p>` : ''}` : ''}
      <div class="why-right"><div class="task-label">${w('right')}</div>${say(de)}</div>${partsHTML(e.clauses)}
      <div class="task-label">${w('rule')}</div>
      <div class="rule-main"><b>${esc(X(first.title))}</b><p>${inline(X(first.line))}</p></div>
      <details class="rule-card"><summary><span>${w('more')}</span></summary>${ruleBody(first)}</details>
      ${rest.length ? `<div class="task-label">${w('also')}</div>${rest.map((r) => ruleCard(r)).join('')}` : ''}
    </div>
    <button class="btn game block" data-why-close>${w('close')}</button></div>`;
}

// Button for the verdict of an exercise; empty if the sentence has no explanation yet.
export const whyButton = (de, { given = '', wrong = false } = {}) => (whyOf(de) ? `<button class="why-btn ${wrong ? 'wrong' : ''}" data-why="${esc(de)}" data-given="${esc(given)}">${wrong ? icon('help') : icon('puzzle')} ${t(wrong ? 'why_btn' : 'parts_btn')}</button>` : '');

let sheet = null; // { el, de, given, from }
export function closeWhy() {
  if (!sheet) return;
  sheet.done(); sheet.el.remove(); sheet.from?.focus?.({ preventScroll: true });
  sheet = null;
}
function draw() { sheet.el.innerHTML = sheetHTML(sheet.de, sheet.given); }
function openWhy(de, given, from) {
  closeWhy();
  const el = document.createElement('div');
  el.className = `sheet lv-${/\blv-(a2|b1|b2)\b/.exec(from.closest('.player')?.className)?.[1] || 'b1'}`;
  document.body.append(el);
  sheet = { el, de, given, from, done: closeOnBack(closeWhy) };
  draw();
  el.querySelector('[data-why-close]').focus({ preventScroll: true });
}

// Called once when the app starts.
// setLang changes the language of the page behind the sheet.
export function listenForWhy(setLang) {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-why]');
    if (btn) { openWhy(btn.dataset.why, btn.dataset.given, btn); return; }
    const l = e.target.closest('[data-lang-to]');
    if (l) { setLang(l.dataset.langTo); if (sheet) { draw(); sheet.el.firstElementChild.classList.add('still'); } return; }
    if (sheet && (e.target === sheet.el || e.target.closest('[data-why-close]'))) closeWhy();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeWhy(); });
  window.addEventListener('hashchange', closeWhy);
}
