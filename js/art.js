// Drawings of the app's world: the banks of the Rhine, word plants, the treasure chest. All SVG, in the colours of the theme.
import { icon } from './icons.js';

// The icon of each unit of the path.
const UNIT_ICON = {
  'a2-v-familie': 'key', 'a2-v-essen': 'pot', 'a2-v-alltag': 'sheet', 'a2-v-einkaufen': 'bag', 'a2-v-wohnen': 'chair',
  'a2-v-freizeit': 'ball', 'a2-v-gesundheit': 'medicine', 'a2-v-reisen': 'train', 'a2-v-wetter': 'umbrella', 'a2-v-arbeit': 'briefcase',
  'a2-s-zoo': 'search', 'a2-s-fruehstueck': 'cake', 'a2-s-postkarte': 'letter', 'a2-s-anzug': 'suitcase', 'a2-s-sessel': 'chair',
  'a2-s-cricket': 'ball', 'a2-s-tomaten': 'apple', 'a2-s-stadttour': 'boat', 'a2-s-ziege': 'tree', 'a2-s-uni': 'shelf',

  'b1-v-smalltalk': 'castle', 'b1-v-verben-alltag': 'boxes', 'b1-v-telefon': 'phone', 'b1-s-lkw': 'lorry', 'b1-v-einladung': 'pot',
  'b1-s-dieb': 'search', 'b1-v-arzt': 'medicine', 'b1-v-unterwegs': 'train', 'b1-s-flohmarkt': 'vase', 'b1-v-geld': 'coins',
  'b1-s-streik': 'megaphone', 'b1-v-buero': 'laptop', 'b1-s-kochduell': 'pot', 'b1-v-familie': 'heart', 'b1-s-hochzeit': 'cake',
  'b1-v-freizeit': 'ball', 'b1-s-krimidinner': 'film', 'b1-v-wohnen': 'home', 'b1-s-haus': 'key', 'b1-v-reparatur': 'tools',
  'b1-s-schrank': 'tools', 'b1-v-behoerden': 'sheet', 'b1-s-brief': 'letter', 'b1-v-gefuehle': 'heart', 'b1-s-film': 'film',
  'b1-v-gefuehle2': 'chat', 'b1-s-wette': 'ball', 'b1-v-charakter': 'star', 'b1-s-konferenz': 'briefcase', 'b1-v-meinung': 'chat',
  'b1-s-bruecke': 'megaphone', 'b1-v-konnektoren': 'letter', 'b1-s-roman': 'shelf', 'b1-v-verben-praep': 'train', 'b1-s-insel': 'boat',
  'b1-v-gesundheit': 'apple', 'b1-s-patient': 'medicine', 'b1-v-beruf': 'briefcase', 'b1-s-praktikant': 'laptop', 'b1-v-reisen': 'suitcase',
  'b1-s-panne': 'car', 'b1-v-medien': 'phone', 'b1-s-erfindung': 'bulb', 'b1-v-umwelt': 'globe', 'b1-s-socken': 'laptop',
  'b1-v-gesellschaft': 'castle', 'b1-s-tante': 'chair',

  'b2-v-umgangssprache': 'chat', 'b2-v-redewendungen': 'shelf', 'b2-v-beziehungen': 'heart', 'b2-v-verben': 'megaphone', 'b2-v-adjektive': 'star',
  'b2-v-konnektoren': 'boat', 'b2-v-meeting': 'laptop', 'b2-v-technik': 'bulb', 'b2-v-wohnen': 'home', 'b2-v-mobilitaet': 'suitcase',
  'b2-v-arbeitswelt': 'briefcase', 'b2-v-verben-praep': 'coins', 'b2-v-abstrakt': 'sheet', 'b2-v-persoenlichkeit': 'star', 'b2-v-kultur': 'film',
  'b2-v-bildung': 'shelf', 'b2-v-medizin': 'medicine', 'b2-v-gesundheit': 'battery', 'b2-v-nvv': 'sheet', 'b2-v-nachrichten': 'megaphone',
  'b2-v-medien': 'phone', 'b2-v-wirtschaft': 'coins', 'b2-v-recht': 'search', 'b2-v-umwelt': 'globe', 'b2-v-gesellschaft': 'home',
};
export const unitIcon = (id) => UNIT_ICON[id] || 'book';
export const KIND_ICON = { review: 'loop', mistakes: 'notebook', lesson: 'book', listen: 'ear', speak: 'mic' };
// An icon on a coloured tile; colour: vio, berry, teal, orange.
export const tile = (name, colour = 'vio') => `<span class="tile-icon c-${colour}">${icon(name)}</span>`;

// ---------- pieces of the landscape ----------
export const house = (x, y, size, wall, roof) => `<g transform="translate(${x} ${y}) scale(${size})"><ellipse cx="34" cy="84" rx="48" ry="8" fill="#1c123b" opacity=".16"/><path d="M4 34h60v50H4z" fill="${wall}"/><path d="M46 34h18v50H46z" fill="#1c123b" opacity=".12"/><path d="M4 34h60M4 58h60M4 34v50M64 34v50M34 34v24M4 58l14-24M64 58L50 34" stroke="#6b3a22" stroke-width="4" fill="none"/><path d="M-6 37L34 0l40 37z" fill="${roof}"/><path d="M34 0l40 37H50z" fill="#1c123b" opacity=".16"/><path class="win" d="M11 63h12v12H11zM45 63h12v12H45z"/><path d="M28 64h12v20H28z" fill="#6b3a22"/></g>`;
export const tree = (x, y, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})"><ellipse cy="3" rx="17" ry="4" fill="#1c123b" opacity=".16"/><path d="M-3-14h6V3h-6z" fill="#8a5230"/><circle cy="-29" r="19" fill="var(--hill)"/><path d="M6-47a19 19 0 0 1-8 37 24 24 0 0 0 8-37z" fill="#1c123b" opacity=".15"/><circle cx="-7" cy="-35" r="5" fill="#fff" opacity=".22"/></g>`;
export const vines = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="var(--hill)" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 12"><path d="M0 0c26-9 54-9 84 0M-3 15c28-9 60-9 92 0M-6 30c30-9 66-9 100 0"/></g>`;
export const cloud = (x, y, size = 1) => `<path transform="translate(${x} ${y}) scale(${size})" d="M0 0a20 20 0 0 1 36-12 24 24 0 0 1 44 6 16 16 0 0 1 2 32H4A14 14 0 0 1 0 0z" fill="#fff" opacity=".75"/>`;
export const castle = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-6 150c40-20 150-20 178 0l12 34H-20z" fill="var(--hill)"/><path d="M22 60h34v92H22zM112 44h38v108h-38z" fill="#ffe2a6"/><path d="M50 82h68v70H50z" fill="#ffd084"/><path d="M138 44h12v108h-12zM48 60h8v92h-8zM108 82h10v70h-10z" fill="#1c123b" opacity=".13"/><path d="M50 82v-11h10v11h9V71h10v11h9V71h10v11h9V71h11v11z" fill="#ffd084"/><path d="M15 62l24-44 24 44zM104 46l27-50 27 50z" fill="#d8472f"/><path d="M39 18l24 44H48zM131-4l27 50h-16z" fill="#1c123b" opacity=".18"/><path d="M72 152v-24a13 13 0 0 1 26 0v24z" fill="#6b3a22"/><path class="win" d="M33 84a6 6 0 0 1 12 0v14H33zM124 70a7 7 0 0 1 14 0v16h-14zM60 98h9v13h-9zM100 98h8v13h-8z"/><path d="M131-4v-30" stroke="#6b3a22" stroke-width="4"/><path d="M133-34h32l-8 9 8 9h-32z" fill="var(--sun)"/></g>`;
const STARS = '<g class="night-only" fill="#fff"><circle cx="40" cy="50" r="2"/><circle cx="120" cy="24" r="2.500"/><circle cx="236" cy="60" r="2"/><circle cx="352" cy="34" r="2.500"/><circle cx="300" cy="84" r="2"/><circle cx="86" cy="100" r="2"/></g>';

// A wide picture: hills, the river, houses, on some of them the castle. The same name always gives the same picture.
const ROOFS = ['#d8472f', '#7a4fe0', '#0f9d8a']; const WALLS = ['#ffe9c4', '#ffd9d0', '#fff0c9'];
export function landscape(name = '', cls = '') {
  const n = [...name].reduce((sum, c) => sum * 31 + c.charCodeAt(0) >>> 0, 7);
  return `<svg class="landscape ${cls}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0h400v300H0z" fill="var(--sky1)"/><circle cx="${280 + n % 60}" cy="64" r="150" fill="var(--sky2)" opacity=".6"/>${STARS}${cloud(150 - n % 90, 84, 0.8)}
    <path d="M0 216c70-60 130-40 200-24s130-30 200-14v122H0z" fill="var(--hill)"/>${n % 3 ? '' : `<g transform="translate(30 108) scale(.62)">${castle(0, 0)}</g>`}<path d="M0 236c120-22 260 14 400-12v40H0z" fill="var(--river)"/><path d="M0 256c100-24 260-28 400 0v44H0z" fill="var(--land)"/>
    ${house(306, 176, 0.95, WALLS[n % 3], ROOFS[(n >> 3) % 3])}${n % 2 ? house(8, 184, 0.86, WALLS[(n >> 2) % 3], ROOFS[(n >> 5) % 3]) : tree(36, 268, 0.9)}${tree(276, 266, 0.8)}</svg>`;
}
// The head of a unit or of a story: the landscape with the unit's icon on a big button.
export const banner = (id, extra = '') => `<div class="banner">${landscape(id)}${extra || `<span class="banner-icon">${icon(unitIcon(id))}</span>`}</div>`;

// ---------- word plants: seedling, growing, in bloom ----------
const LEAVES = '<path d="M30 78c-19 0-23-13-23-19 15-1 23 6 23 19zM30 70c19 0 23-13 23-19-15-1-23 6-23 19z" fill="#56bd5d"/>';
export const PLANTS = [
  '<path d="M30 96V74" stroke="#3c9a4b" stroke-width="6" stroke-linecap="round"/><path d="M30 78c-15 0-19-10-19-16 13 0 19 5 19 16zM30 78c15 0 19-10 19-16-13 0-19 5-19 16z" fill="#56bd5d"/>',
  `<path d="M30 96V44" stroke="#3c9a4b" stroke-width="6" stroke-linecap="round"/>${LEAVES}<path d="M30 20c10 8 12 18 0 27-12-9-10-19 0-27z" fill="#ff7aa5"/><path d="M22 40c4 6 12 6 16 0l-3 9H25z" fill="#3c9a4b"/>`,
  `<path d="M30 96V44" stroke="#3c9a4b" stroke-width="6" stroke-linecap="round"/>${LEAVES}<g transform="translate(30 32)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-14" rx="10" ry="14" fill="#ff5f8f" transform="rotate(${a})"/>`).join('')}<circle r="9" fill="#ffc62b"/></g>`,
].map((body) => `<svg class="plant" viewBox="0 0 60 100" aria-hidden="true">${body}</svg>`);

// ---------- lesson ----------
export const balloon = (text, colour) => `<svg viewBox="0 0 120 210" aria-hidden="true"><path d="M46 142l6 30M74 142l-6 30M60 144v28" stroke="#8a5230" stroke-width="3"/><path d="M60 4c34 0 56 25 56 56 0 36-34 58-42 86H46C38 118 4 96 4 60 4 29 26 4 60 4z" fill="${colour}"/><path d="M60 4c18 0 28 25 28 56 0 36-14 58-17 86H49c-3-28-17-50-17-86 0-31 10-56 28-56z" fill="#fff" opacity=".18"/><path d="M88 12c17 9 28 27 28 48 0 36-34 58-42 86h-8c24-40 40-90 22-134z" fill="#1c123b" opacity=".14"/><text x="60" y="72" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" font-family="inherit">${text}</text><path d="M42 170h36l-4 26H46z" fill="#c98548"/><path d="M42 170h36v7H42z" fill="#8a5230"/></svg>`;
export const STAR = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l5 11 12 1.500-9 8 2.500 12L20 29.500 9.500 35.500l2.500-12-9-8L15 14z" fill="#ffc62b" stroke="#d99a00" stroke-width="2.500" stroke-linejoin="round"/><path d="M20 8l3 8-6 1z" fill="#fff" opacity=".7"/></svg>';
export const FLAME = '<svg class="flame" viewBox="0 0 40 46" aria-hidden="true"><path d="M20 1c3 8 15 13 15 27a15 15 0 0 1-30 1c0-7 4-10 6-15 2 2 3 4 4 6 4-5 6-11 5-19z" fill="#ff7a1a"/><path d="M20 20c2 5 8 7 8 14a8 8 0 0 1-16 0c0-6 6-8 8-14z" fill="#ffd23e"/></svg>';
export const CHEST = '<svg viewBox="0 0 240 220" aria-hidden="true"><ellipse cx="120" cy="206" rx="98" ry="12" fill="#1c123b" opacity=".3"/><g class="chest-box"><path class="chest-light" d="M44 104L0-20h240l-44 124z" fill="#ffe27a" opacity="0"/><path d="M34 104h172v82a14 14 0 0 1-14 14H48a14 14 0 0 1-14-14z" fill="#c8702c"/><path d="M34 104h172v18H34z" fill="#8f4517"/><path d="M168 104h38v82a14 14 0 0 1-14 14h-24z" fill="#1c123b" opacity=".16"/><path d="M54 104h20v96H54zM166 104h20v96h-20z" fill="#ffc62b"/><g class="chest-lid"><path d="M34 106V84c0-32 24-52 54-52h64c30 0 54 20 54 52v22z" fill="#e0853a"/><path d="M152 32c30 0 54 20 54 52v22h-34c4-30-2-58-20-74z" fill="#1c123b" opacity=".14"/><path d="M54 106V48c6-6 13-10 20-13v71zM166 106V35c8 3 14 7 20 13v58z" fill="#ffc62b"/><path d="M34 92h172v14H34z" fill="#d99a00"/><rect x="102" y="84" width="36" height="42" rx="9" fill="#ffc62b" stroke="#d99a00" stroke-width="4"/><circle cx="120" cy="101" r="6" fill="#6b3a22"/><path d="M117 103h6v12h-6z" fill="#6b3a22"/></g></g></svg>';
export const RAYS = `<svg class="rays" viewBox="-50 -50 100 100" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L-7-60H7z" fill="#fff" transform="rotate(${i * 30})"/>`).join('')}</svg>`;
