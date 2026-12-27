// The path of a level as a map: from the bank of the Rhine at the bottom up to the castle at the top, one stop per unit.
// The landscape is one drawing (400 units wide); the stops, names, boats and the couple are HTML on top of it.
import { house, tree, vines, castle, cloud } from '../art.js';

const STEP = 118; // from one stop to the next
const TOP = 400; const FOOT = 110;
const XS = [92, 212, 312, 222, 98, 150, 290, 206];
const RIVER = 8; // a bridge over the river every eight stops

export const mapHeight = (n) => TOP + (n - 1) * STEP + FOOT;
// The first unit is at the bottom.
export const stopAt = (i, n) => ({ x: XS[i % XS.length], y: mapHeight(n) - FOOT - i * STEP });
export const riversOf = (n) => Array.from({ length: Math.floor((n - 5) / RIVER) + 1 }, (_, k) => k * RIVER + 4).filter((i) => i < n - 1).map((i) => (stopAt(i, n).y + stopAt(i + 1, n).y) / 2 - 8);

// A smooth road through all stops.
function road(points) {
  let d = `M${points[0]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i - 1] || points[i]; const b = points[i]; const c = points[i + 1]; const e = points[i + 2] || c;
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c}`;
  }
  return d;
}

const HOUSES = [['#ffe9c4', '#d8472f'], ['#ffd9d0', '#7a4fe0'], ['#fff0c9', '#0f9d8a']];
export function mapSVG(n) {
  const height = mapHeight(n);
  const stops = Array.from({ length: n }, (_, i) => stopAt(i, n));
  const rivers = riversOf(n);
  const wet = (y) => rivers.some((r) => y > r - 74 && y < r + 70);
  const way = road([[24, height + 20], ...stops.map((p) => [p.x, p.y]), [204, 296]]);
  // Fields in two greens, then beside each stop, on the free side: a house, trees or vines.
  let land = '';
  for (let y = height, k = 0; y > 420; y -= 260, k++) land += `<path d="M0 ${y - 150}c70-${40 + k % 3 * 12} 130 30 200 6s140-40 200 4v${170}H0z" fill="var(--${k % 2 ? 'hill' : 'land2'})" opacity="${k % 2 ? 0.28 : 0.55}"/>`;
  const beside = stops.map(({ x, y }, i) => {
    const free = x < 200 ? 330 : 40;
    if (wet(y - 10) || i === n - 1) return '';
    const [wall, roof] = HOUSES[i % 3];
    return i % 4 === 0 ? house(free - 34, y + 16, 0.95, wall, roof) : i % 4 === 2 ? tree(free, y + 70, 1.05) + tree(free + 30, y + 88, 0.8) : i % 4 === 1 ? vines(x < 200 ? 296 : 6, y + 30) : tree(free, y + 60, 0.9);
  }).join('');
  const water = rivers.map((y) => `<g transform="translate(0 ${y})"><path d="M-10 46C90 76 150 18 230-2s120-10 180-52v-62C350-72 300-78 220-60S90 6-10-32z" fill="var(--river)"/><path d="M-10 46C90 76 150 18 230-2s120-10 180-52" fill="none" stroke="#fff" stroke-width="5" opacity=".5"/><path d="M0 8c90 26 150-30 230-48s110-6 170-44" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="26 34" opacity=".55"/></g>`).join('');
  const bridges = rivers.map((y) => `<g transform="translate(118 ${y + 2}) rotate(6)"><path d="M-36-48h11v98h-11zM27-48h11v98H27z" fill="#b8633b"/><path d="M-36-48h11v9h-11zM27-48h11v9H27z" fill="#e88a55"/></g>`).join('');
  return `<svg class="map-land" viewBox="0 0 400 ${height}" aria-hidden="true"><path d="M0 0h400v420H0z" fill="var(--sky1)"/><path d="M0 180h400v240H0z" fill="var(--sky2)" opacity=".6"/>${cloud(40, 120)}${cloud(290, 80, 0.75)}
    <path d="M0 330C60 250 130 300 200 268s150-40 200 30v200H0z" fill="var(--river2)" opacity=".45"/><path d="M0 410c50-60 110-96 200-96s160 40 200 90v240H0z" fill="var(--land2)"/><path d="M0 470c90-60 300-60 400-6v${height - 460}H0z" fill="var(--land)"/>${land}${water}${castle(122, 156)}
    <path d="${way}" fill="none" stroke="var(--roadd)" stroke-width="36" stroke-linecap="round" transform="translate(0 7)"/><path d="${way}" fill="none" stroke="var(--road)" stroke-width="36" stroke-linecap="round"/><path d="${way}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="2 17" stroke-linecap="round" opacity=".85"/>${bridges}${beside}</svg>`;
}
export const BOAT = '<svg viewBox="0 -30 76 52" aria-hidden="true"><path d="M0 0h74l-11 20H10z" fill="#fff"/><path d="M3 9h66l-6 11H10z" fill="#e23a70"/><path d="M14-14h36V0H14z" fill="#fff"/><path class="win" d="M19-10h7v7h-7zM30-10h7v7h-7zM41-10h6v7h-6z"/><path d="M54-26h7V0h-7z" fill="#ffc62b"/></svg>';
