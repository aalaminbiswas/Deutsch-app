// Runs on Vercel at every deployment (vercel.json), not on your own computer: the app also works without it.
// The app is about 250 small files. A phone asks for them one after another, which makes the start slow,
// so this puts them into one file, js/main.js, and everything that belongs to a level into two files of that level.
//   node scripts/build.mjs <folder>     builds a copy into that folder, to try it out
import { execFileSync } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const target = process.argv[2];
if (!target && !process.env.VERCEL) { console.error('This would replace js/app.js. Give a folder: node scripts/build.mjs /tmp/site'); process.exit(1); }
const out = target ? path.resolve(target) : root;
if (target) {
  fs.mkdirSync(out, { recursive: true });
  ['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'fonts', 'icons'].forEach((f) => fs.cpSync(path.join(root, f), path.join(out, f), { recursive: true }));
}
const esbuild = (from, args) => execFileSync('npx', ['--yes', 'esbuild@0.28.2', ...args, '--minify', '--charset=utf8', '--target=es2021', '--log-level=error', '--allow-overwrite'], { cwd: from, stdio: ['ignore', 'pipe', 'inherit'], maxBuffer: 1e8 }).toString();

// 1. What belongs to one level goes into files of that level, so that a phone loads only the level that is chosen (js/my-level.js):
//    js/levels/<level>.json        needed at the start (scripts/start.js)
//    js/levels/<level>-texts.json  the long texts, needed a moment later (js/game/story-text.js)
const load = async (file) => import(path.join(root, file));
const { LEVEL_IDS: LEVELS } = await load('js/my-level.js');
const { default: data } = await load('data/level-data.js');
const { default: stories } = await load('data/stories/index.js');
const cheats = await load('data/cheats/index.js');
const mapValues = (list, f) => Object.fromEntries(Object.entries(list).map(([id, x]) => [id, f(x, id)]));
const parts = { // the module of each part is replaced below by one that reads it from the files
  data: mapValues(data, ({ vocab, ...rest }) => rest), // the vocabulary of all levels stays in js/main.js
  stories: mapValues(stories, (s) => ({ ...s, scenes: s.scenes.map(({ beats, practice, ...rest }) => rest) })),
  cheats: Object.fromEntries(cheats.default.map((c) => [c.id, c.find ? { ...c, find: [c.find.source, c.find.flags] } : c])),
  cheatTests: cheats.TESTS,
};
const PLAIN = { scenes: 'data/scenes/index.js', dialogs: 'data/dialogs/index.js', talks: 'data/talks/index.js', why: 'data/why/index.js', glosses: 'data/glosses/index.js', grammarTests: 'data/tests/grammar.js', textTests: 'data/tests/texts.js' };
for (const [part, file] of Object.entries(PLAIN)) parts[part] = (await load(file)).default;
const { default: steps } = await load('data/steps/index.js');
const { default: sentences } = await load('data/sentences/index.js');
const texts = { stories: mapValues(stories, (s) => s.scenes.map((x) => [x.beats, x.practice])), steps };

// The translations have no level of their own: each level gets the sentences that stand on its pages.
const onPages = Object.fromEntries(LEVELS.map((id) => [id, new Set(JSON.parse(execFileSync('node', [path.join(root, 'scripts/level-sentences.mjs'), id], { maxBuffer: 1e8 })))]));
const nowhere = Object.keys(sentences).filter((s) => !LEVELS.some((id) => onPages[id].has(s)));

const levelOf = (id) => LEVELS.find((lvl) => id === lvl || id.startsWith(`${lvl}-`)) || (() => { throw new Error(`"${id}" does not begin with its level`); })();
const partOf = (list, lvl) => Object.fromEntries(Object.entries(list).filter(([id]) => levelOf(id) === lvl));
// JSON.stringify leaves out functions and turns a RegExp into {} without a word: stop instead.
const json = (value) => JSON.stringify(value, (key, x) => { if (typeof x === 'function' || x instanceof RegExp || x === Infinity || Number.isNaN(x)) throw new Error(`JSON cannot store ${key}: ${x}`); return x; });
fs.mkdirSync(path.join(out, 'js/levels'), { recursive: true });
for (const lvl of LEVELS) {
  const save = (name, value) => fs.writeFileSync(path.join(out, `js/levels/${name}.json`), json(value));
  save(lvl, mapValues(parts, (list) => partOf(list, lvl)));
  save(`${lvl}-texts`, { ...mapValues(texts, (list) => partOf(list, lvl)), sentences: Object.fromEntries(Object.entries(sentences).filter(([s]) => onPages[lvl].has(s) || nowhere.includes(s))) });
}

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'app-'));
['js', 'data'].forEach((f) => fs.cpSync(path.join(root, f), path.join(work, f), { recursive: true }));
fs.copyFileSync(path.join(root, 'scripts/start.js'), path.join(work, 'js/start.js'));
const replace = (file, text) => fs.writeFileSync(path.join(work, file), text);
const others = (module, name = '') => Object.entries(module).filter(([k]) => k !== 'default' && k !== name).map(([k, value]) => `export const ${k} = ${json(value)};\n`).join('');
replace('data/level-data.js', "import VOCAB from './vocab.js';\nexport default Object.fromEntries(Object.entries(levelPacks.data).map(([id, data]) => [id, { ...data, vocab: VOCAB[id] }]));");
replace('data/stories/index.js', 'export default levelPacks.stories;');
replace('data/cheats/index.js', `${others(cheats, 'TESTS')}export const TESTS = levelPacks.cheatTests;\nexport default Object.values(levelPacks.cheats).map((c) => (c.find ? { ...c, find: new RegExp(...c.find) } : c));`);
replace('data/talks/index.js', `${others(await load('data/talks/index.js'))}export default levelPacks.talks;`);
for (const part of ['scenes', 'dialogs', 'why', 'grammarTests', 'textTests']) replace(PLAIN[part], `export default levelPacks.${part};`);
// The word meanings that all levels share stay in the app; the ones of single units come with their level.
const shared = fs.readFileSync(path.join(root, PLAIN.glosses), 'utf8').replace(/^import \w+ from '\.\/(a2|b1|b2|side)\/.*\n/gm, '').replace(/export default ofLevel\([\s\S]*$/, 'export default levelPacks.glosses;');
if (!shared.endsWith('levelPacks.glosses;')) throw new Error('data/glosses/index.js looks different than expected');
replace(PLAIN.glosses, shared);
replace('data/read-words.js', `export default ${json((await load('data/read-words.js')).default)};`);
// The word lists of the side stories come from the same files as their texts: here only the lists.
replace('data/stories/side/index.js', others(await load('data/stories/side/index.js')));
replace('data/steps/index.js', 'export default {};');
replace('data/sentences/index.js', 'export default null;');

// 2. All JavaScript in one file, and the styles inside the page: the first screen needs only the page itself.
// js/app.js is the small first file, which fetches the level; js/main.js is the app.
esbuild(work, ['js/app.js', '--bundle', '--format=esm', `--outfile=${path.join(out, 'js/main.js')}`]);
esbuild(work, ['js/start.js', '--bundle', '--format=esm', '--external:./main.js', `--outfile=${path.join(out, 'js/app.js')}`]);
const page = path.join(out, 'index.html');
fs.writeFileSync(page, fs.readFileSync(page, 'utf8').replace(/<link rel="stylesheet" href="(css\/[a-z]+\.css)">/g, (_, file) => `<style>${esbuild(root, [file]).replaceAll('../', '')}</style>`)
  .replace('</head>', '  <link rel="modulepreload" href="js/main.js">\n</head>'));

fs.rmSync(work, { recursive: true });

// 3. The list of files that installed phones keep.
execFileSync('node', [path.join(root, 'scripts/build-sw.mjs'), out, '--bundled'], { stdio: 'inherit' });
