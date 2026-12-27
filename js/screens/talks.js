// All live talks in one list (#/talks), so that they can be played again at any time.
import { t, L } from '../i18n.js';
import { esc } from '../ui.js';
import { UNITS } from '../game/units.js';
import { stepResult } from '../game/progress.js';
import { KINDS } from '../../data/talks/index.js';
import { icon } from '../icons.js';
import { viewLocked } from '../switch-level.js';

const all = () => UNITS.flatMap((unit) => unit.steps.filter((s) => s.kind === 'live').map((step) => ({ unit, step, stars: stepResult(unit, step)?.stars || 0 })));

export function viewTalks() {
  const list = all();
  if (!list.length) return viewLocked('b1', '#/talks'); // the only level that has them
  return `<section class="fade-in"><h1>${t('talks')}</h1><p class="muted">${t('talks_info')}</p>${Object.entries(KINDS).map(([kind, pic]) => `
    <div class="section-title"><h2>${icon(pic)} ${t(`live_${kind}`)}</h2></div><div class="list">${list.filter((x) => x.step.talk.kind === kind).map(({ unit, step, stars }) => `<a class="card row ${stars ? 'cheat-passed' : ''}" href="#/play/${unit.id}/${step.key}">
      <div class="num ${stars ? 'done' : ''}">${stars ? icon('check') : icon(pic)}</div><div class="grow"><div class="title">${esc(L(step.talk.title))}</div><div class="sub"><span class="chip">${unit.lvl.toUpperCase()}</span> ${esc(L(step.talk.goal))}</div></div><span class="chev">${icon('chev')}</span></a>`).join('')}</div>`).join('')}</section>`;
}
