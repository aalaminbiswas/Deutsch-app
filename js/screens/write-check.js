// Checking an own text step by step, before the model answer: the app points at a place, the learner corrects it.
import { t, L } from '../i18n.js';
import { esc } from '../ui.js';
import { NOTES, ANSWERS, STEPS, POINTS } from '../../data/writing-hints.js';
import { ruleById } from '../game/why-data.js';
import { ruleBody } from '../game/why.js';
import { reviewText } from '../reviewers.js';
import { isLetter, pieces, sentencesOf, sameStart } from '../german-checks.js';
import { textFacts } from '../selfcheck.js';
import { icon } from '../icons.js';

const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b lang="de">$1</b>');
const marked = (text, spots) => {
  let html = ''; let at = 0;
  for (const [from, to] of spots) { if (from < at) continue; html += `${esc(text.slice(at, from))}<mark>${esc(text.slice(from, to))}</mark>`; at = to; }
  return html + esc(text.slice(at));
};

// The points of a task: its own list ('– …'), a list in one line, or the usual ones for this kind of text.
export function pointsOf({ task, kind }) {
  const own = [...task.matchAll(/^\s*–\s*(.+)$/gm)].map((m) => ({ de: m[1].trim() }));
  // 'Schreiben Sie an Frau Berger: Entschuldigung, Grund, Bitte um Informationen.'
  const row = /: ([^.:?!]+)\./.exec(task.split('\n').at(-1))?.[1].split(/, | – /) || [];
  if (!own.length && kind !== 'opinion' && row.length > 2 && row.every((x) => x.length < 80)) return row.map((de) => ({ de }));
  return own.length ? own : (POINTS[kind] || []).map(([de, bn, en]) => ({ de, bn, en }));
}

// What the learner looks at in a step, also when the app found nothing.
const LOOK = {
  verb: /^(weil|dass|wenn|obwohl|ob|damit|als|bevor|nachdem|falls|während|sodass|seitdem)$/i,
  form: /^(ich|du|er|sie|es|wir|ihr|man)$/i,
  article: /^(der|die|das|den|dem|des|(k?ein|mein|dein|sein|ihr|unser)(e|en|em|er|es)?)$/i,
  flow: /^(weil|dass|wenn|obwohl|damit|deshalb|deswegen|trotzdem|außerdem|denn|als|bevor|nachdem|zuerst|danach|dann|schließlich|einerseits|andererseits)$/i,
};
const lookAt = (id, text) => (LOOK[id] ? pieces(text).filter((w) => LOOK[id].test(w.word)).map((w) => [w.at, w.end]) : []);

export const startButton = (text) => `<button class="btn primary block" data-review-start ${text.trim() ? '' : 'disabled'}>${icon('search')} ${t('review_start')}</button><p class="muted small">${t('review_info')}</p>`;

// el: where the steps appear; task: { task, kind }; text: the text; save(text): keeps the corrected text; done(): after the last step.
export function runReview(el, { task, text, save, done = () => {} }) {
  const before = text; let fixed = 0; let step = -1;
  const points = pointsOf(task);
  const steps = [...(points.length ? ['points'] : []), ...(isLetter(task.kind) ? ['tone'] : []), 'verb', 'form', 'article', 'spell', 'flow'];
  const keep = (next) => { text = next; save(next); };

  const frame = (body, { next = t('review_next'), ready = true } = {}) => {
    const s = STEPS[steps[step]];
    el.innerHTML = `<div class="card check-card fade-in"><div class="check-top"><span class="chip">${step + 1}/${steps.length}</span><b>${icon(s.icon)} ${esc(L(s.title))}</b></div>
      <div class="bar"><i style="width:${Math.round((step / steps.length) * 100)}%"></i></div>${body}
      <button class="btn primary block" data-next ${ready ? '' : 'disabled'}>${next}</button></div>`;
    el.querySelector('[data-next]').onclick = forward;
  };
  const allow = () => { el.querySelector('[data-next]').disabled = false; };

  // ---------- every point of the task has its sentence ----------
  function pointsStep(n = 0, last = null) {
    const p = points[n]; const list = sentencesOf(text).filter((x) => x.text.split(/\s+/).length > 2);
    frame(`<p class="muted small">${esc(L(STEPS.points.look))}</p><div class="task-q"><b lang="de">${esc(p.de)}</b>${p.bn ? `<div class="muted small">${esc(L(p))}</div>` : ''}</div>
      <div class="check-sentences">${list.map((s, i) => `<button class="opt" lang="de" data-sentence="${i}">${esc(s.text)}</button>`).join('')}</div>
      <button class="btn ghost block" data-missing>${t('review_missing')}</button><div data-add></div>`, { next: n < points.length - 1 ? t('review_next_point') : t('review_next'), ready: false });
    const chosen = new Set();
    el.querySelectorAll('[data-sentence]').forEach((b) => {
      b.onclick = () => {
        const i = +b.dataset.sentence; if (!chosen.delete(i)) chosen.add(i);
        b.classList.toggle('sel', chosen.has(i));
        el.querySelector('[data-next]').disabled = !chosen.size;
      };
    });
    el.querySelector('[data-missing]').onclick = (e) => {
      e.target.hidden = true;
      const box = el.querySelector('[data-add]');
      box.innerHTML = `<p class="small">${t('review_write_now')}</p><textarea class="input" rows="2" lang="de" spellcheck="false"></textarea><button class="btn ghost block" data-insert>${t('review_insert')}</button>`;
      const area = box.querySelector('textarea'); area.focus();
      box.querySelector('[data-insert]').onclick = () => {
        const own = area.value.trim(); if (own.split(/\s+/).length < 2) return;
        keep(insert(text, /[.!?]$/.test(own) ? own : `${own}.`, last)); fixed++;
        pointsStep(n, last);
      };
    };
    if (n < points.length - 1) el.querySelector('[data-next]').onclick = () => { const at = Math.max(...chosen); pointsStep(n + 1, list[at].to); };
  }

  // ---------- the places the app points at, one card each ----------
  function card(finding, sentence) {
    const [from, to] = [Math.max(0, finding.from - sentence.from), finding.to - sentence.from];
    const note = finding.say || NOTES[finding.note]; const rule = finding.rule && ruleById(finding.rule);
    const box = document.createElement('div'); box.className = 'check-item';
    box.innerHTML = `<div class="de" lang="de">${marked(sentence.text, [[from, to]])}</div><p class="small">${icon('help')} ${esc(L(note))}</p>
      <textarea class="input" rows="2" lang="de" spellcheck="false" autocapitalize="off" autocorrect="off">${esc(sentence.text)}</textarea><p class="small check-answer" hidden></p>
      <div class="btn-row"><button class="btn primary" data-fix>${t('review_fixed')}</button><button class="btn ghost" data-mine>${t('review_mine')}</button></div>
      ${rule ? `<details class="small"><summary>${t('review_rule')}</summary>${ruleBody(rule)}</details>` : ''}`;
    return box;
  }
  async function findingsStep(id, found) {
    const list = sentencesOf(text);
    // One card per sentence at a time; what is left in it is looked at again after the correction.
    const open = list.map((s) => ({ s, f: found.find((f) => f.from >= s.from && f.from < s.to) })).filter((x) => x.f);
    const spots = lookAt(id, text);
    const facts = id === 'tone' ? textFacts(text) : null;
    const missing = facts ? [...(facts.greeting ? [] : ['review_no_greeting']), ...(facts.closing ? [] : ['review_no_closing'])] : [];
    const same = id === 'flow' ? sameStart(text) : [];
    const extra = id === 'flow' ? `<p>${same.length ? `${icon('hand')} ${esc(t('review_same').replace('{n}', same.length).replace('{w}', same[0].text.split(/\s/)[0]))}` : `${icon('check')} ${t('review_varied')}`}</p>` : missing.map((k) => `<p>${icon('hand')} ${t(k)}</p>`).join('');
    const editor = id === 'flow' || missing.length || id === 'tone';
    frame(`${extra}<div data-items></div>${open.length || missing.length || id === 'flow' ? '' : `<p>${icon('check')} ${t('review_none')}</p>`}
      <p class="muted small">${icon('eye')} ${esc(L(STEPS[id].look))}</p>
      <div class="de check-text" lang="de" data-text>${marked(text, same.length ? same.map((s) => [s.from, s.from + s.text.split(/\s/)[0].length]) : spots)}</div>
      <button class="btn ghost block" data-edit>${icon('pen')} ${t('review_edit')}</button>`, { ready: !open.length });
    const items = el.querySelector('[data-items]'); let left = open.length;
    const redraw = () => { const view = el.querySelector('[data-text]'); if (view) view.innerHTML = marked(text, lookAt(id, text)); };
    const settle = (box, ok) => {
      box.classList.add('settled'); box.innerHTML = `<div class="de" lang="de">${ok ? icon('check') : '•'} ${esc(box.dataset.now)}</div>`;
      if (--left === 0) allow();
    };
    const show = (f, s) => {
      let now = s.text; let tries = 0; const box = card(f, s); const area = box.querySelector('textarea');
      box.dataset.now = now; const ignored = new Set();
      box.querySelector('[data-fix]').onclick = async () => {
        const next = area.value.trim(); if (!next) return;
        if (next !== now) { if (!text.includes(now)) return void settle(box, false); keep(text.replace(now, () => next)); fixed++; now = next; box.dataset.now = now; redraw(); }
        const rest = (await reviewText(now, task)).filter((x) => x.step === id && !ignored.has(x.note) && !(x.note === 'sentence_start' && s.text[0] === s.text[0].toLowerCase() && f.note !== 'sentence_start'));
        if (!rest.length) return void settle(box, true);
        const again = rest.find((x) => x.note === f.note) || rest[0];
        box.querySelector('.de').innerHTML = marked(now, [[again.from, again.to]]);
        const answer = box.querySelector('.check-answer'); answer.hidden = false;
        tries++;
        const hint = again.say || (again.note === f.note && tries ? ANSWERS[again.note] : NOTES[again.note]);
        answer.innerHTML = `${icon('bulb')} ${bold(L(hint)).replace('{fix}', esc(again.fix || '…'))}`;
      };
      box.querySelector('[data-mine]').onclick = () => { ignored.add(f.note); settle(box, false); };
      items.append(box);
    };
    open.forEach(({ s, f }) => show(f, s));
    el.querySelector('[data-edit]').onclick = () => edit(id);
    if (editor && missing.length) el.querySelector('[data-edit]').classList.replace('ghost', 'primary');
  }
  function edit(id) {
    frame(`<textarea class="input" rows="10" lang="de" spellcheck="false" data-whole>${esc(text)}</textarea>`, { next: t('review_save') });
    el.querySelector('[data-next]').onclick = async () => {
      const next = el.querySelector('[data-whole]').value;
      if (next.trim() && next !== text) { fixed++; keep(next); }
      findingsStep(id, await findingsFor(id));
    };
  }
  const findingsFor = async (id) => (await reviewText(text, task)).filter((f) => f.step === id);

  function finish() {
    const changed = before.trim() !== text.trim();
    el.innerHTML = `<div class="card check-card fade-in"><h2>${icon('trophy')} ${t('review_done')}</h2><p>${changed ? t('review_changed').replace('{n}', fixed) : t('review_same_text')}</p>
      ${changed ? `<details><summary>${t('review_before')}</summary><div class="text-block muted" lang="de">${esc(before)}</div></details>` : ''}
      <div class="text-block check-text" lang="de">${esc(text)}</div><p class="muted small">${t('review_limits')}</p><p>${t('review_then')}</p></div>`;
    done();
  }
  async function forward() {
    step++;
    if (step >= steps.length) return finish();
    if (steps[step] === 'points') pointsStep(); else await findingsStep(steps[step], await findingsFor(steps[step]));
    el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  forward();
}

// Puts a new sentence behind the one before it; without one, in front of the closing words.
export function insert(text, sentence, after = null) {
  if (after !== null) return `${text.slice(0, after)} ${sentence}${text.slice(after)}`;
  const m = /\n[^\n]*(grüße|gruß|bis (bald|dann|morgen|später))[^]*$/i.exec(text);
  const at = m ? m.index : text.trimEnd().length;
  return `${text.slice(0, at)}${/\s$/.test(text.slice(0, at)) || !at ? '' : ' '}${sentence}${text.slice(at)}`;
}

// The hint under a single sentence, for the writing tasks inside the stories.
export async function hintsFor(sentence) {
  const found = await reviewText(sentence);
  if (!found.length) return '';
  return `<div class="check-item"><div class="de" lang="de">${marked(sentence, found.map((f) => [f.from, f.to]))}</div>${[...new Set(found.map((f) => f.say || NOTES[f.note]))].slice(0, 2).map((n) => `<p class="small">${icon('help')} ${esc(L(n))}</p>`).join('')}<p class="muted small">${t('review_story')}</p></div>`;
}
