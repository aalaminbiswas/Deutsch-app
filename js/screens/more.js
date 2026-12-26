// "Mehr": everything to look up, and the settings.
import { t } from '../i18n.js';
import { cheatLevels } from './cheats.js';
import RULES from '../../data/rules.js';
import VERBS from '../../data/words/verbs.js';
import { icon } from '../icons.js';
import { img } from '../art.js';

const tile = (href, pic, title, sub) => `<a class="card more-tile" href="${href}">${icon(pic)}<b>${title}</b><span>${sub}</span></a>`;
const small = (href, pic, title) => `<a class="more-small" href="${href}"><span class="ic">${icon(pic)}</span><b>${title}</b></a>`;

// All of it fits on one phone screen, without scrolling: what they learn with on top, the rest below.
export const viewMore = () => `<section class="more fade-in"><h1 class="page-title">${t('more')}</h1>
  <a class="feature more-report" href="#/report">${img('night')}<span class="feature-text"><b>${t('report')}</b><span>${t('report_short')}</span></span></a>
  <div class="more-grid">
  ${tile('#/cheats', 'sheet', t('cheats'), cheatLevels().map((l) => l.toUpperCase()).join(' · '))}
  ${tile('#/library', 'shelf', t('library'), t('library_short'))}
  ${tile('#/rules', 'puzzle', t('rules'), t('rules_count').replace('{n}', RULES.length))}
  ${tile('#/verbs', 'verb', t('verbs'), t('verbs_count').replace('{n}', VERBS.length))}
  </div>
  <div class="card more-row">
  ${small('#/howto', 'compass', t('howto_tile'))}
  ${small('#/talks', 'group', t('talks'))}
  ${small('#/info', 'info', t('info'))}
  ${small('#/settings', 'gear', t('settings'))}
  </div></section>`;
