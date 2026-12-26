// Self-check of a free text: what the app can count itself, and a list the learner ticks off.
// It is no correction, and no text leaves the phone.
import CHECKLISTS from '../data/checklists.js';
import { t, lang } from './i18n.js';
import { esc } from './ui.js';
import { store } from './store.js';
import { icon } from './icons.js';

const LINKS = ['weil', 'dass', 'wenn', 'obwohl', 'damit', 'deshalb', 'deswegen', 'trotzdem', 'außerdem', 'denn', 'als', 'bevor', 'nachdem',
  'während', 'falls', 'sodass', 'seitdem', 'zuerst', 'danach', 'dann', 'schließlich', 'einerseits', 'andererseits', 'zum Beispiel', 'meiner Meinung nach'];
const GREETING = /^\s*(?:[^\n]*\d[^\n]*\n\s*)?(liebe[rs]?|hallo|hi|hey|sehr geehrte[r]?|guten (?:tag|morgen|abend))(?![a-zäöüß])/i;
const CLOSING = /(grüße[n]?|gruß|bis (?:bald|dann|morgen|später)|dein[e]?|ihr[e]?)[,!.]?\s*(?:\n[^\n]*){0,2}\s*$/i;
const has = (text, word) => new RegExp(`(?<![a-zäöüß])${word}(?![a-zäöüß])`, 'i').test(text);

export const countWords = (text) => (text.match(/[a-zäöüß0-9]+(?:[-'’][a-zäöüß0-9]+)*/gi) || []).length;
export const textFacts = (text) => ({
  words: countWords(text), greeting: GREETING.test(text), closing: CLOSING.test(text.trim()), links: LINKS.filter((w) => has(text, w)),
});

export const checklistOf = (kind) => CHECKLISTS[kind] || [];
const LETTERS = ['email', 'formal', 'telc', 'note', 'request', 'complaint'];

export function factsHTML(text, { words, kind }) {
  const f = textFacts(text);
  const chip = (ok, label) => `<span class="chip ${ok ? 'fact-ok' : ''}">${ok ? `${icon('check')} ` : ''}${label}</span>`;
  return [
    chip(words ? f.words >= words * 0.9 : f.words > 0, `${f.words}${words ? ` / ${words}` : ''} ${t('words')}`),
    ...(LETTERS.includes(kind) ? [chip(f.greeting, t('fact_greeting')), chip(f.closing, t('fact_closing'))] : []),
    chip(f.links.length > 2, `${t('fact_links')}: ${f.links.length ? f.links.slice(0, 5).map(esc).join(', ') : '0'}`),
  ].join('');
}

// id: where the ticks are kept; ticked: boxes that are already ticked, as numbers.
export function checklistHTML(kind, id, ticked = []) {
  const list = checklistOf(kind);
  if (!list.length) return '';
  return `<div class="card selfcheck" data-check-id="${esc(id)}"><div class="selfcheck-head"><b>${t('self_check')}</b><span class="chip" data-ticked>${ticked.length}/${list.length}</span></div>
    <p class="muted small">${t('self_check_info')}</p>
    ${list.map(([bn, en], i) => `<label><input type="checkbox" ${ticked.includes(i) ? 'checked' : ''}><span>${esc(lang() === 'bn' ? bn : en)}</span></label>`).join('')}</div>`;
}
export function bindChecklists(root, onTick) {
  root.querySelectorAll('.selfcheck').forEach((el) => {
    const boxes = [...el.querySelectorAll('input')];
    el.onchange = () => {
      const ticked = boxes.flatMap((b, i) => (b.checked ? [i] : []));
      el.querySelector('[data-ticked]').textContent = `${ticked.length}/${boxes.length}`;
      store.saveSelfcheck(el.dataset.checkId, ticked.length, boxes.length);
      onTick?.(el.dataset.checkId, ticked);
    };
  });
}
