// Where a finished topic or test leads to: today's plan if it was opened from there, otherwise the list it belongs to.
import { t } from '../i18n.js';
import CHEATS from '../../data/cheats/index.js';
import { cameFrom } from '../trail.js';

// home: address of the topic, '#/level/a2/reading/<id>' or '#/cheats/<id>'
export function exitOf(home) {
  if (cameFrom(home) === '#/') return '#/';
  const [, area, a, b] = home.split('/');
  return area === 'cheats' ? `#/level/${CHEATS.find((c) => c.id === a).lvl}/cheats` : `#/level/${a}/${b}`;
}
export function exitLabel(exit) {
  if (exit === '#/') return t('back_to_plan');
  const [, , lvl, sec] = exit.split('/');
  return `${t('back_to')} ${lvl.toUpperCase()} · ${t(sec)}`;
}
