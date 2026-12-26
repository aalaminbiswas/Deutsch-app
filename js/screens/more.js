// "Mehr": everything to look up, and the settings.
import { t } from '../i18n.js';
import { cheatLevels } from './cheats.js';
import INFO from '../../data/info.js';
import RULES from '../../data/rules.js';
import VERBS from '../../data/words/verbs.js';

const tile = (href, icon, color, title, sub) => `<a class="card tile" href="${href}" style="--tc:var(--c-${color})"><div class="ic">${icon}</div><h3>${title}</h3><div class="count">${sub}</div></a>`;

export const viewMore = () => `<section class="fade-in"><h1>${t('more')}</h1><div class="grid grid-2">
  ${tile('#/howto', '🧭', 'exam', t('howto'), t('howto_short'))}
  ${tile('#/talks', '💬', 'listening', t('talks'), t('talks_short'))}
  ${tile('#/report', '📈', 'reading', t('report'), t('report_short'))}
  ${tile('#/cheats', '📋', 'vocab', t('cheats'), cheatLevels().map((l) => l.toUpperCase()).join(' · '))}
  ${tile('#/library', '📚', 'reading', t('library'), t('library_short'))}
  ${tile('#/rules', '🧩', 'grammar', t('rules'), t('rules_count').replace('{n}', RULES.length))}
  ${tile('#/verbs', '🔤', 'listening', t('verbs'), t('verbs_count').replace('{n}', VERBS.length))}
  ${tile('#/info', '🎓', 'exam', t('info'), `Goethe · telc · ${INFO.length} ${t('pages')}`)}
  ${tile('#/settings', '⚙️', 'redemittel', t('settings'), t('settings_short'))}
</div></section>`;
