// Runs on Vercel at every deployment (vercel.json), not on your own computer: the app also works without it.
// The app is about 250 small files. A phone asks for them one after another, which makes the start slow,
// so this puts them into one file, js/app.js, the long story texts into js/stories.json, the translations
// of the sentences into js/sentences.json and the story lessons of the cheat sheets into js/steps.json.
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

// 1. The long story texts go into a file of their own (js/game/story-text.js loads it after the first screen).
const { default: stories } = await import(path.join(root, 'data/stories/index.js'));
const texts = Object.fromEntries(Object.entries(stories).map(([id, s]) => [id, s.scenes.map((x) => [x.beats, x.practice])]));
const short = Object.fromEntries(Object.entries(stories).map(([id, s]) => [id, { ...s, scenes: s.scenes.map(({ beats, practice, ...rest }) => rest) }]));
if (JSON.stringify(texts) !== JSON.stringify(JSON.parse(JSON.stringify(texts)))) throw new Error('A story contains something that JSON cannot store');
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'app-'));
['js', 'data'].forEach((f) => fs.cpSync(path.join(root, f), path.join(work, f), { recursive: true }));
fs.writeFileSync(path.join(work, 'data/stories/index.js'), `export default ${JSON.stringify(short)};`);
// The word lists of the side stories come from the same files as their texts: here only the lists.
const { default: _, ...lists } = await import(path.join(root, 'data/stories/side/index.js'));
fs.writeFileSync(path.join(work, 'data/stories/side/index.js'), Object.entries(lists).map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};`).join('\n'));

// The story lessons of the cheat sheets are only needed there.
const { default: steps } = await import(path.join(root, 'data/steps/index.js'));
fs.writeFileSync(path.join(work, 'data/steps/index.js'), 'export default {};');

const { default: sentences } = await import(path.join(root, 'data/sentences/index.js'));
fs.writeFileSync(path.join(work, 'data/sentences/index.js'), 'export default null;');

// 2. All JavaScript in one file, and the styles inside the page: the first screen needs only the page itself.
esbuild(work, ['js/app.js', '--bundle', '--format=esm', `--outfile=${path.join(out, 'js/app.js')}`]);
fs.writeFileSync(path.join(out, 'js/stories.json'), JSON.stringify(texts));
fs.writeFileSync(path.join(out, 'js/sentences.json'), JSON.stringify(sentences));
fs.writeFileSync(path.join(out, 'js/steps.json'), JSON.stringify(steps));
const page = path.join(out, 'index.html');
fs.writeFileSync(page, fs.readFileSync(page, 'utf8').replace(/<link rel="stylesheet" href="(css\/[a-z]+\.css)">/g, (_, file) => `<style>${esbuild(root, [file]).replaceAll('../', '')}</style>`));

fs.rmSync(work, { recursive: true });

// 3. The list of files that installed phones keep.
execFileSync('node', [path.join(root, 'scripts/build-sw.mjs'), out, '--bundled'], { stdio: 'inherit' });
