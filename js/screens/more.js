// "Mehr": everything to look up, and the settings. Eight tiles, the report twice as wide, all on one phone screen without scrolling.
import { t } from '../i18n.js';
import { tile } from '../art.js';

const TILES = [
  ['report', 'chart', 'teal', 'report'], ['sounds', 'ear', 'berry', 'sounds'],
  ['rules', 'puzzle', 'orange', 'rules'], ['verbs', 'verb', 'teal', 'verbs'], ['howto', 'compass', 'vio', 'howto_tile'],
  ['talks', 'group', 'berry', 'talks'], ['info', 'info', 'orange', 'info'], ['settings', 'gear', 'teal', 'settings'],
];
export const viewMore = () => `<section class="more"><h1 class="page-title">${t('more')}</h1>
  <div class="more-grid">${TILES.map(([href, pic, colour, name], i) => `<a class="more-tile" style="--i:${i}" href="#/${href}">${tile(pic, colour)}<b>${t(name)}</b></a>`).join('')}</div></section>`;
