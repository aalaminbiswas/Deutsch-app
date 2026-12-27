// Cheat sheets: one grammar topic at a glance. Explanations follow the language switch of the rules.
import { store } from '../store.js';
import { t, L, lang, both } from '../i18n.js';
import { esc, md, bar, notFound } from '../ui.js';
import CHEATS, { GROUPS } from '../../data/cheats/index.js';
import { LEVELS } from '../../data/levels.js';
import { UNITS } from '../game/units.js';
import { gameLevel } from '../game/progress.js';
import { langSwitch } from '../game/why.js';
import { ruleById } from '../game/why-data.js';
import { words, listen } from '../german.js';
import { quizHTML, bindQuiz } from './quiz.js';
import { badge, testCard } from './big-test.js';
import { hasPassed, testOf } from '../big-test.js';
import { icon } from '../icons.js';
import { hasSteps, stepsBox, stepsLine, bindSteps } from './steps.js';

const bn = () => lang() === 'bn';
const X = L;
const num = (n) => (bn() ? String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : n);
const W = {
  passed: { bn: 'পাস করা শিট', en: 'Sheets passed' },
  diff: { bn: 'পার্থক্যটা কোথায়?', en: 'What is the difference?' }, examples: { bn: 'উদাহরণ', en: 'Examples' }, tip: { bn: 'মনে রাখার কৌশল', en: 'Memory tip' },
  quiz: { bn: 'ছোট্ট কুইজ', en: 'Quick quiz' }, story: { bn: 'গল্প থেকে', en: 'From the story' }, more: { bn: 'আরও পড়ো', en: 'Read more' },
};
const bold = (o) => md(X(o).replace(/\*\*-(?=[a-z])/g, '**\u2011')).replace(/^<p>|<\/p>$/g, '');
// 'German|Bengali|English': the meaning stands under every form.
function cell(text, tag, cls = '') {
  if (!text) return `<${tag}></${tag}>`;
  const [de, b, e] = text.replace(/(^|[ /¨])-(?=[a-z])/g, '$1\u2011').split('|'); const meaning = both(b, e);
  return `<${tag} class="${cls}"><b lang="de">${esc(de)}</b>${meaning && meaning !== de ? `<small>${esc(meaning)}</small>` : ''}</${tag}>`;
}
function tableHTML(tb, untitled = false) {
  const labels = tb.rows.some((r) => r[0]);
  const colour = (row, col) => { const c = tb.c[tb.by === 'row' ? row : col]; return c ? `k-${c}` : ''; };
  const cue = (i) => !labels && (!i || tb.heads[i] === tb.heads[0]); // stays visible when the table is covered (steps.js)
  return `${tb.title && !untitled ? `<h2>${esc(X(tb.title))}</h2>` : ''}<div class="cheat-wrap"><table class="cheat ${tb.heads.length > 3 ? 'dense' : ''}"><thead><tr>${labels ? '<th></th>' : ''}${tb.heads.map((h, i) => cell(h, 'th', tb.by === 'row' ? '' : colour(0, i))).join('')}</tr></thead>
    <tbody>${tb.rows.map(([label, ...cells], r) => `<tr>${labels ? cell(label, 'th', tb.by === 'row' ? colour(r) : '') : ''}${cells.map((c, i) => cell(c, 'td', `${colour(r, i)}${cue(i) ? ' cue' : ''}`.trim())).join('')}</tr>`).join('')}</tbody></table></div>`;
}

// Two short sentences of the story, the easiest first, that use the form.
export function storyLines(find) {
  const out = [];
  for (const unit of UNITS.filter((u) => u.story)) {
    const lines = unit.story.scenes.flatMap((s) => s.beats.map((b) => b.line || b.build || b.write || b.tell).filter(Array.isArray));
    const hit = lines.find(([de]) => de.split(' ').length <= 11 && find.test(de) && !out.some((x) => x.line[0] === de));
    if (hit) out.push({ unit, line: hit });
    if (out.length === 2) break;
  }
  return out;
}
const topicLink = (id) => { const lv = LEVELS.find((l) => l.data.grammar.some((g) => g.id === id)); const g = lv?.data.grammar.find((x) => x.id === id); return g && [`#/level/${lv.id}/grammar/${id}`, g.de, `${lv.name} · ${t('grammar')}`]; };
const ruleLink = (id) => { const r = ruleById(id); return r && [`#/rules/${id}`, X(r.title), t('rules')]; };

// Only levels that have sheets are shown.
export const cheatLevels = () => ['a1', 'a2', 'b1', 'b2'].filter((l) => CHEATS.some((c) => c.lvl === l));

export function viewCheats() {
  const levels = cheatLevels();
  // First the level that was chosen here, otherwise the learner's own level, otherwise the highest one with sheets.
  const lid = [store.get().settings.sheetLevel, gameLevel(), levels[levels.length - 1]].find((l) => levels.includes(l));
  const list = CHEATS.filter((c) => c.lvl === lid);
  const card = (c) => `<a class="card row ${hasPassed(c.id) ? 'cheat-passed' : ''}" href="#/cheats/${c.id}"><div class="grow"><div class="title" lang="de">${esc(c.de)}</div><div class="sub">${esc(X(c.title))}</div><div class="sub cheat-forms" lang="de">${esc(c.forms)}</div>${stepsLine(c.id)}</div>${badge(c.id)}<span class="chev">${icon('chev')}</span></a>`;
  const tested = list.filter((c) => testOf(c.id).length); const passed = tested.filter((c) => hasPassed(c.id)).length;
  return `<section class="fade-in"><div class="why-top"><h1>${t('cheats')} <span class="chip cheat-lvl">${lid.toUpperCase()}</span></h1>${langSwitch()}</div><p class="muted">${t('cheats_sub')}</p>
    ${levels.length > 1 ? `<div class="cheat-levels">${levels.map((l) => `<button data-cheat-level="${l}" aria-pressed="${l === lid}"><b>${l.toUpperCase()}</b><small>${both(`${num(CHEATS.filter((c) => c.lvl === l).length)}টা শিট`, `${CHEATS.filter((c) => c.lvl === l).length} sheets`)}</small></button>`).join('')}</div>` : ''}
    ${tested.length ? `<div class="card cheat-sum"><b>${X(W.passed)}: ${num(passed)} / ${num(tested.length)}</b>${bar(passed / tested.length * 100)}</div>` : ''}
    ${Object.entries(GROUPS).map(([id, title]) => { const own = list.filter((c) => c.group === id); return own.length ? `<div class="section-title"><h2>${esc(X(title))}</h2></div><div class="list">${own.map(card).join('')}</div>` : ''; }).join('')}</section>`;
}

const questions = (c) => c.quiz.map((q) => ({ ...q, explain: X(q.explain), row: q.options.every((o) => o.length <= 11) }));
export function viewCheat(id) {
  const c = CHEATS.find((x) => x.id === id); if (!c) return notFound();
  const story = c.find ? storyLines(c.find) : [];
  const links = [...(c.more?.topics || []).map(topicLink), ...(c.more?.rules || []).map(ruleLink)].filter(Boolean);
  return `<section class="fade-in cheat-page"><div class="why-top"><span class="chip cheat-lvl">${c.lvl.toUpperCase()}</span>${badge(c.id)}<span class="grow"></span>${langSwitch()}</div>
    <h1 lang="de">${esc(c.de)}</h1><p class="muted">${esc(X(c.title))}<br><span class="cheat-forms" lang="de">${esc(c.forms)}</span></p>
    ${hasSteps(c.id) ? stepsBox(c, tableHTML) : c.tables.map((tb) => tableHTML(tb)).join('')}
    ${c.diff && !hasSteps(c.id) ? `<div class="cheat-diff"><b>${icon('scales')} ${X(W.diff)}</b><p>${bold(c.diff)}</p></div>` : ''}
    <h2>${X(W.examples)}</h2><div class="card">${c.examples.map(([de, b, e]) => `<div class="ex-line">${listen(de)}<div><div class="de" lang="de">${words(de)}</div><div class="tr">${esc(both(b, e))}</div></div></div>`).join('')}</div>
    ${hasSteps(c.id) ? '' : `<div class="tip" style="margin-top:14px"><b>${icon('bulb')} ${X(W.tip)}</b><br>${bold(c.tip)}</div>`}
    <h2 class="quiz-head">${X(W.quiz)}</h2>${quizHTML(c.id, questions(c))}
    ${testCard(c.id, `#/cheats/${c.id}`)}
    ${story.length ? `<h2>${X(W.story)}</h2><div class="card">${story.map(({ unit, line }) => `<a class="ex-line" href="#/unit/${unit.id}"><div class="grow"><div class="de" lang="de">${esc(line[0]).replace(new RegExp(c.find.source, 'g'), (m) => `<mark>${m}</mark>`)}</div><div class="tr">${esc(both(line[1], line[2]))}</div><div class="tr">${unit.lvl.toUpperCase()} · ${esc(unit.de)}</div></div><span class="chev">${icon('chev')}</span></a>`).join('')}</div>` : ''}
    ${links.length ? `<h2>${X(W.more)}</h2><div class="list">${links.map(([href, title, sub]) => `<a class="card row" href="${href}"><div class="grow"><div class="title">${esc(title)}</div><div class="sub">${esc(sub)}</div></div><span class="chev">${icon('chev')}</span></a>`).join('')}</div>` : ''}</section>`;
}
export function bindCheat(root, id, render) {
  const c = CHEATS.find((x) => x.id === id);
  bindSteps(root.querySelector('.cheat-page') || root, id);
  if (c) bindQuiz(root, id, questions(c), { onScore: (score, max) => store.saveQuiz(id, score, max), onRetry: render });
}
export function clickCheats(e, render) {
  const b = e.target.closest('[data-cheat-level]');
  if (!b) return false;
  store.setting('sheetLevel', b.dataset.cheatLevel); render();
  return true;
}
