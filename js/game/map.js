// The path of a level as a walk through Koblenz: from the Deutsches Eck at the bottom, over the Balduinbrücke, past churches,
// castles and vineyards, up to the fortress above the Rhine. One stop per unit.
// The landscape is one drawing (400 units wide); the stops, names, boats, gondolas and the couple are HTML on top of it.
import { house, tree, cloud } from '../art.js';

const STEP = 132; // from one stop to the next
const CROSSING = 330; // the same with a river in between
const TOP = 640; const FOOT = 498;
const XS = [96, 214, 312, 206, 76, 326, 262, 168];
const RIVER = 8; // a river every eight stops, after the fifth
const crosses = (i) => i % RIVER === 4;

// Every place counted from the first stop upwards; the first unit is at the bottom.
const climb = (i) => { let y = 0; for (let k = 0; k < i; k++) y += crosses(k) ? CROSSING : STEP; return y; };
export const mapHeight = (n) => TOP + climb(n - 1) + FOOT;
export const stopAt = (i, n) => ({ x: XS[i % XS.length], y: mapHeight(n) - FOOT - climb(i) });
// The y of every bridge.
export const riversOf = (n) => Array.from({ length: n - 1 }, (_, i) => i).filter(crosses).map((i) => stopAt(i, n).y - CROSSING / 2 + 6);

// The points the road goes through, from the Deutsches Eck up to the fortress.
function roadPoints(n) {
  const stops = Array.from({ length: n }, (_, i) => stopAt(i, n)); const start = stops[0].y;
  return [[112, start + 266], [62, start + 140], ...stops.flatMap((p, i) => (crosses(i) && i < n - 1
    ? [[p.x, p.y], [62, p.y - 92], [104, p.y - CROSSING / 2 + 5], [200, p.y - CROSSING / 2 + 4], [298, p.y - CROSSING / 2 + 3], [342, p.y - CROSSING + 88]] : [[p.x, p.y]])), [stops[n - 1].x < 200 ? 250 : 130, 470], [200, 390], [262, 318], [232, 262]];
}
// A smooth road through all points, as Bézier curves [from, handle, handle, to].
const curves = (points) => points.slice(1).map((c, i) => {
  const a = points[i - 1] || points[i]; const b = points[i]; const e = points[i + 2] || c;
  return [b, [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6], c];
});
const road = (points) => `M${points[0]}${curves(points).map(([, p, q, to]) => `C${p.join(' ')} ${q.join(' ')} ${to}`).join('')}`;
// The road for everything that moves on it: a point every 4 units, and where on it each stop is.
export function roadLine(n) {
  const fine = curves(roadPoints(n)).flatMap(([a, b, c, d]) => Array.from({ length: 40 }, (_, k) => { const t = k / 40; const u = 1 - t; return [0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); }));
  const line = [fine[0]]; let left = 4;
  for (let i = 1; i < fine.length; i++) {
    let [x, y] = fine[i - 1]; let far = Math.hypot(fine[i][0] - x, fine[i][1] - y);
    while (far >= left) { x += ((fine[i][0] - x) * left) / far; y += ((fine[i][1] - y) * left) / far; line.push([x, y]); far -= left; left = 4; }
    left -= far;
  }
  let from = 0;
  const stops = Array.from({ length: n }, (_, i) => { const p = stopAt(i, n); let best = from; for (let k = from; k < Math.min(line.length, from + 220); k++) if (Math.hypot(line[k][0] - p.x, line[k][1] - p.y) < Math.hypot(line[best][0] - p.x, line[best][1] - p.y)) best = k; from = best; return best * 4; });
  return { line, stops };
}

// ---------- sights ----------
// The brown signs that show visitors the sights in Germany. x: the middle, y: the upper edge.
const sign = (x, y, name) => { const w = name.length * 7.1 + 16; const left = Math.max(3, Math.min(397 - w, x - w / 2)); return `<g class="sight" transform="translate(${left} ${y})"><path d="M8 0h${w - 16}a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6z" fill="#7a4526" stroke="#fff" stroke-width="2"/><text x="${w / 2}" y="14.500" text-anchor="middle" font-size="12.500" font-weight="700" fill="#fff" font-family="inherit" textLength="${w - 16}">${name}</text></g>`; };
// The bridges of Koblenz in turn, and the river each of them crosses.
const BRIDGES = [['Balduinbrücke', 'Mosel'], ['Pfaffendorfer Brücke', 'Rhein'], ['Europabrücke', 'Mosel'], ['Südbrücke', 'Rhein']];
const at = (x, y, body, size = 1) => `<g transform="translate(${x} ${y}) scale(${size})">${body}</g>`; // x, y: the middle of the foot
const DARK = 'fill="#1c123b"';
const flag = (x, y, colours) => `<path d="M${x} ${y}v-34" stroke="#8a86a0" stroke-width="2.500"/>${colours.map((c, i) => `<path d="M${x + 1} ${y - 34 + i * 5}h19v5h-19z" fill="${c}"/>`).join('')}`;
const GERMAN = ['#22202c', '#e23a3a', '#ffc62b'];
// The emperor on his horse at the Deutsches Eck.
const RIDER = '<g fill="#3f8f80"><path d="M-31-24c2-16 14-20 26-19l19-3c4-10 9-17 17-18l3-6 4 5c5 4 8 10 9 15l-8 2-5-3c-3 6-5 14-8 19 2 8 1 15-4 19l3 16h-7l-5-15-24-1-7 16h-8l5-20c-4-4-5-7-5-11-5 5-4 14-10 20-3-6-2-13 5-16z"/><path d="M-9-44c-1-14 3-24 12-26-1-8 2-13 7-13s8 5 6 12c6 3 8 10 8 17l10-3 2 5-14 6c-3 7-6 13-4 21l-8 3c-6-3-7-9-6-15z"/><path d="M4-85l6-7 7 7z"/></g><path d="M-9-44c-14 6-19 16-17 27 8-2 15-8 19-15z" fill="#2f7468"/><path d="M-31-24c2-16 14-20 26-19l10-1c-18 4-26 10-28 21z" fill="#fff" opacity=".22"/>';
const ECK = `<ellipse cy="4" rx="104" ry="13" ${DARK} opacity=".18"/><path d="M-100-4c40-10 160-10 200 0v10c-40 9-160 9-200 0z" fill="#d9cdb8"/><path d="M-86-14c36-8 136-8 172 0v12c-36 8-136 8-172 0z" fill="#efe5d2"/><path d="M-66-24c30-6 102-6 132 0v12c-30 6-102 6-132 0z" fill="#d9cdb8"/><path d="M-52-70h104v50H-52z" fill="#b9ab93"/><path d="M-52-70h104v9H-52z" fill="#efe5d2"/>${[-45, -31, -17, -3, 11, 25, 39].map((x) => `<path d="M${x}-61h6v41h-6z" fill="#efe5d2"/>`).join('')}<path d="M20-70h32v50H20z" ${DARK} opacity=".12"/><path d="M-32-116h64v46h-64z" fill="#d9cdb8"/><path d="M-37-122h74v9h-74z" fill="#efe5d2"/><path d="M10-113h22v43H10z" ${DARK} opacity=".13"/><path d="M-20-100h30v20h-30z" fill="#b9ab93"/><path d="M-5-98l9 8-9 8-9-8z" fill="#3f8f80"/>${at(-3, -121, RIDER, 1.12)}`;
// The Balduinbrücke: a stone bridge with round arches. The road runs over it.
const ARCHES = [118, 164, 210, 256];
const bridge = (y) => `<g transform="translate(0 ${y})"><path d="M76 24h252v70H76z" fill="#b08a66"/><path d="M76 24h252v8H76z" ${DARK} opacity=".2"/>${ARCHES.map((x) => `<path d="M${x} 96V66a16 16 0 0 1 32 0v30z" fill="var(--river-deep)"/><path d="M${x - 3} 70a19 19 0 0 1 38 0" fill="none" stroke="#e6c9a2" stroke-width="5" stroke-dasharray="7 2"/>`).join('')}${[108, 154, 200, 246, 292].map((x) => `<path d="M${x - 4} 98V60l7-9 7 9v38z" fill="#d2ab80"/><path d="M${x + 3} 51l7 9v38h-7z" ${DARK} opacity=".16"/>`).join('')}<path d="M84 40h20M130 38h14M178 40h16M222 38h14M268 40h18M306 42h14M84 58h16M302 60h18" stroke="#8c6a4a" stroke-width="3" opacity=".6"/><path d="M70 90c60 12 200 12 264 0l4 16c-80 12-190 12-272 0z" fill="var(--river2)" opacity=".55"/></g>`;
const parapet = (y, k) => `<g transform="translate(0 ${y})"><path d="M78 15h248v13H78z" fill="#d2ab80"/><path d="M78 15h248v4H78z" fill="#f0d9b5"/><path d="M78-19h248v6H78z" fill="#d2ab80"/>${[96, 142, 188, 234, 280, 316].map((x) => `<path d="M${x} 16v-22" stroke="#4b4560" stroke-width="3"/><circle cx="${x}" cy="-9" r="4.500" fill="var(--sun)"/>`).join('')}${sign(202, 28, BRIDGES[k % 4][0])}</g>`;
// Liebfrauenkirche: two towers with round caps.
const tower = (x) => `<path d="M${x - 14}-112h28V0h-28z" fill="#fff4dc"/><path d="M${x + 4}-112h10V0H${x + 4}z" ${DARK} opacity=".12"/><path d="M${x - 17}-114h34v6h-34z" fill="#d8673a"/><path d="M${x - 14}-114c-3-15 6-18 9-25 1-4 5-5 5-10 0 5 4 6 5 10 3 7 12 10 9 25z" fill="#51607f"/><path d="M${x}-149v-14M${x - 4}-158h8" stroke="#e5a91c" stroke-width="2.500"/><path class="win" d="M${x - 5}-94a5 5 0 0 1 10 0v13h-10zM${x - 5}-60a5 5 0 0 1 10 0v13h-10z"/>`;
const CHURCH = `<ellipse cy="3" rx="60" ry="8" ${DARK} opacity=".16"/><path d="M-18-68h70V0h-70z" fill="#ffe9c4"/><path d="M-24-66l14-30h54l14 30z" fill="#51607f"/><path class="win" d="M34-46a5 5 0 0 1 10 0v24H34z"/>${tower(-28)}${tower(16)}<path d="M-14-68L-6-84l8 16z" fill="#fff4dc"/><path d="M-14-68H2V0h-16z" fill="#fff4dc"/><path d="M-12 0v-22a6 6 0 0 1 12 0V0z" fill="#6b3a22"/><circle cx="-6" cy="-46" r="6" class="win"/>`;
// A castle on its rock, like Stolzenfels.
const teeth = (x, y, w) => `<path d="M${x} ${y}h${w}v-9h-6v5h-5v-5h-6v5h-5v-5h-6v5h-5v-5h-${Math.max(2, w - 33)}z"/>`;
const ROCK = `<path d="M-78 6c6-30 18-44 30-52 14-14 34-14 50-14 24 0 40 12 50 30 12 14 22 24 26 36z" fill="var(--hill)"/><path d="M-30-44l14 26-6 22h34l-4-20 16-30z" fill="#a99a92"/><path d="M4-48l-2 28 10 24h14l-8-24 6-28z" ${DARK} opacity=".18"/>`;
const CASTLE = `${ROCK}<g fill="#f3c565"><path d="M-44-104h26v60h-26zM-18-86h50v42h-50zM32-122h22v80H32z"/>${teeth(-46, -104, 30)}${teeth(-18, -86, 50)}${teeth(30, -122, 26)}</g><path d="M-26-104h8v60h-8zM22-86h10v42H22zM46-122h8v80h-8z" ${DARK} opacity=".14"/><path d="M-4-120h16v34H-4z" fill="#ffe0a0"/><path d="M-8-118L4-142l12 24z" fill="#4d6a9e"/><path class="win" d="M-36-88a4 4 0 0 1 8 0v12h-8zM-10-72h7v11h-7zM6-72h7v11H6zM39-106a4 4 0 0 1 8 0v12h-8z"/><path d="M-3-44v-12a7 7 0 0 1 14 0v12z" fill="#6b3a22"/>${flag(43, -131, ['#e23a3a', '#fff'])}`;
// The palace of the prince-electors.
const PALACE = `<ellipse cy="3" rx="66" ry="7" ${DARK} opacity=".16"/><path d="M-60-40H60V0H-60z" fill="#fffaf0"/><path d="M-63-46H63v8H-63z" fill="#e2d3bb"/><path d="M-56-60H56l7 14H-63z" fill="#7d88a8"/><path class="win" d="M-52-31h7v12h-7zM-39-31h7v12h-7zM32-31h7v12h-7zM45-31h7v12h-7zM-52-13h7v13h-7zM-39-13h7v13h-7zM32-13h7v13h-7zM45-13h7v13h-7z"/><path d="M-26-46h52V0h-52z" fill="#f1e4cc"/><path d="M-30-46L0-66l30 20z" fill="#fffaf0"/><path d="M-20-44h5V0h-5zM-9-44h5V0h-5zM4-44h5V0H4zM15-44h5V0h-5z" fill="#fff"/><path d="M-3-22h6V0h-6z" fill="#6b3a22"/>`;
const FOUNTAIN = `<ellipse cy="4" rx="34" ry="8" ${DARK} opacity=".16"/><path d="M-32-12h64l-6 16h-52z" fill="#b9ab93"/><ellipse cy="-12" rx="32" ry="8" fill="#e6dcc8"/><ellipse cy="-12" rx="26" ry="5" fill="var(--river)"/><path d="M-6-36H6v24H-6z" fill="#d9cdb8"/><g fill="#3f8f80"><circle cy="-60" r="6"/><path d="M-6-54H6l3 18H-9z"/></g><path d="M7-58c14-2 20 14 21 42" fill="none" stroke="#dff5ff" stroke-width="3" stroke-linecap="round"/>`;
const wood = (x, y, wide = 3) => Array.from({ length: wide * 2 }, (_, i) => tree(x + (i % wide) * 24 + (i >= wide ? 12 : 0), y + (i >= wide ? 15 : 0), 0.72 + (i * 7 % 4) * 0.09)).join('');
const town = (x, y) => house(x + 50, y - 78, 0.72, '#ffe9c4', '#c9573a') + house(x, y - 66, 0.8, '#ffd9d0', '#8a4a2f') + house(x + 82, y - 58, 0.72, '#fff0c9', '#c9573a');
const vineyard = (x, y) => `<path d="M${x - 8} ${y + 20}c10-66 40-84 64-84s58 26 72 84z" fill="var(--hill)"/>${[0, 1, 2, 3].map((r) => `<path d="M${x + 6 + r * 7} ${y + 8 - r * 17}c${30 - r * 6}-10 ${64 - r * 12}-10 ${96 - r * 17} 0" fill="none" stroke="#c9d45a" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 10"/>`).join('')}`;

// The cable car: from the bank of the river up to a station on the hill. The gondolas are HTML, see cars().
const mast = (x, y, h) => `<path d="M${x - 9} ${y}l7-${h}h4l7 ${h}" fill="none" stroke="#6d6389" stroke-width="4"/><path d="M${x - 14} ${y - h}h28" stroke="#4b4560" stroke-width="6" stroke-linecap="round"/>`;
const station = (x, y) => `<ellipse cx="${x}" cy="${y + 2}" rx="36" ry="6" ${DARK} opacity=".16"/><path d="M${x - 30} ${y - 26}h60v26h-60z" fill="#dff5ff"/><path d="M${x - 38} ${y - 26}c10-22 66-22 76 0z" fill="#e23a3a"/><path d="M${x - 14} ${y - 20}h28v20h-28z" fill="#4b4560"/>`;
const cable = ([ax, ay], [bx, by]) => `<path d="M${ax} ${ay}Q${(ax + bx) / 2} ${(ay + by) / 2 + 34} ${bx} ${by}" fill="none" stroke="#4b4560" stroke-width="2.500"/>`;
// Where the cable cars go: always over the river to the hill beside the next stops, and at the end up to the fortress.
const linesOf = (n) => [...riversOf(n).map((y) => [[52, y - 150], [350, y - 345]]).filter((l, k) => k % 2 === 1), [[46, 516], [230, 236]]];
export const GONDOLA = '<svg viewBox="-16 -10 32 40" aria-hidden="true"><path d="M0-8V6" stroke="#4b4560" stroke-width="3"/><path d="M-13 6h26a3 3 0 0 1 3 3v12a7 7 0 0 1-7 7H-9a7 7 0 0 1-7-7V9a3 3 0 0 1 3-3z" fill="#e23a3a"/><path class="win" d="M-12 10h10v9h-10zM2 10h10v9H2z"/></svg>';
// The gondolas as [x1, y1, x2, y2] in units of the map: one up, one down.
export const cars = (n) => linesOf(n).flatMap(([[ax, ay], [bx, by]]) => [[ax, ay, bx, by], [bx, by, ax, ay]]);

// ---------- the whole map ----------
// The river comes from the upper left, runs under the bridge and leaves on the right.
const river = (y, k) => `<g transform="translate(0 ${y})"><path d="M-4-126C60-150 150-128 226-112c70 14 92 30 96 70 3 34 30 66 82 74v84c-90 6-170 2-250-14-58-12-72-36-76-84-3-36-30-54-82-58z" fill="var(--bank)"/><path d="M-4-118C60-140 150-118 222-103c64 13 86 30 90 66 3 38 36 70 92 78v66c-90 6-166 2-244-14-54-11-68-34-72-80-3-40-34-60-92-64z" fill="url(#mapRiver)"/><g fill="none" stroke="#fff" stroke-linecap="round" opacity=".6"><path d="M14-98c40-12 90-4 130 6M60-78c30-4 60 2 84 8M210-84c30 8 50 16 60 34M150-52c40 0 80 6 106 20M130 116c40 10 84 12 130 10M190 130c40 6 80 4 110 0M330 92c20 8 40 12 60 14M104-30c20-6 40-6 60-4" stroke-width="3.500" stroke-dasharray="30 18 12 26"/></g><text transform="translate(112 -86) rotate(8)" font-weight="800" font-size="17" fill="#fff" letter-spacing="2" font-family="inherit">${BRIDGES[k % 4][1]}</text></g>`;
const hills = (y, k) => `<path d="M0 ${y}C60 ${y - 60 - k % 3 * 14} 130 ${y - 10} 210 ${y - 34}S350 ${y - 84} 400 ${y - 30}v210H0z" fill="var(--${k % 2 ? 'land2' : 'hill'})" opacity="${k % 2 ? 0.5 : 0.3}"/>`;
const FLOWERS = ['#ff7aa5', '#ffffff', '#ffd84d'];
const flowers = (x, y, k) => [[0, 0], [13, 7], [25, -2], [8, 15], [31, 12]].map(([a, b], i) => `<circle cx="${x + a}" cy="${y + b}" r="3" fill="${FLOWERS[(i + k) % 3]}"/>`).join('');

export function mapSVG(n) {
  const height = mapHeight(n);
  const stops = Array.from({ length: n }, (_, i) => stopAt(i, n));
  const rivers = riversOf(n);
  const way = road(roadPoints(n));
  let land = '';
  for (let y = height - 200, k = 0; y > 700; y -= 210, k++) land += hills(y, k);
  // Beside each stop, on the side without its name: a sight, houses, vines or a wood.
  const far = [CHURCH, CASTLE, PALACE];
  const beside = stops.map(({ y }, i) => {
    if (i === n - 1) return '';
    const k = Math.floor(i / RIVER);
    return [
      () => flowers(20, y + 36, i) + wood(318, y + 34, 3),
      () => at(338, y + 46, k % 3 === 1 ? CASTLE : CHURCH, k % 3 === 1 ? 0.9 : 0.7) + sign(334, y + 53, k % 3 === 1 ? 'Schloss Stolzenfels' : 'Liebfrauenkirche'),
      () => (k % 2 ? vineyard(2, y + 30) : town(-6, y + 34)),
      () => (k % 2 ? town(276, y + 34) + sign(330, y + 42, 'Altstadt') : at(336, y + 30, PALACE, 0.98) + sign(330, y - 66, 'Kurfürstliches Schloss')) + flowers(20, y + 24, i),
      () => (i < n - 1 ? vineyard(272, y + 40) : ''),
      () => (k % 2 ? station(52, y + 22) : at(58, y + 24, FOUNTAIN, 1.15) + sign(60, y + 34, 'Schängelbrunnen')) + wood(136, y + 10, 2),
      () => (k % 2 ? `<path d="M290 ${y - 12}c14-26 36-30 62-30s40 4 60 14v34c-40 6-90 6-122-18z" fill="var(--hill)"/>` : at(352, y + 26, far[(k + 1) % 3], 0.62)) + flowers(30, y + 40, i),
      () => wood(14, y + 30, 3),
    ][i % RIVER]();
  }).join('');
  const lines = linesOf(n);
  const last = height - FOOT; // the first stop: below it the Deutsches Eck, where the two rivers meet
  const shore = last + 94;
  const eck = `<path d="M0 ${shore + 96}c70 18 104 34 126 74 16 34 38 62 76 84 40-20 66-50 84-86 22-40 56-56 114-70v300H0z" fill="var(--bank)"/><path d="M0 ${shore + 108}c64 16 96 32 116 70 18 38 44 70 86 92 44-20 74-54 92-92 20-38 50-54 106-66v300H0z" fill="url(#mapRiver)"/><path d="M116 ${shore + 178}c18 38 44 70 86 92 44-20 74-54 92-92-20 30-50 58-92 74-42-16-68-44-86-74z" fill="#cdbfa8"/>
    <g fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".6" stroke-dasharray="30 18 12 26"><path d="M6 ${shore + 150}c50 12 74 32 92 70M10 ${shore + 216}c40 10 70 34 104 66M396 ${shore + 156}c-46 12-70 30-88 64M390 ${shore + 224}c-40 8-72 32-104 62M90 ${shore + 318}c60 26 160 26 226 0M150 ${shore + 350}c30 8 70 8 100 0"/></g>
    <g font-family="inherit" font-weight="800" font-size="17" fill="#fff" opacity=".95" letter-spacing="2"><text transform="translate(16 ${shore + 258}) rotate(24)">Mosel</text><text transform="translate(318 ${shore + 284}) rotate(-28)">Rhein</text></g>
    ${wood(270, shore + 60, 3)}${town(-4, shore + 84)}${[150, 276].map((x) => flag(x, shore + 206, GERMAN)).join('')}${at(214, shore + 226, ECK, 0.92)}${sign(214, shore + 238, 'Deutsches Eck')}`;
  return `<svg class="map-land" viewBox="0 0 400 ${height}" aria-hidden="true"><defs><linearGradient id="mapSky" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient><linearGradient id="mapRiver" x2="1" y2="1"><stop offset="0" style="stop-color:var(--river2)"/><stop offset=".55" style="stop-color:var(--river)"/><stop offset="1" style="stop-color:var(--river-deep)"/></linearGradient><linearGradient id="mapLand" x2="0" y2="1"><stop offset="0" style="stop-color:var(--land2)"/><stop offset="1" style="stop-color:var(--land)"/></linearGradient></defs>
    <path d="M0 0h400v560H0z" fill="url(#mapSky)"/><circle cx="66" cy="92" r="30" fill="var(--sun)"/><circle cx="66" cy="92" r="46" fill="var(--sun)" opacity=".25"/><g class="night"><circle cx="79" cy="82" r="26" fill="var(--sky1)"/>${[[24, 40], [118, 34], [170, 96], [216, 40], [150, 200], [40, 190], [230, 176], [360, 130], [380, 30], [84, 250], [196, 236]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.4 + i % 3 * 0.6}" fill="#fff"/>`).join('')}</g>${cloud(250, 60, 0.9)}${cloud(120, 150, 0.6)}
    <path d="M0 400C50 300 90 340 140 280s90-30 130-60 80-20 130 30v300H0z" fill="var(--far)" opacity=".7"/>
    <path d="M0 620c0-90 40-130 90-170 34-28 40-90 70-128 26-34 60-60 110-60h130v420H0z" fill="var(--hill)"/><path d="M270 262h130v300c-60-30-110-90-120-150-6-50-18-100-10-150z" ${DARK} opacity=".1"/>
    <path d="M176 330l34-54h190v60c-50 14-60-6-96 4s-40 40-70 34-30-30-58-44z" fill="#a99a92"/><path d="M210 276l-10 40 22 30 8-40zM262 276l-6 34 18 28 10-40zM330 276l-8 26 20 30 6-40z" ${DARK} opacity=".16"/>
    <path d="M-2 640c90-80 260-70 404-30v${height - 600}H-2z" fill="url(#mapLand)"/>${land}
    <g transform="translate(300 278)"><path d="M-84-46H104V4H-84z" fill="#e8c98f"/><path d="M-84-46H104v9H-84z" fill="#fff0cf"/><path d="M-84-14H104V4H-84z" ${DARK} opacity=".1"/><path d="M-60-84h54v40h-54zM22-92h70v48H22z" fill="#f3dbae"/><path d="M-66-82l10-18h46l10 18zM14-90l14-22h58l14 22z" fill="#51607f"/><path d="M-6-66h28v24H-6z" fill="#e8c98f"/><path class="win" d="M-52-74h8v12h-8zM-37-74h8v12h-8zM-22-74h8v12h-8zM32-80h9v13h-9zM50-80h9v13h-9zM68-80h9v13h-9zM-70-28h8v10h-8zM-48-28h8v10h-8zM-26-28h8v10h-8zM18-28h8v10h-8zM40-28h8v10h-8zM62-28h8v10h-8zM84-28h8v10h-8z"/><path d="M-10 4v-24a10 10 0 0 1 20 0V4z" fill="#6b3a22"/>${flag(8, -66, GERMAN)}${flag(60, -110, ['#e23a3a', '#fff'])}</g>
    <path d="M236 128v72M372 128v52" stroke="#6d6389" stroke-width="3"/>${sign(302, 110, 'Festung Ehrenbreitstein')}
    ${rivers.map(river).join('')}${eck}${rivers.map(bridge).join('')}
    <path d="${way}" fill="none" stroke="var(--roadd)" stroke-width="35" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 6)"/><path d="${way}" fill="none" stroke="var(--road)" stroke-width="33" stroke-linecap="round" stroke-linejoin="round"/><path d="${way}" fill="none" stroke="var(--roadd)" stroke-width="22" stroke-dasharray="3 9" opacity=".35"/><path d="${way}" fill="none" stroke="#fff" stroke-width="3.500" stroke-dasharray="2 17" stroke-linecap="round" opacity=".9"/>
    ${rivers.map(parapet).join('')}${beside}${wood(20, 600, 3)}${wood(306, 470, 3)}${wood(330, 560, 2)}${rivers.some((y) => Math.abs(y - 317 - 600) < 130) ? '' : at(336, 640, CHURCH, 0.7)}
    ${lines.map(([a, b], i) => `${i === lines.length - 1 ? station(a[0], a[1] + 28) + mast(148, 420, 66) : station(b[0], b[1] + 28)}${cable(a, b)}${sign(a[0] + 20, a[1] + 33, 'Seilbahn Koblenz')}`).join('')}</svg>`;
}
export const BOAT = '<svg viewBox="0 -30 76 52" aria-hidden="true"><path d="M0 0h74l-11 20H10z" fill="#fff"/><path d="M3 9h66l-6 11H10z" fill="#e23a70"/><path d="M14-14h36V0H14z" fill="#fff"/><path class="win" d="M19-10h7v7h-7zM30-10h7v7h-7zM41-10h6v7h-6z"/><path d="M54-26h7V0h-7z" fill="#ffc62b"/></svg>';
