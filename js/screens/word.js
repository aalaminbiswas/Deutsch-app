// A single word: heading, all forms and tenses, examples, own sentence.
import { t, lang } from '../i18n.js';
import { conjugate, PERSONS } from '../conjugate.js';
import { esc, say, artClass } from '../ui.js';
import { words } from '../german.js';
import { icon } from '../icons.js';

export const TENSE_NAME = {
  'Präsens': { bn: 'বর্তমান কাল', en: 'present' },
  'Präteritum': { bn: 'অতীত (লেখার ভাষায়)', en: 'simple past (written)' },
  'Perfekt': { bn: 'অতীত (কথ্য ভাষায়)', en: 'past (spoken)' },
  'Plusquamperfekt': { bn: 'অতীতের আগের অতীত', en: 'past perfect' },
  'Futur I': { bn: 'ভবিষ্যৎ কাল', en: 'future' },
  'Konjunktiv II': { bn: 'কল্পনা / ভদ্র অনুরোধ', en: 'conditional / polite' },
};
const TYPE_LABEL = { v: 'Verb', n: 'Nomen', a: 'Adjektiv', x: 'Wort' };
export const meaning = (w) => (lang() === 'bn' ? w.bn || w.en : w.en || w.bn);
const exLine = (e) => `<div class="ex-line">${say(e[0])}<div><div class="de">${words(e[0])}</div>${e[1] || e[2] ? `<div class="tr">${esc(lang() === 'bn' ? e[1] || e[2] : e[2] || e[1])}</div>` : ''}</div></div>`;

export function wordHead(w) {
  return `<div class="word-hero card"><div class="chips"><span class="chip">${TYPE_LABEL[w.t]}</span><span class="chip">${(w.lvl || '').toUpperCase()}</span>${w.theme ? `<span class="chip">${esc(w.theme)}</span>` : ''}</div>
    <div class="row" style="padding:10px 0 0;gap:12px"><div class="big-word ${artClass(w.de)}">${esc(w.de)}</div>${say(w.t === 'v' ? w.inf : w.de)}</div>
    <div class="meaning">${esc(meaning(w))}</div></div>`;
}

export function wordDetail(w, { compact = false } = {}) {
  let body = '';
  if (w.t === 'v') {
    const c = conjugate(w);
    body = Object.entries(c).map(([tense, forms]) => {
      const e = w.ex && w.ex[tense];
      if (compact && !['Präsens', 'Präteritum', 'Perfekt', 'Futur I'].includes(tense)) return '';
      return `<div class="card tense-card"><div class="tense-head"><b>${tense}</b><span class="muted small">${TENSE_NAME[tense][lang()]}</span></div>
        <div class="forms">${forms.map((f, i) => `<div><span class="muted">${PERSONS[i]}</span> <b>${esc(f)}</b></div>`).join('')}</div>
        ${e ? exLine(e) : ''}</div>`;
    }).join('');
  } else if (w.t === 'n') {
    body = `<div class="card"><div class="forms forms-2"><div><span class="muted">Singular</span> <b class="${artClass(w.de)}">${esc(w.de)}</b></div><div><span class="muted">Plural</span> <b>${esc(w.pl || '–')}</b></div></div></div>
      ${w.ex?.length ? `<div class="card" style="margin-top:10px">${w.ex.map(exLine).join('')}</div>` : ''}`;
  } else if (w.t === 'a') {
    body = `<div class="card"><div class="forms forms-3"><div><span class="muted">Positiv</span> <b>${esc(w.de)}</b></div><div><span class="muted">Komparativ</span> <b>${esc(w.comp)}</b></div><div><span class="muted">Superlativ</span> <b>${esc(w.sup)}</b></div></div></div>
      ${w.ex?.length ? `<div class="card" style="margin-top:10px">${w.ex.map(exLine).join('')}</div>` : ''}`;
  } else if (w.ex?.length) body = `<div class="card">${w.ex.map(exLine).join('')}</div>`;
  const fam = w.fam?.length ? `<h3 style="margin-top:16px">${t('word_family')}</h3><div class="chips">${w.fam.map((f) => `<span class="chip">${esc(f)}</span>`).join('')}</div>` : '';
  const own = localStorage.getItem('sent:' + w.id) || '';
  const sentence = compact ? (own ? `<div class="tip" style="margin-top:12px">${icon('pen')} ${esc(own)}</div>` : '')
    : `<h3 style="margin-top:16px">${t('own_sentence')}</h3><textarea class="input small-ta" data-sent="${esc(w.id)}" placeholder="${t('own_sentence_ph')}">${esc(own)}</textarea>`;
  return `<div class="word-detail">${body}${fam}${sentence}</div>`;
}
