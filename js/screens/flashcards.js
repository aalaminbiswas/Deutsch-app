// All flashcards with self-rating, and the form for own words.
import { store } from '../store.js';
import { t, lang } from '../i18n.js';
import { addCustom, dueIds, review, nextLabel } from '../srs.js';
import { WORDS } from '../../data/words/index.js';
import { isGrammarCard } from '../game/grammar.js';
import { esc, say, artClass, plainWord, toast } from '../ui.js';

function allWords() {
  const map = {};
  WORDS.forEach((w) => { map['w:' + w.id] = { de: w.de, en: w.en, bn: w.bn, ex: w.ex?.[0]?.[0] || (w.ex && w.ex['Präsens'] ? w.ex['Präsens'][0] : ''), lvl: (w.lvl || '').toUpperCase() }; });
  store.get().srs.custom.forEach((c) => { map[c.id] = { de: c.de, en: c.meaning, bn: c.meaning, ex: c.ex, lvl: '★' }; });
  return map;
}
let fcShow = false;
export function viewFlashcards() {
  // Grammar cards need a written answer; they come up in the review on the path.
  const due = dueIds().filter((id) => !isGrammarCard(id)); const words = allWords();
  const total = Object.keys(store.get().srs.cards).filter((id) => !isGrammarCard(id)).length;
  const id = due.find((d) => words[d]);
  let main;
  if (!total) main = `<div class="card empty"><div class="big">🃏</div><p>${lang() === 'bn' ? 'এখনো কোনো কার্ড নেই। শব্দভান্ডার থেকে শব্দ যোগ করো বা নিজের শব্দ লেখো।' : 'No cards yet. Add words from Vocabulary or write your own.'}</p></div>`;
  else if (!id) main = `<div class="card empty"><div class="big">🎉</div><p>${t('no_due')}</p></div>`;
  else {
    const w = words[id];
    main = `<div class="muted small" style="text-align:center;margin-bottom:8px">${due.length} ${t('due')}</div>
      <div class="card flash" data-flip><div><div class="${artClass(w.de)}">${esc(w.de)}</div>${fcShow ? `<div class="back">${esc(lang() === 'bn' ? w.bn : w.en)}</div>${w.ex ? `<div class="back muted small">„${esc(w.ex)}"</div>` : ''}` : ''}</div></div>
      <div class="btn-row" style="justify-content:center">${say(plainWord(w.de))}</div>
      ${fcShow ? `<div class="rate">${['again', 'hard', 'good', 'easy'].map((g, i) => `<button class="btn r-${g}" data-rate="${i}" data-id="${esc(id)}">${t(g)}<small>${nextLabel(id, i)}</small></button>`).join('')}</div>`
        : `<button class="btn primary block" style="margin-top:12px" data-flip>${t('show_answer')}</button>`}`;
  }
  return `<section class="fade-in"><h1>${t('flashcards')}</h1>${main}
    <div class="section-title"><h2>${t('add_word')}</h2></div>
    <form class="card" id="addWord"><label class="lbl">Deutsch</label><input class="input" name="de" required placeholder="z. B. die Erfahrung, -en">
      <label class="lbl">${lang() === 'bn' ? 'অর্থ' : 'Meaning'}</label><input class="input" name="meaning" required>
      <label class="lbl">Beispiel</label><input class="input" name="ex">
      <div class="btn-row"><button class="btn primary block">${t('save')}</button></div></form></section>`;
}

export function bindFlashcards(root, render) {
  const f = root.querySelector('#addWord');
  f.onsubmit = (e) => { e.preventDefault(); const fd = new FormData(f); addCustom({ de: fd.get('de').trim(), meaning: fd.get('meaning').trim(), ex: fd.get('ex').trim() }); toast(t('added')); render(); };
}
export function leaveFlashcards() { fcShow = false; }

export function clickFlashcards(e, render) {
  if (e.target.closest('[data-flip]')) { fcShow = true; render(); return true; }
  const rate = e.target.closest('[data-rate]');
  if (!rate) return false;
  review(rate.dataset.id, +rate.dataset.rate); fcShow = false; render();
  return true;
}
