// Life on the road of the map: cars, the police, people and animals in little comic scenes.
// They come out from behind one stop and disappear behind the next one. The whole layer lies UNDER the stops and their names,
// and a scene only plays where neither a name nor the couple is in the way. What they say is in data/traffic.js.
import { both } from '../i18n.js';
import { esc } from '../ui.js';
import { roadLine } from './map.js';
import SAY from '../../data/traffic.js';

// ---------- who is on the road ---------- (0, 0) is the ground under the middle; everyone looks to the right
const DARK = 'fill="#1c123b"';
const shade = (w) => `<ellipse cy="1" rx="${w}" ry="3.500" ${DARK} opacity=".2"/>`;
const wheel = (x) => `<g class="wheel" style="transform-origin:${x}px -5px"><circle cx="${x}" cy="-5" r="5.500" fill="#221d33"/><circle cx="${x}" cy="-5" r="2.400" fill="#d9d5e6"/><path d="M${x} -9v8" stroke="#8a86a0" stroke-width="1.300"/></g>`;
const body = (colour, inside = '') => `${shade(24)}<g class="bob"><path d="M-23-7c-1-8 2-11 8-12l5-9c1-2 3-3 5-3H5c3 0 5 1 6 3l5 9c6 1 8 4 7 12z" fill="${colour}"/><path d="M-9-19l4-7c1-1 2-2 3-2h1v9zM2-28h3c2 0 3 1 4 2l4 7H2z" fill="#dff5ff"/>${inside}<path d="M-23-10h46v3h-46z" ${DARK} opacity=".18"/><circle cx="21" cy="-14" r="2.300" fill="#ffe27a"/></g>${wheel(-13)}${wheel(13)}`;
const driver = (skin, hair) => `<circle cx="6" cy="-22" r="3.800" fill="${skin}"/><path d="M2-23c0-6 8-6 8-1-3 0-5-1-8 1z" fill="${hair}"/>`;
const legs = (colour, shoe = '#221d33') => `<path class="leg a" d="M-3-14h5V0h-5z" fill="${colour}"/><path class="leg b" d="M-2-14h5V0h-5z" fill="${colour}"/><path class="leg a" d="M-3-2h7v3h-7z" fill="${shoe}"/><path class="leg b" d="M-2-2h7v3h-7z" fill="${shoe}"/>`;
const head = (skin) => `<circle cy="-36" r="7" fill="${skin}"/><circle cx="3.500" cy="-37" r="1.100" ${DARK}/><path d="M2-33c1 1 3 1 4 0" stroke="#1c123b" stroke-width="1.200" fill="none" stroke-linecap="round"/>`;
const duck = (x, size) => `<g transform="translate(${x}) scale(${size})"><g class="waddle"><path d="M-9-7c2 7 15 7 17-1 0-3-2-4-5-4H-2c-3 0-4-3-8-3 0 3 0 5 1 8z" fill="#fff" stroke="#d9d5e6"/><circle cx="6" cy="-15" r="4.500" fill="#2e8b57"/><path d="M10-16l6 2-6 1z" fill="#ff8a1f"/><circle cx="7" cy="-16" r="1" fill="#fff"/><path d="M-1-2v3M3-2v3" stroke="#ff8a1f" stroke-width="1.800"/></g></g>`;
const chick = (x) => `<g transform="translate(${x})"><g class="waddle"><circle cy="-5" r="4" fill="#ffd84d"/><circle cx="3" cy="-10" r="3" fill="#ffd84d"/><path d="M5.500-11l3.500 1-3.500 1z" fill="#ff8a1f"/><circle cx="4" cy="-10.500" r=".7" ${DARK}/></g></g>`;
const BIKE = '<g fill="none" stroke="#221d33" stroke-width="2"><circle cx="-11" cy="-8" r="7.500"/><circle cx="11" cy="-8" r="7.500"/></g><path d="M-11-8l7-11H7l4 11M-4-19l5 11L7-19M7-19l-1-5h4" fill="none" stroke="#0f9d8a" stroke-width="2.400"/>';
export const ACTORS = {
  red: body('#e23a3a', driver('#e0a070', '#5a3420')), yellow: body('#ffc62b', driver('#c98a5e', '#1c123b')), blue: body('#3a7bd8', driver('#ffd2ae', '#d8a03a')), green: body('#35a866', driver('#8d5a3a', '#1c123b')),
  police: body('#f4f6fb', `<path d="M-23-17H23l1 6h-47z" fill="#2456c4"/><g class="unflip"><text x="0" y="-11.800" text-anchor="middle" font-size="6" font-weight="800" fill="#fff" font-family="inherit">POLIZEI</text></g>${driver('#ffd2ae', '#2456c4')}<path class="light" d="M-5-35h9v5h-9z" fill="#3fa8ff"/>`),
  cop: `${shade(9)}${legs('#1d2f5e')}<path d="M-7-30H7l1 17H-8z" fill="#2456c4"/><path d="M-7-21H8v3H-8z" fill="#e9f04a"/><path class="arm" d="M1-28l9 9" stroke="#2456c4" stroke-width="4.500" stroke-linecap="round"/>${head('#ffd2ae')}<path d="M-8-39c0-8 15-8 16 0z" fill="#1d2f5e"/><path d="M4-41h8v2.500H4z" fill="#111a38"/><circle cx="2" cy="-43" r="1.700" fill="#ffc62b"/><path d="M1-34h6" stroke="#7a4a26" stroke-width="2.600" stroke-linecap="round"/>`,
  granny: `${shade(15)}${legs('#8a86a0', '#6b3a22')}<path d="M-8-30H6l3 20h-19z" fill="#b8508c"/><path d="M4-26l9 5" stroke="#b8508c" stroke-width="4" stroke-linecap="round"/><g transform="translate(-1 2)">${head('#ffd9bd')}<path d="M-7-37c-1-9 13-10 14-3-5-2-9 0-14 3z" fill="#e6e6ee"/><circle cx="-7" cy="-41" r="4" fill="#e6e6ee"/><circle cx="3.500" cy="-37" r="2.600" fill="none" stroke="#1c123b"/></g><path d="M12-22h4M13-22l-2 18M15-22l4 18M11-10h8" stroke="#8a86a0" stroke-width="2" fill="none"/><path d="M9-14h11v6H9z" fill="#e23a70"/><circle cx="11" cy="-2" r="2.500" ${DARK}/><circle cx="19" cy="-2" r="2.500" ${DARK}/>`,
  man: `${shade(9)}${legs('#4b5a86')}<path d="M-7-30H7l1 17H-8z" fill="#ff8a1f"/><path class="arm" d="M1-28l9 9" stroke="#e0700a" stroke-width="4.500" stroke-linecap="round"/>${head('#a96f48')}<path d="M-7-36c-1-10 14-11 14-3-5-1-9-1-14 3z" fill="#2b1a12"/>`,
  woman: `${shade(9)}${legs('#c98a5e', '#e23a70')}<path d="M-6-30H6l5 18H-10z" fill="#7a4fe0"/><path class="arm" d="M1-28l8 9" stroke="#6238c4" stroke-width="4" stroke-linecap="round"/>${head('#ffd2ae')}<path d="M-7-28c-3-14 0-17 7-16 5 0 7 3 7 6-6-1-9 1-9 10z" fill="#c9573a"/>`,
  ducks: `${shade(24)}${duck(16, 1)}${chick(0)}${chick(-10)}${chick(-20)}`, duck: shade(9) + duck(0, 1),
  dog: `${shade(13)}<g class="bob"><path class="tail" d="M-12-13c-5-2-6-7-4-10" stroke="#a8683a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-13-15h20c4 0 5 9 1 9h-20c-4 0-4-9-1-9z" fill="#c98548"/><path d="M5-22c6-3 11 0 12 4l3 1c1 4-3 5-7 4-5 0-8-4-8-9z" fill="#c98548"/><path d="M6-22c-4 1-5 6-3 9 3 0 5-4 5-8z" fill="#8a5230"/><circle cx="12" cy="-19" r="1.200" ${DARK}/><circle cx="20" cy="-16" r="1.700" ${DARK}/><path d="M13-11c4 3 9 3 12 0" stroke="#c8502c" stroke-width="4" fill="none" stroke-linecap="round"/></g><path class="leg a" d="M-11-7h4v7h-4zM4-7h4v7H4z" fill="#a8683a"/><path class="leg b" d="M-8-7h4v7h-4zM1-7h4v7H1z" fill="#a8683a"/>`,
  bike: `${shade(18)}${BIKE}<g class="bob"><path d="M-5-19l4-17h7l1 5 4 6" fill="none" stroke="#e23a70" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="leg a" d="M-4-20L4-13l-2 8" fill="none" stroke="#4b5a86" stroke-width="4" stroke-linecap="round"/><g transform="translate(3 -8)">${head('#e0a070')}<path d="M-8-38c0-9 15-9 16 0z" fill="#ffc62b"/></g></g>`,
  light: `${shade(6)}<path d="M-1.500-30h3V0h-3z" fill="#6d6389"/><path d="M-6-58H6v30H-6z" rx="3" fill="#221d33"/><circle class="lamp r" cy="-51" r="4"/><circle cy="-43" r="3" fill="#4b4560"/><circle class="lamp g" cy="-35" r="4"/>`,
};

// ---------- the scenes ---------- a, b: behind the stops on both sides; m: the free place between them. Positions along the road.
// go(actor, where, speed), wait(seconds), say(actor, words). `side` moves someone across the road.
const LANE = 5;
export const SCENES = {
  async chase({ add, go, wait, say }, { a, b, m }) {
    const bad = add('red', a); const cop = add('police', a, { cls: 'siren' });
    const away = go(bad, b, 95); await wait(0.7);
    const after = go(cop, m, 80); await after; say(cop, 'halt', 1.8); await away; await go(cop, b, 80);
    await wait(0.8); cop.go(a); go(cop, a, 100); say(cop, 'help', 1.4); await wait(0.8); // now it is the other way round
    await go(bad, m, 85); await say(bad, 'cap', 2.4); await go(bad, a, 85);
  },
  async granny({ add, go, wait, say, cross }, { a, b, m }) {
    const car = add('blue', a); const oma = add('granny', m + 26, { side: -34 });
    const over = cross(oma, 0, 13); await go(car, m - 14, 50); await over;
    await say(car, 'honk', 1.4); await say(oma, 'time', 2.2);
    const cop = add('cop', b); await go(cop, m + 44, 42); await say(cop, 'parking', 2.2); await say(car, 'butGranny', 1.8);
    go(cop, b, 34); await cross(oma, 36, 13); oma.leave(); await go(car, b, 60);
  },
  async ducks({ add, go, say, wait, cross }, { a, b, m }) {
    const car = add('yellow', a); const cop = add('cop', b); const family = add('ducks', m + 4, { side: -44 });
    await Promise.all([go(car, m - 34, 60), go(cop, m + 34, 48), cross(family, -14, 12)]);
    await say(cop, 'ducks', 2); await cross(family, 30, 15); await say(family, 'thanks', 1.8);
    family.leave(); await wait(0.3); await Promise.all([go(car, b, 65), go(cop, a, 45)]);
  },
  async slow({ add, go, say, wait }, { a, b, m }) {
    const car = add('green', a); const oma = add('granny', a, { side: 13 });
    const drive = go(car, m + 6, 17); await wait(1.5); say(car, 'thirty', 2.2); await wait(1);
    await go(oma, m + 4, 36); await say(oma, 'faster', 2.2); await Promise.all([go(oma, b, 40), drive.then(() => go(car, b, 22))]);
  },
  async red({ add, go, say, wait }, { a, b, m }) {
    const light = add('light', m + 10, { side: -20, cls: 'stop-now' }); const man = add('man', a); const cop = add('cop', b);
    await Promise.all([go(man, m - 16, 40), go(cop, m + 32, 40)]);
    await say(cop, 'red', 1.8); await say(man, 'nobody', 2); await say(cop, 'rules', 1.8);
    const duck = add('duck', a, { side: 12 }); await go(duck, m + 8, 42); say(cop, 'duckToo', 1.8); await go(duck, b, 42);
    light.set('go-now'); await wait(0.7); await Promise.all([go(man, b, 42), go(cop, a, 42)]); light.leave();
  },
  async push({ add, go, say }, { a, b, m }) {
    const car = add('yellow', a, { cls: 'smoke' }); const man = add('man', a - 34, { cls: 'pushing' });
    const roll = Promise.all([go(car, m, 19), go(man, m - 34, 19)]); const cop = add('cop', b);
    await roll; await say(man, 'noPetrol', 1.8); await go(cop, m + 38, 40); await say(cop, 'tooFast', 2); await say(man, 'funny', 1.6);
    go(cop, b, 60); await Promise.all([go(car, b, 26), go(man, b - 34, 26)]);
  },
  async sausage({ add, go, say, wait }, { a, b, m }) {
    const dog = add('dog', a); const cop = add('cop', a);
    await go(dog, m, 82); say(dog, 'woof', 1.2); await wait(0.5); const run = go(dog, b, 82); await wait(0.6); await go(cop, m, 62); await say(cop, 'sausage', 1.8); await run; go(cop, b, 62);
    await wait(1.4); const back = go(cop, a, 75); await wait(0.5); await go(dog, m, 68); await say(dog, 'more', 1.8); await back; await go(dog, a, 80);
  },
  async licence({ add, go, say, wait }, { a, b, m }) {
    const cop = add('cop', b); await go(cop, m + 34, 44); const car = add('red', a); await go(car, m - 8, 60);
    await say(cop, 'licence', 1.8); await say(car, 'pretzel', 2); await wait(0.3); await say(cop, 'goodTrip', 1.8);
    await Promise.all([go(car, b, 65), go(cop, b, 45)]);
  },
  async parking({ add, go, say, wait }, { a, b, m }) {
    const car = add('green', a); const man = add('woman', b); go(man, m + 44, 40); await go(car, m + 6, 55); say(car, 'fits', 1.6);
    for (const [to, speed] of [[-12, 26], [5, 22], [-9, 22], [2, 16], [-3, 14]]) { await go(car, m + to, speed, { back: to < 0 }); await wait(0.15); }
    await say(man, 'parked', 2.6); await Promise.all([go(car, a, 55), go(man, a, 40)]);
  },
  async bike({ add, go, say, wait, cross }, { a, b, m }) {
    const woman = add('woman', b); const walk = go(woman, m + 12, 30); const bike = add('bike', a); await wait(0.6);
    const ride = go(bike, m - 26, 48); say(bike, 'bell', 1.5); await Promise.all([walk, ride]);
    await cross(woman, -20, 70); say(woman, 'footpath', 2); await wait(1.2); go(bike, b, 85); await say(bike, 'noBrakes', 1.5); await cross(woman, 0, 40); await go(woman, a, 36);
  },
};
// In between, on other parts of the road: somebody just passes by.
const PASSING = [['red', 46], ['blue', 40], ['yellow', 52], ['green', 44], ['police', 40], ['man', 24], ['woman', 26], ['bike', 42], ['dog', 48], ['ducks', 14], ['granny', 13]];

// ---------- the stage ----------
const any = (list) => list[Math.floor(Math.random() * list.length)];
const shuffled = (list) => [...list].sort(() => Math.random() - 0.5);
const GONE = Symbol('the scene is over');
export function startTraffic(map, n, { only } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { line, stops } = roadLine(n);
  const layer = document.createElement('div'); layer.className = 'traffic'; layer.setAttribute('aria-hidden', 'true');
  map.querySelector('.stop').before(layer);
  const at = (s) => { const k = Math.max(0, Math.min(line.length - 1.001, s / 4)); const i = Math.floor(k); const f = k - i; return [line[i][0] + (line[i + 1][0] - line[i][0]) * f, line[i][1] + (line[i + 1][1] - line[i][1]) * f]; };
  let scale = 1; const jobs = new Set(); const busy = new Set();

  // Rectangles [left, top, right, bottom] in units of the map.
  const box = (el) => { const o = map.getBoundingClientRect(); const r = el.getBoundingClientRect(); return [(r.left - o.left) / scale, (r.top - o.top) / scale, (r.right - o.left) / scale, (r.bottom - o.top) / scale]; };
  const names = () => [...map.querySelectorAll('.stop-name, .stop-dot, .map-couple, .map-couple .couple-talk.on')].map(box);
  const hits = (r, list, gap = 0) => list.some((q) => r[0] < q[2] + gap && r[2] > q[0] - gap && r[1] < q[3] + gap && r[3] > q[1] - gap);
  const size = () => { scale = map.clientWidth / 400; layer.style.transform = `scale(${scale})`; };
  const view = () => { const top = map.getBoundingClientRect().top; return [(document.querySelector('.path-top')?.getBoundingClientRect().bottom || 0) - top, innerHeight - 90 - top].map((y) => y / scale); };

  // The parts of the road one can see now, with the middle of their longest free piece.
  function places() {
    const [top, bottom] = view(); const taken = names(); const list = [];
    for (let i = -1; i < n; i++) { // from the Deutsches Eck to the first stop, from stop to stop, from the last one up to the fortress
      const from = i < 0 ? 0 : stops[i]; const to = i < n - 1 ? stops[i + 1] : (line.length - 1) * 4;
      if (busy.has(i)) continue;
      let best = 0; let run = 0; let m = 0;
      for (let s = from; s <= to; s += 4) {
        const [x, y] = at(s);
        if (y - 50 > top && y + 12 < bottom && !hits([x - 24, y - 40, x + 24, y + 8], taken)) { run += 4; if (run > best) { best = run; m = s - run / 2; } } else run = 0;
      }
      if (best >= 16) list.push({ i, m, best, a: Math.max(from, m - 130), b: Math.min(to, m + 130) });
    }
    return list;
  }

  function stage(place) {
    const scene = { over: false }; const people = new Set(); busy.add(place.i);
    const job = (step) => new Promise((done, fail) => { jobs.add({ scene, step, done, fail }); });
    const draw = (p) => {
      const [x0, y0] = at(p.s); const [ax, ay] = at(p.s - 6); const [bx, by] = at(p.s + 6); const len = Math.hypot(bx - ax, by - ay) || 1;
      const nx = (by - ay) / len; const ny = -(bx - ax) / len; // across the road
      const right = nx < 0 ? -1 : 1; const x = x0 + nx * right * p.side; const y = y0 + ny * right * p.side + 6;
      const way = (bx - ax) * p.dir; if (Math.abs(way) > 2 && !p.hold) p.face = way > 0 ? 1 : -1;
      const tilt = p.wheels ? Math.max(-16, Math.min(16, (Math.atan2((by - ay) * p.dir, Math.abs(way)) * 57) * 0.28)) * p.face : 0;
      p.x = x; p.y = y; p.el.style.cssText = `transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px);z-index:${Math.round(y)}`;
      p.art.style.transform = `rotate(${tilt.toFixed(1)}deg) scaleX(${p.face})`; p.el.classList.toggle('left', p.face < 0);
    };
    const tools = {
      add(kind, s, { side, cls = '' } = {}) {
        const wheels = /red|yellow|blue|green|police|bike/.test(kind);
        const el = document.createElement('div'); el.className = `actor ${kind} ${cls}`;
        el.innerHTML = `<svg viewBox="-40 -64 80 68">${ACTORS[kind]}${cls === 'smoke' ? '<g class="puff" fill="#8a86a0"><circle cx="20" cy="-26" r="4"/><circle cx="24" cy="-33" r="5"/><circle cx="19" cy="-41" r="6"/></g>' : ''}</svg>`;
        const p = { el, art: el.firstElementChild, s, side: side ?? 0, lane: side === undefined, dir: s > place.m ? -1 : 1, face: 1, wheels, set: (c) => { el.className = `actor ${kind} ${c}`; }, leave: () => { el.classList.add('gone'); }, go: (to) => { p.dir = to > p.s ? 1 : -1; } };
        layer.append(el); people.add(p); draw(p); return p;
      },
      go(p, to, speed, { back = false } = {}) {
        p.dir = (to > p.s ? 1 : -1); p.hold = back; if (p.lane) p.side = to > p.s ? LANE : -LANE; p.el.classList.add('moving');
        return job((dt) => {
          const left = to - p.s; const step = speed * dt;
          if (Math.abs(left) <= step) { p.s = to; p.hold = false; p.el.classList.remove('moving'); draw(p); return true; }
          p.s += Math.sign(left) * step; draw(p); return false;
        });
      },
      cross(p, to, speed) {
        p.el.classList.add('moving');
        return job((dt) => { const left = to - p.side; const step = speed * dt; p.hold = true; p.face = left > 0 ? 1 : -1; const end = Math.abs(left) <= step; p.side = end ? to : p.side + Math.sign(left) * step; draw(p); if (end) p.el.classList.remove('moving'); return end; });
      },
      wait(seconds) { let left = seconds; return job((dt) => (left -= dt) <= 0); },
      // The bubble looks for a place that covers no name; without one it stays away.
      say(p, key, seconds) {
        const [de, bn, en] = SAY[key]; const el = document.createElement('div'); el.className = 'shout'; el.innerHTML = `<b lang="de">${esc(de)}</b><small>${esc(both(bn, en))}</small>`;
        layer.append(el); const w = el.offsetWidth; const h = el.offsetHeight; const taken = [...names(), ...[...layer.querySelectorAll('.shout')].filter((x) => x !== el).map(box)];
        const high = /cop|man|woman|granny|bike/.test(p.el.className) ? 48 : 38; const top = view()[0];
        const inside = (x) => Math.max(4, Math.min(396 - w, x));
        const spots = [[p.x - w / 2, p.y - high - h], [p.x - w * 0.8, p.y - high - h], [p.x - w * 0.2, p.y - high - h], [p.x + 28, p.y - 20 - h / 2], [p.x - 28 - w, p.y - 20 - h / 2], [p.x - w / 2, p.y + 12]].map(([x, y]) => [inside(x), y]);
        const free = (list) => spots.find(([x, y]) => y > top + 2 && !hits([x, y, x + w, y + h], list, 4));
        const others = [...people].filter((q) => q !== p).map((q) => [q.x - 16, q.y - 38, q.x + 16, q.y]);
        const spot = free([...taken, ...others]) || free(taken); // better not over the others either
        if (!spot) el.remove(); else el.style.cssText = `left:${spot[0]}px;top:${spot[1]}px`;
        return tools.wait(spot ? seconds : 0.5).then(() => el.remove(), (e) => { el.remove(); throw e; });
      },
    };
    const end = () => { scene.over = true; for (const j of [...jobs]) if (j.scene === scene) { jobs.delete(j); j.fail(GONE); } people.forEach((p) => p.el.remove()); busy.delete(place.i); };
    return { tools, scene, end, place };
  }
  async function perform(place, play) {
    const show = stage(place); shows.add(show);
    try { await play(show.tools, place); } catch (e) { if (e !== GONE) throw e; } finally { shows.delete(show); show.end(); }
  }
  const shows = new Set();
  // A promise nobody waits for any more may fail when a scene ends early; that is no error.
  const quiet = (play) => (tools, place) => play(Object.fromEntries(Object.entries(tools).map(([k, f]) => [k, (...x) => { const r = f(...x); if (r?.catch) r.catch(() => {}); return r; }])), place);

  const clock = { over: false }; const pause = (seconds) => { let left = seconds; return new Promise((done) => { jobs.add({ scene: clock, step: (dt) => (left -= dt) <= 0, done }); }); };
  async function comedy() {
    let bag = [];
    for (;;) {
      const list = places().sort((x, y) => y.best - x.best);
      if (list.length) { if (!bag.length) bag = shuffled(only || Object.keys(SCENES)); await perform(any(list.slice(0, 2)), quiet(SCENES[bag.pop()])); }
      await pause(list.length ? 1.6 : 0.8);
    }
  }
  async function passing() {
    let bag = [];
    for (;;) {
      await pause(1.2 + Math.random() * 2.5);
      const place = any(places()); if (!place || busy.size > 2) continue;
      if (!bag.length) bag = shuffled(PASSING);
      const [kind, speed] = bag.pop(); const up = Math.random() < 0.5;
      await perform(place, quiet(async ({ add, go }, { a, b }) => { const p = add(kind, up ? a : b); await go(p, up ? b : a, speed); }));
    }
  }

  let last = 0; let checked = 0;
  function frame(now) {
    if (!map.isConnected) return; // another page: everything ends here
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05); if (now - last < 24) return; last = now; // about 30 pictures a second are enough
    if (now - checked > 400) { checked = now; const [top, bottom] = view(); for (const show of [...shows]) { const y = at(show.place.m)[1]; if (y < top - 60 || y > bottom + 60) show.end(); } } // scrolled away
    for (const j of [...jobs]) if (j.step(dt)) { jobs.delete(j); j.done(); }
  }
  size(); new ResizeObserver(size).observe(map);
  requestAnimationFrame(frame); comedy(); if (!only) { passing(); passing(); }
}
