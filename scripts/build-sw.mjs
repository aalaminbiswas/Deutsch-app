// Regenerates the precache list + version in sw.js. Run after changing files:
//   node scripts/build-sw.mjs
// scripts/build.mjs also calls it, for the finished app in another folder and with all JavaScript in one file.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const root = process.argv[2] || path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const bundled = process.argv.includes('--bundled');
const include = ['index.html', 'manifest.webmanifest', ...(bundled ? ['js/app.js', 'js/main.js', 'js/levels'] : ['css', 'js', 'data']), 'fonts', 'icons'];
const files = [];
const walk = (p) => { const s = fs.statSync(path.join(root, p)); if (s.isDirectory()) fs.readdirSync(path.join(root, p)).sort().forEach((f) => walk(path.join(p, f))); else files.push(p.split(path.sep).join('/')); };
include.forEach(walk);
const hash = crypto.createHash('sha1'); files.forEach((f) => hash.update(f).update(fs.readFileSync(path.join(root, f))));
const version = hash.digest('hex').slice(0, 10);
// Files of one level are kept only on phones that have this level open: see sw.js.
const levelOf = (f) => /^js\/levels\/(\w+?)(-texts)?\.json$/.exec(f)?.[1];
const levels = {}; files.forEach((f) => { if (levelOf(f)) (levels[levelOf(f)] ||= []).push(`./${f}`); });
const swPath = path.join(root, 'sw.js');
let sw = fs.readFileSync(swPath, 'utf8');
// After a merge conflict in sw.js, keep one side: everything that differs is generated below anyway.
sw = sw.replace(/<<<<<<< .*\n([\s\S]*?)=======\n[\s\S]*?>>>>>>> .*\n/g, '$1');
sw = sw.replace(/const VERSION = '.*?';/, `const VERSION = '${version}';`)
       .replace(/const FILES = \[[\s\S]*?\];/, `const FILES = [\n  './',\n${files.filter((f) => !levelOf(f)).map((f) => `  './${f}',`).join('\n')}\n];`)
       .replace(/const LEVEL_FILES = .*;/, () => `const LEVEL_FILES = ${JSON.stringify(levels)};`);
fs.writeFileSync(swPath, sw);
console.log(`sw.js: ${files.length} files, version ${version}`);
