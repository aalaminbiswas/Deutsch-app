// The couple of the app: Herr Brezel and Frau Jilapi, two hand-drawn cartoon people who quarrel, tease, laugh and make up.
// couple('happy') returns the drawing; wake(root) sets every couple with data-play in motion;
// comment(root, ok, tip) answers an exercise. What they say is in data/jokes.js and data/tips.js.
// Everything that moves is a CSS variable or a data attribute; the movements themselves are in css/world.css.
import { simple } from './look.js';
import { both, twin } from './i18n.js';
import { esc, bold } from './ui.js';
import { unitTip } from './tips.js';
import { SCENES, RIGHT, WRONG, ASIDE, WOW, HELLO, ENDS, ENDS_OF } from '../data/jokes.js';

// ---------- the drawing ----------
// up, low: the colours of the upper and the lower lip
const mouth = (up, low) => { const oh = '#4a1420'; const L = `stroke="${up}" stroke-width="2.600" stroke-linejoin="round"`; return `<g class="m smile"><path d="M-18-4C-10-7-4-6 0-5 4-6 10-7 18-4 14 12-14 12-18-4z" fill="${low}"/><path d="M-15-3C-6-5 6-5 15-3 10 5-10 5-15-3z" fill="#fff"/><path d="M-18-4C-10-7-4-6 0-5 4-6 10-7 18-4" fill="none" ${L} stroke-linecap="round"/></g><g class="m talk"><g class="flap"><ellipse cy="1" rx="13" ry="10" fill="${low}"/><ellipse rx="10.500" ry="7.500" fill="${oh}"/><path d="M-8.500-4.500h17l-1 3.500h-15z" fill="#fff"/><ellipse cy="5" rx="6" ry="2.500" fill="#e0707f"/><path d="M-13 0C-9-9-3-9 0-8 3-9 9-9 13 0" fill="none" ${L} stroke-linecap="round"/></g></g><g class="m laugh"><path d="M-22-7C-10-10 10-10 22-7 19 18-19 18-22-7z" fill="${low}"/><path d="M-19-5.500C-8-8 8-8 19-5.500 15 14-15 14-19-5.500z" fill="${oh}"/><path d="M-18-5.500C-8-8 8-8 18-5.500L15.500 1h-31z" fill="#fff"/><path d="M-10 7c4-5 16-5 20 0-5 4-15 4-20 0z" fill="#e0707f"/><path d="M-22-7C-10-10 10-10 22-7" fill="none" ${L} stroke-linecap="round"/></g><g class="m tongue"><path d="M-17-5C-8 1 8 1 17-5" fill="none" stroke="${up}" stroke-width="4" stroke-linecap="round"/><path d="M-4-1h15v12c0 9-15 9-15 0z" fill="#e87a88" stroke="${up}" stroke-width="2"/><path d="M3.500 1v9" stroke="${up}" stroke-width="1.600"/></g><g class="m sad"><path d="M-13 6C-7-5 7-5 13 6 6 3-6 3-13 6z" fill="${low}" stroke="${up}" stroke-width="2.600" stroke-linejoin="round"/></g><g class="m grr"><rect x="-17" y="-7" width="34" height="14" rx="6" fill="#fff" stroke="${up}" stroke-width="3.400"/><path d="M-17 0h34M-8.500-6V6M0-6V6M8.500-6V6" stroke="${up}" stroke-width="1.200" opacity=".6"/></g><g class="m oh"><ellipse rx="8" ry="9.500" fill="${low}"/><ellipse rx="5.500" ry="7" fill="${oh}"/></g>`; };
// x, y: its place; s: -1 left, 1 right; r: size; liner: with eyeliner and shadow
const eye = (x, y, s, r, lid, liner) => { const flip = `scale(${s * r} ${r})`; const INK = '#1b1013'; return `<g transform="translate(${x} ${y})"><g class="e open"><g class="bl2">${liner ? `<path transform="${flip}" d="M-12-2C-8-16 8-18 16-7 8-12-6-11-12-2z" fill="#8d5a52" opacity=".6"/>` : ''}<path transform="${flip}" d="M-12 2C-8-10 6-12 13-1 8 8.500-6 9.500-12 2z" fill="#fff"/><g class="pu"><circle cy="-1" r="${7.2 * r}" fill="#3b2115"/><circle cy="1.500" r="${4.6 * r}" fill="#6b4027"/><circle cy="-1" r="${3.9 * r}" fill="#140b0c"/><circle cx="2.600" cy="-4" r="${2.3 * r}" fill="#fff"/><circle cx="-2.600" cy="2" r="${1.1 * r}" fill="#fff" opacity=".8"/></g><path transform="${flip}" d="M-12.500 2.500C-8-11 6-13 13-1${liner ? 'L20-7.500C17-1.500 15 1 12 1.500 6-8.500-6-8-12.500 2.500z' : 'C6-9.500-6-8.500-12.500 2.500z'}" fill="${INK}" stroke="${INK}" stroke-width="1.200" stroke-linejoin="round"/>${liner ? '' : `<path transform="${flip}" d="M-9-9C-4-14 6-14.500 12-8" fill="none" stroke="${lid}" stroke-width="1.800" stroke-linecap="round"/>`}<path transform="${flip}" d="M-8 7.500C-4 10 4 10 9 6" fill="none" stroke="${lid}" stroke-width="1.500" stroke-linecap="round"/></g></g><path class="e shut" transform="scale(${s} 1)" d="M-11 3C-6-6 6-6 11 3${liner ? 'l5-3' : ''}" fill="none" stroke="${INK}" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/><g class="e dot"><circle r="3.200" fill="${INK}"/></g><g class="e swirl"><circle r="${11 * r}" fill="#fff"/><path d="M0 0c3-3 6 1 4 4s-9 3-10-2 5-10 11-8 9 9 5 14" fill="none" stroke="${INK}" stroke-width="2.600" stroke-linecap="round"/></g><g class="e lid"><path transform="${flip}" d="M-12 2C-8-10 6-12 13-1 8 8.500-6 9.500-12 2z" fill="#fff"/><g class="pu"><circle cy="1" r="${5.6 * r}" fill="#2b1712"/></g><path transform="${flip}" d="M-13 1C-8-13 7-14 14-1z" fill="${lid}"/><path transform="${flip}" d="M-13 1L14-.500${liner ? 'l5-3' : ''}" stroke="${INK}" stroke-width="2.800" stroke-linecap="round" fill="none"/></g></g>`; };
const LENS = 'M62 72.500Q75 70 88 72.500 95 74 95 81 94.500 93 90 101L86 107.500Q83.500 111 78 111L69 111Q64 111 61 107L54 97Q51 91 52.500 81 54 74 62 72.500z';
const GLASSES = `<g fill="#eaf4ff" fill-opacity=".1" stroke="#1d1a20" stroke-width="1.700" stroke-linejoin="round"><path d="${LENS}"/><path transform="translate(200) scale(-1 1)" d="${LENS}"/><path d="M95 82C98 78.500 102 78.500 105 82M52.500 82l-3-1M147.500 82l3-1" fill="none" stroke-width="2.200"/></g><path d="M59 84l7-9M112 84l7-9" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".55"/>`;
const arm = (s,c,d,skin,x='')=>`<g class="a${s>0?'r':'l'}"><path d="M${100+s*48} 186q${s*14} 18 ${s*12} 38" fill="none" stroke="${d}" stroke-width="27" stroke-linecap="round"/><path d="M${100+s*48} 186q${s*14} 18 ${s*12} 38" fill="none" stroke="${c}" stroke-width="22" stroke-linecap="round"/><circle cx="${100+s*61}" cy="238" r="11" fill="${skin}"/>${x}</g>`;
const HIM = `<g class="who him"><ellipse cx="100" cy="284" rx="62" ry="7" fill="#1c123b" opacity=".18"/><g class="hop"><g class="legs"><path d="M78 226v44M122 226v44" stroke="#3b3a4d" stroke-width="26"/><path d="M62 284c0-14 12-16 32-14v14zM138 284c0-14-12-16-32-14v14z" fill="#f4f1ea"/><path d="M60 281h34v4H60zM106 281h34v4h-34z" fill="#e23a70"/></g><g transform="translate(0 -14)"><g class="knee"><path d="M80 248q-6 14-34 13" stroke="#3b3a4d" stroke-width="23" fill="none" stroke-linecap="round"/><path d="M118 246h36v16" stroke="#3b3a4d" stroke-width="23" fill="none" stroke-linejoin="round"/><path d="M142 262c0-10 30-10 34 0z" fill="#f4f1ea"/><path d="M142 259h34v4h-34z" fill="#e23a70"/></g>
<g class="lean"><path d="M80 205L38 236c4 42 120 42 124 0L120 205z" fill="#8a3a58"/><path d="M58 257c22 9 62 9 84 0" fill="none" stroke="#6b2844" stroke-width="3" stroke-linecap="round"/><path d="M56 166C24 176 16 218 26 250 44 262 72 258 84 240Q92 226 97 214L103 214Q108 226 116 240C128 258 156 262 174 250 184 218 176 176 144 166z" fill="#2e2936"/><path d="M146 167c30 10 38 52 28 83-10 6-22 8-34 7 14-28 14-62 6-90z" fill="#1f1b26"/><path d="M28 206c20 9 46 11 66 7M106 213c20 4 46 2 66-7M27 232c18 9 44 11 64 5M109 237c20 6 46 4 64-5" fill="none" stroke="#4b4457" stroke-width="3" stroke-linecap="round"/><path d="M84 166h32l-8 40-8 6-8-6z" fill="#7b3450"/><path d="M84 240Q92 226 97 214M116 240Q108 226 103 214" fill="none" stroke="#4b4457" stroke-width="3.500" stroke-linecap="round"/><path d="M100 238v3" stroke="#6b2844" stroke-width="4" stroke-linecap="round"/><path d="M68 210l-5 30" stroke="#e8323c" stroke-width="8" stroke-linecap="round"/><path d="M62 166c4 26 72 26 76 0-4-12-72-12-76 0z" fill="#7b3450"/><path d="M66 168c10 18 58 18 68 0" fill="none" stroke="#5c2238" stroke-width="5" stroke-linecap="round"/>
<g class="cross"><path d="M46 192c10 34 62 36 88 26M154 192c-10 30-50 40-82 32" fill="none" stroke="#4b4457" stroke-width="27" stroke-linecap="round"/><path d="M46 192c10 34 62 36 88 26M154 192c-10 30-50 40-82 32" fill="none" stroke="#2e2936" stroke-width="22" stroke-linecap="round"/><circle cx="140" cy="214" r="10" fill="#b8734a"/></g>
<g transform="translate(-11)">${arm(-1,'#2e2936','#4b4457','#b8734a','<g class="phone"><path d="M20 236h38v26H20z" fill="#17131c"/><path d="M23 239h32v20H23z" fill="#8fd3ff"/></g>')}</g><g transform="translate(11)">${arm(1,'#2e2936','#4b4457','#b8734a',`<g class="flw"><path d="M161 238l4 40" stroke="#3c9a4b" stroke-width="5" stroke-linecap="round"/><g transform="translate(166 284)">${[0,72,144,216,288].map(a=>`<ellipse cy="-10" rx="8" ry="11" fill="#ff5f8f" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="#ffc62b"/></g></g><g class="jilapi" transform="translate(163 256)" fill="none" stroke-linecap="round"><path d="M0 0c6-6 13 1 8 8s-19 6-21-4 10-21 22-17 18 18 9 28-26 12-34 1" stroke="#c8560a" stroke-width="9"/><path d="M0 0c6-6 13 1 8 8s-19 6-21-4 10-21 22-17 18 18 9 28-26 12-34 1" stroke="#ffa21f" stroke-width="5"/></g>`)}</g>
<g class="head"><path d="M51 84c-9-4-12 3-11 13 1 11 5 19 12 19zM149 84c9-4 12 3 11 13-1 11-5 19-12 19z" fill="#a9673c"/><path d="M45.500 91c-3 3-2 11 3 16M154.500 91c3 3 2 11-3 16" fill="none" stroke="#7d4728" stroke-width="2" stroke-linecap="round"/>
<path d="M51 74C49 42 66 26 100 26s51 16 49 48l1 32c-1 34-22 60-50 60S51 140 50 106z" fill="#bd7b4c"/><path d="M62 60c6-19 24-25 40-24 18 1 30 9 36 24-20-9-54-9-76 0z" fill="#d1935f" opacity=".7"/><path d="M58 103c7-3 16-1 21 5-3 7-8 11-15 13-4-5-6-11-6-18zM142 103c-7-3-16-1-21 5 3 7 8 11 15 13 4-5 6-11 6-18z" fill="#d08f5e" opacity=".6"/>
<path d="M51 92C53 106 56 116 62 124 68 130 73 128 77 122 83 113 92 112 100 115 108 112 117 113 123 122 127 128 132 130 138 124 144 116 147 106 149 92L151 122C149 152 128 174 100 174S51 152 49 122z" fill="#2a1a18" opacity=".32"/>
<path d="M50 88C52 104 52 117 58 129 64 137 72 139 75 133 76 120 87 111 100 116 113 111 124 120 125 133 128 139 136 137 142 129 148 117 148 104 150 88L151 120C150 151 129 175 100 175S50 151 49 120z" fill="#1c1415"/>
<path d="M60 142c3 9 8 16 15 21M140 142c-3 9-8 16-15 21M84 157c2 5 5 8 9 10M116 157c-2 5-5 8-9 10M100 153v13M70 143c1 6 4 11 7 14M130 143c-1 6-4 11-7 14" fill="none" stroke="#4a3936" stroke-width="1.700" stroke-linecap="round" opacity=".75"/>
<g class="fc"><path d="M94 82C93 93 89 99 85.500 104 82 110 86 115 92 113 96 117.500 104 117.500 108 113 114 115 118 110 114.500 104 111 99 107 93 106 82z" fill="#cc8b5b"/><path d="M106 84c1 9 4 15 8 20 3 6-1 9-6 8 0-9-1-19-2-28z" fill="#925833" opacity=".4"/><path d="M86 105c-3 4 0 9 6 8M114 105c3 4 0 9-6 8M93 113c4 3.500 10 3.500 14 0" fill="none" stroke="#7d4728" stroke-width="2" stroke-linecap="round"/><ellipse cx="98.500" cy="104" rx="4.500" ry="3.500" fill="#e6b083" opacity=".8"/>
${eye(74.500, 90, -1, 1, '#99623c')}${eye(125.500, 90, 1, 1, '#99623c')}<g class="glas">${GLASSES}</g><g class="brl"><path d="M57 67C64 60 78 59.500 91 63.500 92.500 65.500 92 68 90 69 78 66 67 66.500 58.500 70 56.500 70 56 68.500 57 67z" fill="#1c1415"/></g><g class="brr"><path transform="translate(1 -8) rotate(7 126 66)" d="M143 67C136 60 122 59.500 109 63.500 107.500 65.500 108 68 110 69 122 66 133 66.500 141.500 70 143.500 70 144 68.500 143 67z" fill="#1c1415"/></g><g transform="translate(100 131) rotate(-7) scale(1.14)">${mouth('#a05c4e', '#d6938a')}</g></g>
<path d="M50 96C45 82 44 64 47 48 52 40 60 36 68 38 60 46 56 56 55 68 55 80 53 88 50 96zM150 96C155 82 156 64 153 48 148 40 140 36 132 38 140 46 144 56 145 68 145 80 147 88 150 96z" fill="#1b161b"/>
<path d="M46 54C41 40 47 26 58 24 60 13 73 8 82 11 90 1 108 0 116 8 128 4 141 11 143 21 155 25 160 41 154 56 152 62 149 66 147 70 146 58 141 50 133 46 126 48 118 40 108 40 98 43 90 36 80 40 70 41 62 46 57 54 54 60 53 66 52 70 49 66 47 60 46 54z" fill="#1b161b"/>
<path d="M56 38C60 29 68 25 77 27M66 21c8-6 16-5 21 1 3 4 1 9-3 10M91 15c9-6 20-3 24 4 2 6-2 10-7 10M121 15c9-2 17 4 18 12 0 6-4 9-9 8M96 32c6-5 14-3 17 2M143 32c6 4 7 11 5 17M77 34c5-4 11-4 14 0" fill="none" stroke="#51495a" stroke-width="2.500" stroke-linecap="round"/><path d="M57 25c-3-4-7-5-11-3 4 1 5 4 5 8zM86 9c-1-5-4-7-9-7 3 2 3 5 3 9zM139 17c4-3 8-3 11 0-4 0-6 3-7 6z" fill="#1b161b"/></g></g></g></g></g>`;
const HER = `<g class="who her"><ellipse cx="100" cy="284" rx="56" ry="7" fill="#1c123b" opacity=".18"/><g class="hop"><path d="M84 244v28M116 244v28" stroke="#4d6a9e" stroke-width="22"/><path d="M66 284c0-16 10-20 30-18v18zM134 284c0-16-10-20-30-18v18z" fill="#8a4f33"/>
<g class="lean"><g class="tail"><path d="M140 100c26 8 34 48 28 92-2 10-10 14-16 8-4-6 0-14 0-26 0-28-6-50-18-62z" fill="#231617"/><path d="M160 134c4 18 4 38 1 56" fill="none" stroke="#5d3b36" stroke-width="2.600" stroke-linecap="round"/></g>
<path d="M72 170C54 176 58 196 64 210 66 222 60 238 56 254 82 261 118 261 144 254 140 238 134 222 136 210 142 196 146 176 128 170z" fill="#2c3a66"/><path d="M128 170c18 6 14 26 8 40-2 12 4 28 8 44-9 2-17 4-26 5 6-30 8-62 0-89z" fill="#212c50"/><path d="M82 164h36l-7 92H89z" fill="#8a2f50"/><path d="M86 164c4 14 24 14 28 0" fill="#c98a5e"/><path d="M84 168c6 24 26 24 32 0" fill="none" stroke="#ffc62b" stroke-width="2.500"/><circle cx="100" cy="188" r="4" fill="#ffc62b"/><path d="M80 166l-9 24 15 10zM120 166l9 24-15 10z" fill="#3b4c80"/><circle cx="78" cy="220" r="3.500" fill="#fff"/><circle cx="77" cy="238" r="3.500" fill="#fff"/><g class="cross" transform="translate(14) scale(.86 1)"><path d="M48 194c10 32 60 34 86 24M152 194c-10 28-50 38-80 30" fill="none" stroke="#4a5c94" stroke-width="25" stroke-linecap="round"/><path d="M48 194c10 32 60 34 86 24M152 194c-10 28-50 38-80 30" fill="none" stroke="#2c3a66" stroke-width="20" stroke-linecap="round"/><circle cx="66" cy="222" r="9" fill="#c98a5e"/></g>
<g transform="translate(-9 -14.400) scale(1.09)"><g class="head"><path d="M100 11C62 11 42 40 43 80 44 112 34 136 38 164 40 182 50 196 62 200 58 188 66 178 68 164L72 142H128L132 164C134 178 142 188 138 200 150 196 162 182 163 162 166 136 156 112 157 80 158 40 138 11 100 11z" fill="#2a1c1d"/><path d="M47 120c-6 18-6 38 2 56M56 142c-4 14-2 28 4 42M153 120c6 18 6 38-2 56M144 142c4 14 2 28-4 42" fill="none" stroke="#6a4640" stroke-width="2.400" stroke-linecap="round" opacity=".85"/>
<path d="M85 138h30v26c-6 8-24 8-30 0z" fill="#b97b52"/><path d="M53 86c-8-4-11 3-9 12 1 9 5 15 11 15zM147 86c8-4 11 3 9 12-1 9-5 15-11 15z" fill="#c4875c"/><path d="M48 93c-1 4 0 9 3 12M152 93c1 4 0 9-3 12" fill="none" stroke="#95603d" stroke-width="1.800" stroke-linecap="round"/>
<path d="M52 80C51 46 70 28 100 28s49 18 48 52c1 15 0 29-5 42-8 20-25 34-43 34s-35-14-43-34C52 109 51 95 52 80z" fill="#d99f74"/><path d="M66 60c6-19 20-26 34-26s28 7 34 26c-18-8-50-8-68 0z" fill="#eabd93" opacity=".75"/><path d="M86 146c8 5 20 5 28 0-3 6-8 9-14 9s-11-3-14-9z" fill="#eabd93" opacity=".6"/><path d="M148 80c1 15 0 29-5 42-7 17-20 30-35 33 16-14 28-38 30-70z" fill="#a9683f" opacity=".2"/>
<ellipse cx="67" cy="110" rx="13" ry="9" fill="#e8685f" opacity=".32"/><ellipse cx="133" cy="110" rx="13" ry="9" fill="#e8685f" opacity=".32"/><ellipse cx="65" cy="106" rx="6" ry="3" fill="#fbd9b8" opacity=".5"/><ellipse cx="135" cy="106" rx="6" ry="3" fill="#fbd9b8" opacity=".5"/>
<g class="fc"><path d="M96 84c0 8-3 12-6 16-3 5 0 9 5 8 3 3 7 3 10 0 5 1 8-3 5-8-3-4-6-8-6-16z" fill="#e4ae83"/><path d="M104 86c1 6 3 10 6 14 3 5 0 9-5 8 1-7 0-15-1-22z" fill="#a9683f" opacity=".28"/><path d="M90 102c-2 3 0 7 5 6M110 102c2 3 0 7-5 6M95 108c3 2.500 7 2.500 10 0" fill="none" stroke="#965b39" stroke-width="1.800" stroke-linecap="round"/><ellipse cx="99" cy="101" rx="3.200" ry="2.600" fill="#f8d3ae" opacity=".9"/><path d="M91.500 103.500a3.600 3.600 0 1 0-1.500 6.300" fill="none" stroke="#ffcf4a" stroke-width="2" stroke-linecap="round"/>
${eye(75, 87, -1, 1.14, '#bb8258', true)}${eye(125, 87, 1, 1.14, '#bb8258', true)}<g class="brl"><path transform="translate(3 -5) rotate(-2 74 66)" d="M54.500 70C61 60 74 56.500 91 62 92 64 91.500 66.500 90 67.500 76 62.500 65 64 54.500 70z" fill="#2f1f1c"/></g><g class="brr"><path d="M145.500 70C139 60 126 56.500 109 62 108 64 108.500 66.500 110 67.500 124 62.500 135 64 145.500 70z" fill="#2f1f1c"/></g><path d="M74 121c-2.500 3-2.500 7 0 10M126 121c2.500 3 2.500 7 0 10" fill="none" stroke="#a9683f" stroke-width="1.700" stroke-linecap="round" opacity=".7"/><g transform="translate(98 126) rotate(6) scale(1.16)">${mouth('#7e2135', '#b93a4a')}</g></g>
<path d="M112 34C90 37 67 48 58 70 55 78 54 84 53 92 45 84 42 72 45 54 51 28 72 12 100 12 132 12 151 30 155 56 157 72 155 84 147 92 147 82 146 74 142 66 136 51 126 39 112 34z" fill="#33211f"/><path d="M112 31C92 29 70 35 55 54M110 24C94 19 74 23 60 38M104 20c-8-2-18-1-26 3M116 31c14 6 25 16 31 34M117 22c13 4 25 14 32 28M112 17c8 1 16 4 23 9" fill="none" stroke="#7a524a" stroke-width="2" stroke-linecap="round" opacity=".85"/><path d="M112 34c3-7 3-14 1-22" stroke="#1d1213" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M62 58C54 74 55 96 51 116 50 126 52 134 55 140M134 48C145 64 146 88 146 104 146 118 150 128 147 140M130 42c12 14 18 32 19 50" fill="none" stroke="#33211f" stroke-width="2.400" stroke-linecap="round"/>
<g fill="none" stroke="#f3b62c" stroke-width="2.600"><ellipse cx="48" cy="125" rx="8.500" ry="12"/><ellipse cx="152" cy="125" rx="8.500" ry="12"/></g><path d="M42 119c1-4 3-6 5-6M146 119c1-4 3-6 5-6" fill="none" stroke="#fff0b8" stroke-width="1.500" stroke-linecap="round"/></g></g>
<g transform="translate(9)">${arm(-1,'#2c3a66','#4a5c94','#c98a5e',`<g class="held" transform="translate(39 250) rotate(180) scale(.72) translate(-100 -84)">${GLASSES}</g><g class="glove"><circle cx="39" cy="246" r="22" fill="#e8323c"/><circle cx="56" cy="238" r="9" fill="#e8323c" stroke="#a31c2c" stroke-width="2.500"/><path d="M24 222h30v9H24z" fill="#fff"/><path d="M28 254q10 9 22 1" stroke="#a31c2c" stroke-width="3" fill="none"/></g><g class="slipper" transform="translate(39 252) rotate(80)"><path d="M-8-9c14-6 46-6 48 6s-32 12-48 6z" fill="#e23a70"/><path d="M12-11c8 2 16 8 16 18l-14 1c2-8 0-14-6-18z" fill="#ffc62b"/></g>`)}</g><g transform="translate(-9)">${arm(1,'#2c3a66','#4a5c94','#c98a5e','<path class="two2" d="M158 246l-5 17M165 246l5 17" stroke="#c98a5e" stroke-width="7" stroke-linecap="round"/>')}</g></g></g></g>`;
const FX = `<g class="fx angry"><g transform="translate(180 30)" stroke="#e8323c" stroke-width="7" fill="none" stroke-linecap="round"><path d="M-7-18v11h-11M7-18v11h11M-7 18V7h-11M7 18V7h11"/></g><g fill="#fff" opacity=".9"><circle cx="24" cy="40" r="9"/><circle cx="12" cy="28" r="7"/><circle cx="336" cy="40" r="9"/><circle cx="348" cy="28" r="7"/></g></g><g class="fx love" fill="#ff4f81"><path d="M180 52c-22-14-24-34-10-36 6 0 9 4 10 8 1-4 4-8 10-8 14 2 12 22-10 36z"/><path d="M150 26c-12-8-13-19-5-20 3 0 5 2 5 5 0-3 2-5 5-5 8 1 7 12-5 20zM212 24c-12-8-13-19-5-20 3 0 5 2 5 5 0-3 2-5 5-5 8 1 7 12-5 20z"/></g><g class="fx spark" stroke="var(--sun)" stroke-width="7" stroke-linecap="round"><path d="M180 26V4M156 32l-13-17M204 32l13-17M140 50l-20-8M220 50l20-8"/></g><g class="fx tears" fill="#5cc3ff" stroke="#fff" stroke-width="2"><path d="M34 84c-9 12-13 18-7 24s15-2 13-10zM328 86c9 12 13 18 7 24s-15-2-13-10zM18 62c-6 8-9 13-5 17s11-2 9-8zM342 64c6 8 9 13 5 17s-11-2-9-8z"/></g><g class="fx stars" fill="var(--sun)" stroke="#d99a00" stroke-width="2"><g transform="translate(180 24)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g><g transform="translate(140 40) scale(.7)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g><g transform="translate(222 40) scale(.7)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g><g class="fx music" fill="#7a4fe0" stroke="#7a4fe0"><g transform="translate(180 26)"><path d="M-8 12V-12l18-5v23" fill="none" stroke-width="5"/><ellipse cx="-13" cy="12" rx="7" ry="5"/><ellipse cx="5" cy="6" rx="7" ry="5"/></g><g transform="translate(18 44) scale(.8)"><path d="M-8 12V-12l18-5v23" fill="none" stroke-width="5"/><ellipse cx="-13" cy="12" rx="7" ry="5"/><ellipse cx="5" cy="6" rx="7" ry="5"/></g><g transform="translate(344 44) scale(.8)"><path d="M-8 12V-12l18-5v23" fill="none" stroke-width="5"/><ellipse cx="-13" cy="12" rx="7" ry="5"/><ellipse cx="5" cy="6" rx="7" ry="5"/></g></g><g transform="translate(-24 74)"><g class="fx pow"><path d="M160 92l13 19 21-12-3 23 25 3-19 16 15 19-25 0 0 24-19-14-15 20-8-23-24 8 9-22-22-11 23-9-8-23 23 7z" fill="#ffc62b" stroke="#e8323c" stroke-width="5" stroke-linejoin="round"/><text x="166" y="146" text-anchor="middle" font-size="24" font-weight="800" fill="#e8323c" font-family="inherit" transform="rotate(-8 166 140)">BUMM</text></g></g><g class="fx dizzy" fill="var(--sun)" stroke="#d99a00" stroke-width="2"><g class="orbit" style="animation-delay:-0s"><g transform="scale(.8)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g><g class="orbit" style="animation-delay:-.45s"><g transform="scale(.8)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g><g class="orbit" style="animation-delay:-.9s"><g transform="scale(.8)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g><g class="orbit" style="animation-delay:-1.35s"><g transform="scale(.8)"><path d="M0-13l4 8 9 1-6.500 6 1.500 9L0 7l-8 4 1.500-9L-13-4l9-1z"/></g></g></g><g class="fx flash"><circle cx="40" cy="120" r="150" fill="#fff" opacity=".75"/><path d="M40 60l10 46 46 14-46 14-10 46-10-46-46-14 46-14z" fill="#fff"/></g><g class="fx rain"><path d="M52 28a18 18 0 0 1 32-14 24 24 0 0 1 46 4 16 16 0 0 1 4 32H62a14 14 0 0 1-10-22z" fill="#8f96b3"/><g class="drops" stroke="#5cc3ff" stroke-width="5" stroke-linecap="round"><path d="M66 58l-4 14M88 58l-4 14M110 58l-4 14M132 58l-4 14M76 82l-4 14M122 82l-4 14"/></g></g><g class="fx shoe"><g class="fly"><path d="M-22-9c14-6 46-6 48 6s-32 12-48 6z" fill="#e23a70"/><path d="M-2-11c8 2 16 8 16 18L0 8c2-8 0-14-6-18z" fill="#ffc62b"/></g></g>`;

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
  flower: { m: 'talk', b: -14, r: -118, n: 4, f: 8, x: -24, k: 'flower' }, flowerHappy: { e: 'shut', r: -118, n: 4, f: 6, x: -22, k: 'flower' },
  blind: { m: 'oh', e: 'dot', b: -12, r: -88, l: 88, k: 'nog shake' }, squint: { m: 'talk', b: -14, n: 10, f: 7, r: -95 },
  grab: { m: 'talk', r: -96, n: 9, f: 8, x: 14 }, thief: { m: 'laugh', e: 'shut', r: -132, n: -7, x: -8, k: 'held' }, fingers: { m: 'talk', r: -132, l: 138, f: 6, k: 'held two' }, fingersOh: { m: 'oh', b: -10, r: -132, l: 138, f: 6, k: 'held two' }, fingers2: { m: 'talk', l: 138, f: 6, k: 'two' }, giveBack: { m: 'laugh', e: 'shut', r: -92, l: 20, n: 6, x: 10, k: 'held jump' },
  windup: { m: 'grr', b: 15, r: 60, n: -12, f: 8, x: -14, k: 'glove' }, punch: { m: 'talk', b: 15, r: -112, n: 10, f: 9, x: 34, k: 'glove' }, punchDone: { m: 'laugh', e: 'shut', r: -150, l: 40, f: 6, k: 'glove' }, hit: { m: 'oh', e: 'shut', b: -14, n: -16, f: -9, x: -14, l: 60, r: -40 }, dizzy: { m: 'oh', e: 'swirl', n: -4, l: 20, r: -20, k: 'dizzy' },
  kneel: { m: 'talk', b: -14, r: -104, n: 3, f: 8, x: -32, k: 'flower kneel' }, kneelHappy: { m: 'laugh', e: 'shut', r: -104, l: 130, n: 3, f: 6, x: -32, k: 'flower kneel' }, moved: { m: 'oh', b: -14, l: 150, r: -150, f: 7, x: -30 },
  wow: { m: 'oh', f: 8, b: -12, x: -30 }, meltFar: { e: 'shut', f: 6, x: -30 },
  aim: { m: 'grr', b: 15, r: -165, n: -8, f: 8, k: 'slipper' }, thrown: { m: 'talk', b: 14, r: -80, n: 10, f: 9, x: 8 }, duck: { m: 'oh', b: -16, l: 150, r: -150, f: 5, k: 'kneel shake' },
  dance: { m: 'laugh', l: 130, r: -60, f: 5, k: 'sway' }, danceShut: { m: 'laugh', e: 'shut', l: 70, r: -140, f: 5, k: 'sway' }, selfie: { m: 'laugh', l: 118, r: -20, n: 5, f: -4, x: 10, k: 'phone' }, model: { m: 'smile', e: 'open', l: 138, r: -20, n: 6, f: 6, x: 10, k: 'two' },
  soaked: { m: 'sad', e: 'lid', b: -14, f: 0 }, tongue: { m: 'tongue', e: 'shut', b: -4, n: 7, f: 8, l: 135, r: -20 }, treat: { m: 'talk', r: -86, n: 5, f: 8, x: -14, k: 'jilapi' }, pull: { m: 'talk', b: 13, r: -100, n: 8, f: 8, x: 26 }, pulled: { m: 'grr', e: 'shut', b: -14, n: 12, f: 6, l: 60, r: -30, k: 'shake' }, bow: { m: 'smile', e: 'shut', n: 17, l: 20, r: -20, f: 4, x: -24 }, belly: { m: 'laugh', e: 'shut', n: 14, l: -26, r: 20, k: 'shake' }, point: { m: 'laugh', r: -92, n: -5, f: 7 },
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
  if (simple()) return '';
  const [pair, fx = ''] = anyOf(TOGETHER[pose]); const [his, hers] = poses(pair);
  return `<svg class="couple" viewBox="0 -20 360 310" aria-hidden="true" data-fx="${fx}" ${attrs}><g transform="translate(4)">${drawn(HIM, 'him', his)}</g><g transform="translate(177 48) scale(.83)">${drawn(HER, 'her', hers)}</g>${FX}</svg>`;
}
// The couple with a speech bubble over it.
export const talkingCouple = (cls = '', unit = '') => simple() ? '' : `<div class="couple-box ${cls}" aria-hidden="true"><div class="couple-talk"></div>${couple('still', `data-play="${unit}"`)}</div>`;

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
  const joke = !simple() && Math.random() < 0.35 ? (ok ? draw('right', RIGHT) : draw('wrong', WRONG)).slice(1, 3) : null;
  coach(root, tip.text.map((x, i) => (joke ? `<b class="coach-joke">${esc(joke[i])}</b> ` : '') + bold(x)));
  const el = root.lastElementChild.querySelector('.couple'); if (!el) return;
  if (seen) seen.observe(el);
  const [pair, fx] = anyOf(TOGETHER[ok ? (Math.random() < 0.3 ? 'five' : 'happy') : Math.random() < 0.5 ? 'blame' : 'oops']);
  act(el, ...poses(pair), fx);
  later(el, () => { if (el.isConnected) act(el, ...poses(Math.random() < 0.5 ? 'explain/listen' : 'listen/explain')); }, 1800);
}
// While the learner thinks: a tip about the unit, without a play that takes the attention away.
export function aside(root, unit) {
  const { text } = unitTip(unit);
  coach(root, text.map(bold), 'on-look');
  const el = root.lastElementChild.querySelector('.couple'); if (!el) return;
  if (seen) seen.observe(el);
  act(el, ...poses(Math.random() < 0.5 ? 'explain/listen' : 'listen/explain'));
}

const COLOURS = ['#ff8a1f', '#ffc62b', '#e23a70', '#0f9d8a', '#7a4fe0', '#3fb4f0'];
// The book theme: the tip about the unit as a line of its own, where the game theme has it in the speech bubble.
export const tipBox = (unit) => { const [bn, en] = unitTip(unit).text.map(bold); return `<div class="coach"><div class="coach-say">${both(bn, en)}</div></div>`; };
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
