// The couple of the app: Herr Brezel and Frau Jilapi, two hand-drawn cartoon people who quarrel, tease, laugh and make up.
// couple('happy') returns the drawing; wake(root) sets every couple with data-play in motion;
// comment(root, ok, tip) answers an exercise. What they say is in data/jokes.js and data/tips.js.
// Everything that moves is a CSS variable or a data attribute; the movements themselves are in css/world.css.
import { both, twin } from './i18n.js';
import { esc, bold } from './ui.js';
import { unitTip } from './tips.js';
import { SCENES, RIGHT, WRONG, ASIDE, WOW, HELLO, ENDS, ENDS_OF } from '../data/jokes.js';

// ---------- the drawing ----------
const mouth = (lip,big)=>`<g class="m smile"><path d="M-21-7C-10-2 10-2 21-7 18 12-18 12-21-7z" fill="#fff" stroke="${lip}" stroke-width="4.500" stroke-linejoin="round"/></g><g class="m talk"><g class="flap"><ellipse rx="14" ry="11" fill="#5e1226" stroke="${lip}" stroke-width="4.500"/><path d="M-9-6h18v4H-9z" fill="#fff"/><ellipse cy="6" rx="8" ry="4" fill="#f0788a"/></g></g><g class="m laugh"><path d="M-25-10H25C26 20-26 20-25-10z" fill="#5e1226" stroke="${lip}" stroke-width="4.500" stroke-linejoin="round"/><path d="M-21-8h42l-2 7h-38z" fill="#fff"/><path d="M-12 9c5-8 19-8 24 0-5 6-19 6-24 0z" fill="#f0788a"/></g><g class="m tongue"><path d="M-17-5C-8 1 8 1 17-5" fill="none" stroke="${lip}" stroke-width="5" stroke-linecap="round"/><path d="M-4-1h15v12c0 9-15 9-15 0z" fill="#f0788a" stroke="${lip}" stroke-width="2.500"/><path d="M3.500 1v9" stroke="${lip}" stroke-width="1.800"/></g><g class="m sad"><path d="M-14 7C-7-5 7-5 14 7" fill="none" stroke="${lip}" stroke-width="6" stroke-linecap="round"/></g><g class="m grr"><rect x="-20" y="-9" width="40" height="18" rx="8" fill="#fff" stroke="${lip}" stroke-width="4.500"/><path d="M-20 0h40M-9-8V8M0-8V8M9-8V8" stroke="${lip}" stroke-width="2"/></g><g class="m oh"><ellipse rx="8" ry="10" fill="#5e1226" stroke="${lip}" stroke-width="4.500"/></g>`;
const eye = (x,c,r,lash)=>`<g transform="translate(${x} 84)"><g class="e open"><g class="bl2"><ellipse rx="${r+3}" ry="${r+4}" fill="#fff"/><ellipse class="pu" rx="${r-2}" ry="${r}" fill="${c}"/><circle class="pu" cx="3" cy="-4" r="3" fill="#fff"/>${lash?`<path d="M${-r-4}-3C${-r}${-r-6} ${r}${-r-6} ${r+4}-3" fill="none" stroke="#221116" stroke-width="4" stroke-linecap="round"/><path d="M${lash*(r+3)}-5l${lash*7}-6" stroke="#221116" stroke-width="4" stroke-linecap="round"/>`:''}</g></g><path class="e shut" d="M-10 4C-6-7 6-7 10 4" fill="none" stroke="#221116" stroke-width="5" stroke-linecap="round"/><g class="e dot"><circle r="3.500" fill="#221116"/></g><g class="e swirl"><circle r="${r+4}" fill="#fff"/><path d="M0 0c3-3 6 1 4 4s-9 3-10-2 5-10 11-8 9 9 5 14" fill="none" stroke="#221116" stroke-width="2.800" stroke-linecap="round"/></g><g class="e lid"><ellipse rx="${r+3}" ry="${r+3}" fill="#fff"/><ellipse class="pu" cy="3" rx="${r-2}" ry="${r-2}" fill="${c}"/><path d="M${-r-5} 0C${-r-5}${-r-8} ${r+5}${-r-8} ${r+5} 0z" fill="${lash?'#c08055':'#a5633d'}"/><path d="M${-r-5} 0h${2*r+10}" stroke="#221116" stroke-width="4" stroke-linecap="round"/></g></g>`;
const GLASSES = `<g fill="#cfe9ff" fill-opacity=".28" stroke="#17131c" stroke-width="3.500" stroke-linejoin="round"><path d="M55 72l8-6h24l8 8-3 18-10 11H66L56 92z"/><path d="M145 72l-8-6h-24l-8 8 3 18 10 11h16l10-11z"/><path d="M95 78c3-4 7-4 10 0M55 76l-10-3M145 76l10-3" fill="none"/></g><path d="M64 76l8-5M118 76l8-5" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
const arm = (s,c,d,skin,x='')=>`<g class="a${s>0?'r':'l'}"><path d="M${100+s*48} 186q${s*14} 18 ${s*12} 38" fill="none" stroke="${d}" stroke-width="27" stroke-linecap="round"/><path d="M${100+s*48} 186q${s*14} 18 ${s*12} 38" fill="none" stroke="${c}" stroke-width="22" stroke-linecap="round"/><circle cx="${100+s*61}" cy="238" r="11" fill="${skin}"/>${x}</g>`;
const HIM = `<g class="who him"><ellipse cx="100" cy="284" rx="62" ry="7" fill="#1c123b" opacity=".18"/><g class="hop"><g class="legs"><path d="M80 244v28M120 244v28" stroke="#3b3a4d" stroke-width="25"/><path d="M62 284c0-14 12-16 32-14v14zM138 284c0-14-12-16-32-14v14z" fill="#f4f1ea"/><path d="M60 281h34v4H60zM106 281h34v4h-34z" fill="#e23a70"/></g><g class="knee"><path d="M80 248q-6 14-34 13" stroke="#3b3a4d" stroke-width="23" fill="none" stroke-linecap="round"/><path d="M118 246h36v16" stroke="#3b3a4d" stroke-width="23" fill="none" stroke-linejoin="round"/><path d="M142 262c0-10 30-10 34 0z" fill="#f4f1ea"/><path d="M142 259h34v4h-34z" fill="#e23a70"/></g>
<g class="lean"><path d="M58 168c-22 8-24 46-20 86 30 7 94 7 124 0 4-40 2-78-20-86z" fill="#2e2936"/><path d="M142 168c22 8 24 46 20 86-10 2-20 4-32 5 8-30 6-66-6-91z" fill="#1f1b26"/><path d="M38 204c18 6 40 7 56 5M106 209c18 2 40 0 57-5M38 230c18 6 40 7 56 5M106 235c18 2 40 0 57-5" fill="none" stroke="#4b4457" stroke-width="3" stroke-linecap="round"/><path d="M84 166h32l-8 40-8 6-8-6z" fill="#7b3450"/><path d="M100 206v53" stroke="#4b4457" stroke-width="4"/><path d="M70 212l-5 30" stroke="#e8323c" stroke-width="6" stroke-linecap="round"/><path d="M52 178c22 26 74 26 96 0-6-14-20-18-48-18s-42 4-48 18z" fill="#7b3450"/><path d="M60 176c18 16 62 16 80 0" fill="none" stroke="#5d2239" stroke-width="4" stroke-linecap="round"/>
<g class="cross"><path d="M46 192c10 34 62 36 88 26M154 192c-10 30-50 40-82 32" fill="none" stroke="#4b4457" stroke-width="27" stroke-linecap="round"/><path d="M46 192c10 34 62 36 88 26M154 192c-10 30-50 40-82 32" fill="none" stroke="#2e2936" stroke-width="22" stroke-linecap="round"/><circle cx="140" cy="214" r="10" fill="#b8734a"/></g>
${arm(-1,'#2e2936','#4b4457','#b8734a','<g class="phone"><path d="M20 236h38v26H20z" fill="#17131c"/><path d="M23 239h32v20H23z" fill="#8fd3ff"/></g>')}${arm(1,'#2e2936','#4b4457','#b8734a',`<g class="flw"><path d="M161 238l4 40" stroke="#3c9a4b" stroke-width="5" stroke-linecap="round"/><g transform="translate(166 284)">${[0,72,144,216,288].map(a=>`<ellipse cy="-10" rx="8" ry="11" fill="#ff5f8f" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="#ffc62b"/></g></g><g class="jilapi" transform="translate(163 256)" fill="none" stroke-linecap="round"><path d="M0 0c6-6 13 1 8 8s-19 6-21-4 10-21 22-17 18 18 9 28-26 12-34 1" stroke="#c8560a" stroke-width="9"/><path d="M0 0c6-6 13 1 8 8s-19 6-21-4 10-21 22-17 18 18 9 28-26 12-34 1" stroke="#ffa21f" stroke-width="5"/></g>`)}
<g class="head"><circle cx="45" cy="100" r="12" fill="#a5633d"/><circle cx="155" cy="100" r="12" fill="#a5633d"/><path d="M48 78c0-42 104-42 104 0v30c0 36-24 54-52 54s-52-18-52-54z" fill="#b8734a"/>
<path d="M46 84h7c1 16 8 27 20 29 10-7 19-7 27-4 8-3 17-3 27 4 12-2 19-13 20-29h7l1 28c0 42-26 64-55 64s-55-22-55-64z" fill="#1d1619"/><path d="M60 146c8 12 20 19 34 21M140 146c-4 7-9 12-16 16" fill="none" stroke="#3b2f33" stroke-width="4" stroke-linecap="round"/>
<g class="fc"><path d="M91 100c0 10 18 10 18 0" fill="#a5633d"/><ellipse cx="100" cy="98" rx="11" ry="8" fill="#c98459"/>${eye(76,'#2a1712',8)}${eye(124,'#2a1712',8)}<g class="glas">${GLASSES}</g><g class="brl"><path d="M60 60c8-7 20-7 28-2" fill="none" stroke="#1d1619" stroke-width="8" stroke-linecap="round"/></g><g class="brr"><path d="M140 60c-8-7-20-7-28-2" fill="none" stroke="#1d1619" stroke-width="8" stroke-linecap="round"/></g><g transform="translate(100 132)">${mouth('#c4655f')}</g></g>
<path d="M45 88C34 54 42 28 64 24 72 4 108-4 126 10c24-2 40 20 34 46 2 14-1 24-6 32l-5-22c-4-14-14-20-26-18-20 4-42 2-56-4-10 6-15 16-17 26z" fill="#1d1619"/><path d="M70 30c12-14 34-18 50-10M132 22c12 4 19 14 18 26M62 40c4-6 8-8 12-9" fill="none" stroke="#4d4048" stroke-width="5" stroke-linecap="round"/></g></g></g></g>`;
const HER = `<g class="who her"><ellipse cx="100" cy="284" rx="56" ry="7" fill="#1c123b" opacity=".18"/><g class="hop"><path d="M84 244v28M116 244v28" stroke="#4d6a9e" stroke-width="22"/><path d="M66 284c0-16 10-20 30-18v18zM134 284c0-16-10-20-30-18v18z" fill="#8a4f33"/>
<g class="lean"><g class="tail"><path d="M146 86c40 6 42 60 24 96-4 6-10 4-10-2 0-30-4-56-26-70z" fill="#33201f"/><path d="M158 104c10 16 12 40 8 62" fill="none" stroke="#5d3b36" stroke-width="4" stroke-linecap="round"/><circle cx="148" cy="96" r="9" fill="#e23a70"/></g>
<path d="M64 170c-22 6-26 44-24 84 28 7 92 7 120 0 2-40-2-78-24-84z" fill="#2c3a66"/><path d="M136 170c22 6 26 44 24 84-10 2-18 4-30 5 8-30 6-62-4-89z" fill="#212c50"/><path d="M78 164h44l-8 92H86z" fill="#8a2f50"/><path d="M86 164c4 14 24 14 28 0" fill="#c98a5e"/><path d="M84 168c6 24 26 24 32 0" fill="none" stroke="#ffc62b" stroke-width="2.500"/><circle cx="100" cy="188" r="4" fill="#ffc62b"/><path d="M76 166l-10 26 16 10zM124 166l10 26-16 10z" fill="#3b4c80"/><circle cx="74" cy="218" r="3.500" fill="#fff"/><circle cx="74" cy="238" r="3.500" fill="#fff"/>
<g class="cross"><path d="M48 194c10 32 60 34 86 24M152 194c-10 28-50 38-80 30" fill="none" stroke="#4a5c94" stroke-width="25" stroke-linecap="round"/><path d="M48 194c10 32 60 34 86 24M152 194c-10 28-50 38-80 30" fill="none" stroke="#2c3a66" stroke-width="20" stroke-linecap="round"/><circle cx="66" cy="222" r="9" fill="#c98a5e"/></g>
${arm(-1,'#2c3a66','#4a5c94','#c98a5e',`<g class="held" transform="translate(39 250) rotate(180) scale(.72) translate(-100 -84)">${GLASSES}</g><g class="glove"><circle cx="39" cy="246" r="22" fill="#e8323c"/><circle cx="56" cy="238" r="9" fill="#e8323c" stroke="#a31c2c" stroke-width="2.500"/><path d="M24 222h30v9H24z" fill="#fff"/><path d="M28 254q10 9 22 1" stroke="#a31c2c" stroke-width="3" fill="none"/></g><g class="slipper" transform="translate(39 252) rotate(80)"><path d="M-8-9c14-6 46-6 48 6s-32 12-48 6z" fill="#e23a70"/><path d="M12-11c8 2 16 8 16 18l-14 1c2-8 0-14-6-18z" fill="#ffc62b"/></g>`)}${arm(1,'#2c3a66','#4a5c94','#c98a5e','<path class="two2" d="M158 246l-5 17M165 246l5 17" stroke="#c98a5e" stroke-width="7" stroke-linecap="round"/>')}
<g class="head"><path d="M42 104C32 44 62 14 100 14s70 30 58 92c-4 24-14 36-24 40H66c-12-6-20-20-24-42z" fill="#33201f"/><path d="M52 82c0-42 96-42 96 0 0 48-22 78-48 78S52 130 52 82z" fill="#c98a5e"/>
<circle cx="50" cy="122" r="5.500" fill="#ffc62b"/><circle cx="150" cy="122" r="5.500" fill="#ffc62b"/><ellipse cx="66" cy="112" rx="10" ry="6" fill="#ef6f6c" opacity=".45"/><ellipse cx="134" cy="112" rx="10" ry="6" fill="#ef6f6c" opacity=".45"/>
<g class="fc"><path d="M94 106c3 5 9 5 12 0" fill="none" stroke="#a5633d" stroke-width="4" stroke-linecap="round"/>${eye(76,'#2a1712',10,-1)}${eye(124,'#2a1712',10,1)}<g class="brl"><path d="M61 62c8-8 18-9 27-5" fill="none" stroke="#33201f" stroke-width="5.500" stroke-linecap="round"/></g><g class="brr"><path d="M139 62c-8-8-18-9-27-5" fill="none" stroke="#33201f" stroke-width="5.500" stroke-linecap="round"/></g><g transform="translate(100 131)">${mouth('#a8344f')}</g></g>
<path d="M44 100C36 52 64 18 104 20c-6 20-26 30-40 42-10 10-14 22-20 38z" fill="#33201f"/><path d="M156 100c8-48-16-80-56-80 4 20 22 28 36 40 10 10 16 24 20 40z" fill="#33201f"/><path d="M62 60c-10 20-12 44-6 68M140 62c8 18 10 34 7 52" fill="none" stroke="#33201f" stroke-width="4.500" stroke-linecap="round"/><path d="M62 44c8-10 18-16 30-18M118 28c12 4 22 12 28 22" fill="none" stroke="#5d3b36" stroke-width="4.500" stroke-linecap="round"/></g></g></g></g>`;
const FX = `<g class="fx angry"><g transform="translate(180 30)" stroke="#e8323c" stroke-width="7" fill="none" stroke-linecap="round"><path d="M-7-18v11h-11M7-18v11h11M-7 18V7h-11M7 18V7h11"/></g><g fill="#fff" opacity=".9"><circle cx="24" cy="40" r="9"/><circle cx="12" cy="28" r="7"/><circle cx="336" cy="40" r="9"/><circle cx="348" cy="28" r="7"/></g></g><g class="fx love" fill="#ff4f81"><path d="M180 52c-22-14-24-34-10-36 6 0 9 4 10 8 1-4 4-8 10-8 14 2 12 22-10 36z"/><path d="M150 26c-12-8-13-19-5-20 3 0 5 2 5 5 0-3 2-5 5-5 8 1 7 12-5 20zM212 24c-12-8-13-19-5-20 3 0 5 2 5 5 0-3 2-5 5-5 8 1 7 12-5 20z"/></g><g class="fx spark" stroke="var(--sun)" stroke-width="7" stroke-linecap="round"><path d="M180 26V4M156 32l-13-17M204 32l13-17M140 50l-20-8M220 50l20-8"/></g><g class="fx tears" fill="#5cc3ff" stroke="#fff" stroke-width="2"><path d="M34 84c-9 12-13 18-7 24s15-2 13-10zM328 86c9 12 13 18 7 24s-15-2-13-10zM18 62c-6 8-9 13-5 17s11-2 9-8zM342 64c6 8 9 13 5 17s-11-2-9-8z"/></g><g class="fx stars" fill="var(--sun)" stroke="#d99a00" stroke-width="2"><g transform="translate(180 24)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g><g transform="translate(140 40) scale(.7)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g><g transform="translate(222 40) scale(.7)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g><g class="fx music" fill="#7a4fe0" stroke="#7a4fe0"><g transform="translate(180 26)"><path d="M-8 12V-12l18-5v23" fill="none" stroke-width="5"/><ellipse cx="-13" cy="12" rx="7" ry="5"/><ellipse cx="5" cy="6" rx="7" ry="5"/></g><g transform="translate(18 44) scale(.8)"><path d="M-8 12V-12l18-5v23" fill="none" stroke-width="5"/><ellipse cx="-13" cy="12" rx="7" ry="5"/><ellipse cx="5" cy="6" rx="7" ry="5"/></g><g transform="translate(344 44) scale(.8)"><path d="M-8 12V-12l18-5v23" fill="none" stroke-width="5"/><ellipse cx="-13" cy="12" rx="7" ry="5"/><ellipse cx="5" cy="6" rx="7" ry="5"/></g></g><g class="fx pow"><path d="M160 92l13 19 21-12-3 23 25 3-19 16 15 19-25 0 0 24-19-14-15 20-8-23-24 8 9-22-22-11 23-9-8-23 23 7z" fill="#ffc62b" stroke="#e8323c" stroke-width="5" stroke-linejoin="round"/><text x="166" y="146" text-anchor="middle" font-size="24" font-weight="800" fill="#e8323c" font-family="inherit" transform="rotate(-8 166 140)">BUMM</text></g><g class="fx dizzy" fill="var(--sun)" stroke="#d99a00" stroke-width="2"><g class="orbit" style="animation-delay:-0s"><g transform="scale(.8)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g><g class="orbit" style="animation-delay:-.45s"><g transform="scale(.8)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g><g class="orbit" style="animation-delay:-.9s"><g transform="scale(.8)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g><g class="orbit" style="animation-delay:-1.35s"><g transform="scale(.8)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g></g><g class="fx flash"><circle cx="40" cy="120" r="150" fill="#fff" opacity=".75"/><path d="M40 60l10 46 46 14-46 14-10 46-10-46-46-14 46-14z" fill="#fff"/></g><g class="fx rain"><path d="M52 28a18 18 0 0 1 32-14 24 24 0 0 1 46 4 16 16 0 0 1 4 32H62a14 14 0 0 1-10-22z" fill="#8f96b3"/><g class="drops" stroke="#5cc3ff" stroke-width="5" stroke-linecap="round"><path d="M66 58l-4 14M88 58l-4 14M110 58l-4 14M132 58l-4 14M76 82l-4 14M122 82l-4 14"/></g></g><g class="fx shoe"><g class="fly"><path d="M-22-9c14-6 46-6 48 6s-32 12-48 6z" fill="#e23a70"/><path d="M-2-11c8 2 16 8 16 18L0 8c2-8 0-14-6-18z" fill="#ffc62b"/></g></g>`;

// ---------- poses ----------
// m mouth, e eyes, b brows, l / r arms, n lean, f where the face turns, x a step to the side, k: jump, shake, cross, flower, nog (no glasses), held (she has them), two
const STILL = { m: 'smile', e: 'open', b: 0, l: 0, r: 0, n: 0, f: 0, x: 0, k: '' };
const look = (p) => { const o = { ...STILL, ...p }; return { data: { m: o.m, e: o.e, k: o.k }, css: { '--l': `${o.l}deg`, '--r': `${o.r}deg`, '--n': `${o.n}deg`, '--b': `${o.b}deg`, '--f': `${o.f}px`, '--x': `${o.x}px` } }; };
const drawn = (body, who, p) => { const { data, css } = look(p); return body.replace(`class="who ${who}"`, `class="who ${who}" ${Object.entries(data).map(([k, v]) => `data-${k}="${v}"`).join(' ')} style="${Object.entries(css).map(([k, v]) => `${k}:${v}`).join(';')}"`); };
function act(el, his, hers, fx = '') {
  [['.him', his], ['.her', hers]].forEach(([sel, p]) => { const g = el.querySelector(sel); const { data, css } = look(p); Object.assign(g.dataset, data); Object.entries(css).forEach(([k, v]) => g.style.setProperty(k, v)); });
  el.dataset.fx = fx;
}
const JUMP = { m: 'laugh', e: 'shut', k: 'jump' };
// The poses by name, for data/jokes.js. Drawn for him, who looks to the right; for her they are mirrored (l and r change places).
const POSE = {
  still: { f: 5 }, listen: { f: 6 }, talk: { m: 'talk', l: 40, r: -50, f: 6 }, explain: { m: 'talk', r: -70, n: 6, f: 7, b: -4 }, ask: { m: 'talk', b: -10, n: 6, f: 8, r: -40 },
  proud: { m: 'talk', r: -150, n: 3, f: 6, b: 4 }, shout: { m: 'talk', l: 70, r: -84, n: 8, f: 8, b: 15, x: 8 }, scold: { m: 'talk', r: -78, n: 7, f: 8, b: 12, x: 6 },
  grr: { m: 'grr', f: 8, b: 14, n: 4, x: 5 }, sulk: { m: 'grr', n: 4, f: 8, b: 14, k: 'cross' }, huff: { m: 'sad', e: 'lid', b: 10, f: 6, k: 'cross' }, pout: { m: 'sad', e: 'lid', b: 12, f: -10, n: -7, x: -10, k: 'cross' }, fume: { m: 'grr', e: 'lid', b: 15, f: -10, n: -9, x: -12, k: 'cross' },
  oh: { m: 'oh', f: 6, b: -10 }, panic: { m: 'talk', b: -16, l: 140, r: -140, f: 6, k: 'shake' }, freeze: { m: 'grr', b: -12, f: 5, k: 'cross shake' }, caught: { m: 'oh', b: -16, f: -5, k: 'shake' }, ashamed: { m: 'sad', e: 'lid', b: -14, n: -5, f: -5, l: 150 },
  think: { m: 'oh', b: -6, l: 150, f: 6 }, suspicious: { m: 'talk', e: 'lid', n: -4, f: 7, r: -70 }, bored: { e: 'lid', f: 6 }, tease: { m: 'talk', e: 'lid', r: -86, n: 5, f: 7 }, whistle: { m: 'oh', e: 'lid', f: -8, n: -4 }, lost: { m: 'sad', b: -12, l: 80, r: -80, f: 3 },
  beg: { m: 'talk', b: -14, r: -100, n: 7, f: 8, x: 6 }, sweet: { m: 'talk', r: -60, n: 7, f: 7, x: 8 }, melt: { e: 'shut', f: 5 }, soften: { m: 'sad', b: 4, f: -2, x: -26, k: 'cross' }, hug: { e: 'shut', r: -60, n: 6, f: 6, x: -16 },
  laugh: { ...JUMP, n: -7, l: 30, r: -60 }, happy: { ...JUMP, l: 150, r: -150 }, win: { ...JUMP, l: 150 }, five: { m: 'laugh', l: 20, r: -128, n: 5, x: 7, k: 'jump' }, blame: { m: 'grr', r: -90, n: 4, f: 8, b: 14, x: 5 },
  flower: { m: 'talk', b: -14, r: -118, n: 4, f: 8, x: -8, k: 'flower' }, flowerHappy: { e: 'shut', r: -118, n: 4, f: 6, x: -6, k: 'flower' },
  blind: { m: 'oh', e: 'dot', b: -12, r: -88, l: 88, k: 'nog shake' }, squint: { m: 'talk', b: -14, n: 10, f: 7, r: -95 },
  grab: { m: 'talk', r: -96, n: 9, f: 8, x: 14 }, thief: { m: 'laugh', e: 'shut', r: -132, n: -7, x: -8, k: 'held' }, fingers: { m: 'talk', r: -132, l: 138, f: 6, k: 'held two' }, fingersOh: { m: 'oh', b: -10, r: -132, l: 138, f: 6, k: 'held two' }, fingers2: { m: 'talk', l: 138, f: 6, k: 'two' }, giveBack: { m: 'laugh', e: 'shut', r: -92, l: 20, n: 6, x: 10, k: 'held jump' },
  windup: { m: 'grr', b: 15, r: 60, n: -12, f: 8, x: -14, k: 'glove' }, punch: { m: 'talk', b: 15, r: -112, n: 10, f: 9, x: 34, k: 'glove' }, punchDone: { m: 'laugh', e: 'shut', r: -150, l: 40, f: 6, k: 'glove' }, hit: { m: 'oh', e: 'shut', b: -14, n: -16, f: -9, x: -14, l: 60, r: -40 }, dizzy: { m: 'oh', e: 'swirl', n: -4, l: 20, r: -20, k: 'dizzy' },
  kneel: { m: 'talk', b: -14, r: -104, n: 3, f: 8, x: -14, k: 'flower kneel' }, kneelHappy: { m: 'laugh', e: 'shut', r: -104, l: 130, n: 3, f: 6, x: -14, k: 'flower kneel' }, moved: { m: 'oh', b: -14, l: 150, r: -150, f: 7, x: -30 },
  wow: { m: 'oh', f: 8, b: -12, x: -30 }, meltFar: { e: 'shut', f: 6, x: -30 },
  aim: { m: 'grr', b: 15, r: -165, n: -8, f: 8, k: 'slipper' }, thrown: { m: 'talk', b: 14, r: -80, n: 10, f: 9, x: 8 }, duck: { m: 'oh', b: -16, l: 150, r: -150, f: 5, k: 'kneel shake' },
  dance: { m: 'laugh', l: 130, r: -60, f: 5, k: 'sway' }, danceShut: { m: 'laugh', e: 'shut', l: 70, r: -140, f: 5, k: 'sway' }, selfie: { m: 'laugh', l: 118, r: -20, n: 5, f: -4, x: 10, k: 'phone' }, model: { m: 'smile', e: 'open', l: 138, r: -20, n: 6, f: 6, x: 10, k: 'two' },
  soaked: { m: 'sad', e: 'lid', b: -14, f: 0 }, tongue: { m: 'tongue', e: 'shut', b: -4, n: 7, f: 8, l: 135, r: -20 }, treat: { m: 'talk', r: -86, n: 5, f: 8, x: 4, k: 'jilapi' }, pull: { m: 'talk', b: 13, r: -100, n: 8, f: 8, x: 26 }, pulled: { m: 'grr', e: 'shut', b: -14, n: 12, f: 6, l: 60, r: -30, k: 'shake' }, bow: { m: 'smile', e: 'shut', n: 17, l: 20, r: -20, f: 4, x: -24 }, belly: { m: 'laugh', e: 'shut', n: 14, l: -26, r: 20, k: 'shake' }, point: { m: 'laugh', r: -92, n: -5, f: 7 },
};
const mirror = (p) => ({ ...p, l: -(p.r || 0), r: -(p.l || 0), n: -(p.n || 0), f: -(p.f || 0), x: -(p.x || 0) });
// 'proud/bored': his pose and hers. While she has his glasses, he has none.
function poses(pair) {
  const [his, hers] = pair.split('/');
  const taken = /thief|fingers$|fingersOh|giveBack/.test(hers);
  return [{ ...POSE[his], ...(taken ? { e: 'dot', k: `${POSE[his].k || ''} nog` } : {}) }, mirror(POSE[hers])];
}
const TOGETHER = {
  still: [['still/still']], five: [['five/five', 'stars']], blame: [['blame/blame', 'angry'], ['caught/scold', 'angry'], ['dizzy/punchDone', 'dizzy'], ['pulled/pull', 'spark']],
  happy: [['happy/happy', 'spark'], ['dance/danceShut', 'music'], ['point/belly', 'tears'], ['belly/laugh', 'tears'], ['kneelHappy/meltFar', 'love']], oops: [['panic/laugh', 'spark'], ['soaked/tongue', 'rain'], ['ashamed/point', 'tears']],
};
export const pose = (el, pair, fx = '') => act(el, ...poses(pair), fx); // one picture, for checks
const anyOf = (list) => list[Math.floor(Math.random() * list.length)];
// Laughing never looks the same twice in a row: another sign over their heads and another way to laugh.
let laughs = 0; const SIGNS = ['spark', 'tears', 'stars']; const LAUGHS = ['laugh', 'belly', 'point'];
function laughing(pair, fx) { laughs++; return [pair.replace(/\blaugh\b/g, () => LAUGHS[laughs % 3]), fx === 'ha' ? SIGNS[laughs % SIGNS.length] : fx]; }

// attrs: data-play lets them act on their own; data-play="unit id" lets them talk about that unit.
export function couple(pose = 'still', attrs = '') {
  const [pair, fx = ''] = anyOf(TOGETHER[pose]); const [his, hers] = poses(pair);
  return `<svg class="couple" viewBox="0 -6 360 296" aria-hidden="true" data-fx="${fx}" ${attrs}><g>${drawn(HIM, 'him', his)}</g><g transform="translate(162 14) scale(.95)">${drawn(HER, 'her', hers)}</g>${FX}</svg>`;
}
// The couple with a speech bubble over it.
export const talkingCouple = (cls = '', unit = '') => `<div class="couple-box ${cls}" aria-hidden="true"><div class="couple-talk"></div>${couple('still', `data-play="${unit}"`)}</div>`;

// ---------- jokes ----------
// Every joke comes once before one is heard again, also after the app was closed.
const BAG = 'deutsch-app:jokes';
function draw(name, list) {
  let bags = {};
  try { bags = JSON.parse(localStorage.getItem(BAG)) || {}; } catch { /* starts anew */ }
  let left = (bags[name] || []).filter((i) => i < list.length);
  if (!left.length) left = list.map((_, i) => i).sort(() => Math.random() - 0.5);
  const i = left.pop();
  bags[name] = left;
  try { localStorage.setItem(BAG, JSON.stringify(bags)); } catch { /* full: a joke may come twice */ }
  return list[i];
}

// ---------- motion ----------
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const timers = new WeakMap();
const later = (el, fn, ms) => { clearTimeout(timers.get(el)); timers.set(el, setTimeout(fn, ms)); };
// A couple outside the screen rests: that saves battery.
const seen = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver((list) => list.forEach((x) => x.target.classList.toggle('rest', !x.isIntersecting)));

// What they say, over their heads, as [Bengali, English]. The words between ** are bold.
function speakLine(el, who, said) {
  const box = el.parentElement?.querySelector('.couple-talk');
  if (!box) return;
  box.className = 'couple-talk'; box.style.cssText = '';
  twin(box, ...said.map(bold));
  if (!who) return; // both only act
  void box.offsetWidth; // starts its little movement again
  if (el.closest('.map') && !findRoom(el, box)) return; // no free place on the map: they only gesture
  box.classList.add('on', who);
}
// On the map a bubble must not cover the name of a lesson: above them, below them or beside them, or not at all.
function findRoom(el, box) {
  const map = el.closest('.map').getBoundingClientRect(); const at = el.getBoundingClientRect(); const w = box.offsetWidth; const h = box.offsetHeight;
  const taken = [...el.closest('.map').querySelectorAll('.stop-name, .stop-dot')].map((x) => x.getBoundingClientRect());
  const mid = at.left + at.width / 2; const inside = (x) => Math.max(map.left + 6, Math.min(x, map.right - w - 6));
  const tries = [[inside(mid - w / 2), at.top - h - 8], [inside(mid - w * 0.8), at.top - h - 8], [inside(mid - w * 0.2), at.top - h - 8], [at.right + 4, at.top + 6], [at.left - w - 4, at.top + 6], [inside(mid - w / 2), at.bottom + 6]];
  const free = ([x, y]) => x >= map.left && x + w <= map.right && y >= map.top && taken.every((r) => x + w < r.left - 4 || x > r.right + 4 || y + h < r.top - 4 || y > r.bottom + 4);
  const i = tries.findIndex(free);
  if (i < 0) return false;
  const box0 = el.parentElement.getBoundingClientRect();
  box.style.cssText = `inset:auto;left:${tries[i][0] - box0.left}px;top:${tries[i][1] - box0.top}px`;
  box.classList.toggle('no-tail', i > 2);
  return true;
}

const MOODS = Object.keys(SCENES);
const waiting = (el) => el.classList.contains('rest') || document.hidden;
// One little play, then one of the next mood: they go on by themselves.
function playFrom(el, mood, scene, i = 0) {
  if (!el.isConnected) return;
  if (waiting(el)) { later(el, () => playFrom(el, mood, scene, i), 700); return; }
  const line = scene[i];
  if (!line) { playMood(el, MOODS[(MOODS.indexOf(mood) + 1) % MOODS.length]); return; }
  const [who, bn, en] = line;
  const [pair, fx] = laughing(line[3], line[4]);
  act(el, ...poses(pair), fx);
  speakLine(el, who, [bn, en]);
  later(el, () => playFrom(el, mood, scene, i + 1), line[5] ? line[5] * 1000 : 1500 + Math.max(both(bn, en).length * 45, 700)); // long lines stay longer
}
// Every play ends in another way: see ENDS in data/jokes.js.
const withEnd = (mood, scene) => [...scene, ...ENDS[draw(`end-${mood}`, ENDS_OF[mood])]];
const playMood = (el, mood) => playFrom(el, mood, withEnd(mood, draw(mood, SCENES[mood])));
export const nextScene = (el) => playMood(el, MOODS[Math.floor(Math.random() * MOODS.length)]);

// In a lesson they talk about its subject: one explains, the other one answers. Then it is the other way round.
const ANSWERS = [['think', ''], ['point', 'tears'], ['dance', 'music'], ['tongue', 'spark'], ['belly', 'tears'], ['moved', 'love'], ['five', 'stars'], ['bow', '']];
const TELL = { gram: 'explain', trick: 'proud', say: 'tease', fact: 'talk' };
function playTips(el, unit, who = 'h') {
  if (!el.isConnected) return;
  if (waiting(el)) { later(el, () => playTips(el, unit, who), 700); return; }
  const { kind, text } = unitTip(unit); const other = who === 'h' ? 'w' : 'h';
  const pair = (a, b) => (who === 'h' ? `${a}/${b}` : `${b}/${a}`);
  act(el, ...poses(pair(TELL[kind], 'listen')));
  speakLine(el, who, text);
  if (calm()) return;
  later(el, () => {
    if (!el.isConnected) return;
    const [answer, fx] = draw('answers', ANSWERS); act(el, ...poses(pair('happy', answer)), fx);
    speakLine(el, other, draw('wow', WOW));
    later(el, () => playTips(el, unit, other), 2600);
  }, 2600 + both(...text).length * 70);
}
// When the app is opened they first say who they are, and again after a longer break.
let greeted = 0;
const BREAK = 30 * 60 * 1000;
function hello() {
  if (greeted && Date.now() - greeted < BREAK) return null;
  greeted = Date.now();
  return draw('hello', HELLO);
}
export function wake(root) {
  root.querySelectorAll('.couple').forEach((el) => {
    if (el.dataset.awake) return;
    el.dataset.awake = 1;
    if (seen) seen.observe(el);
    if (!('play' in el.dataset)) return;
    const intro = el.closest('.says-hello') && hello();
    if (el.dataset.play) playTips(el, el.dataset.play);
    else if (intro && !calm()) playFrom(el, 'hello', withEnd('hello', intro));
    else if (!calm()) nextScene(el);
    else { const [who, bn, en] = intro ? intro[0] : draw('aside', ASIDE); speakLine(el, who, [bn, en]); }
  });
}
// They stand beside a text in a lesson: who says it, and how they take it.
function coach(root, html, cls = '') {
  root.insertAdjacentHTML('beforeend', `<div class="coach ${cls}">${couple()}<div class="coach-say"></div></div>`);
  twin(root.lastElementChild.querySelector('.coach-say'), ...html);
}
// After an answer: the reason or something worth knowing, sometimes with a joke in front. `tip` comes from js/tips.js.
export function comment(root, ok, tip) {
  const joke = Math.random() < 0.35 ? (ok ? draw('right', RIGHT) : draw('wrong', WRONG)).slice(1, 3) : null;
  coach(root, tip.text.map((x, i) => (joke ? `<b class="coach-joke">${esc(joke[i])}</b> ` : '') + bold(x)));
  const el = root.lastElementChild.querySelector('.couple');
  if (seen) seen.observe(el);
  const [pair, fx] = anyOf(TOGETHER[ok ? (Math.random() < 0.3 ? 'five' : 'happy') : Math.random() < 0.5 ? 'blame' : 'oops']);
  act(el, ...poses(pair), fx);
  later(el, () => { if (el.isConnected) act(el, ...poses(Math.random() < 0.5 ? 'explain/listen' : 'listen/explain')); }, 1800);
}
// While the learner thinks: a tip about the unit, without a play that takes the attention away.
export function aside(root, unit) {
  const { text } = unitTip(unit);
  coach(root, text.map(bold), 'on-look');
  const el = root.lastElementChild.querySelector('.couple');
  if (seen) seen.observe(el);
  act(el, ...poses(Math.random() < 0.5 ? 'explain/listen' : 'listen/explain'));
}

const COLOURS = ['#ff8a1f', '#ffc62b', '#e23a70', '#0f9d8a', '#7a4fe0', '#3fb4f0'];
export function confetti(n = 24, y = 0.6) {
  if (calm()) return;
  const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  document.body.append(box);
  for (let i = 0; i < n; i++) {
    const bit = document.createElement('i'); const angle = Math.random() * 6.28; const far = 70 + Math.random() * 190; const size = 7 + Math.random() * 9;
    const x = Math.cos(angle) * far; const up = Math.sin(angle) * far - 70;
    bit.style.cssText = `left:50%;top:${y * 100}%;width:${size}px;height:${size * (0.5 + Math.random())}px;background:${COLOURS[i % 6]};${i % 3 ? '' : 'border-radius:50%'}`;
    box.append(bit);
    bit.animate([{ transform: 'scale(.3)' }, { transform: `translate(${x}px,${up}px) rotate(${angle * 200}deg)`, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${x * 1.2}px,${up + 400}px) rotate(${angle * 500}deg)`, opacity: 0 }], { duration: 1200 + Math.random() * 600, easing: 'cubic-bezier(.1,.7,.4,1)', fill: 'forwards' });
  }
  setTimeout(() => box.remove(), 2000);
}
