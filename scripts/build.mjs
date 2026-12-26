// Runs on Vercel at every deployment (vercel.json), not on your own computer: the app also works without it.
// The app is about 250 small files. A phone asks for them one after another, which makes the start slow,
// so this puts them into one file, js/app.js, and lists only what is still needed in sw.js.
//   node scripts/build.mjs <folder>     builds a copy into that folder, to try it out
import { execFileSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const target = process.argv[2];
if (!target && !process.env.VERCEL) { console.error('This would replace js/app.js. Give a folder: node scripts/build.mjs /tmp/site'); process.exit(1); }
const out = target ? path.resolve(target) : root;
if (target) {
  fs.mkdirSync(out, { recursive: true });
  ['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'fonts', 'icons', 'img'].forEach((f) => fs.cpSync(path.join(root, f), path.join(out, f), { recursive: true }));
}
const esbuild = (args) => execFileSync('npx', ['--yes', 'esbuild@0.28.2', ...args, '--minify', '--charset=utf8', '--target=es2021', '--log-level=error', '--allow-overwrite'], { cwd: root, stdio: 'inherit' });
esbuild(['js/app.js', '--bundle', '--format=esm', `--outfile=${path.join(out, 'js/app.js')}`]);
execFileSync('node', [path.join(root, 'scripts/build-sw.mjs'), out, '--bundled'], { stdio: 'inherit' });
