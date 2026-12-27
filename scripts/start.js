// First file of the live site (scripts/build.mjs saves it as js/app.js): fetches what belongs to the chosen level,
// then starts the app itself (js/main.js). Without the build js/app.js is the app and nothing has to be fetched.
import { openLevels } from '../js/my-level.js';

async function start() {
  const packs = await Promise.all(openLevels().map(async (id) => {
    const res = await fetch(`js/levels/${id}.json`);
    if (!res.ok) throw new Error(`${id}: ${res.status}`);
    return res.json();
  }));
  const all = {}; // { stories: { id: … }, scenes: { id: … }, … } of all open levels together
  for (const pack of packs) for (const [part, list] of Object.entries(pack)) all[part] = Object.assign(all[part] || {}, list);
  globalThis.levelPacks = all;
  await import('./main.js');
}
function failed(err) {
  console.error(err);
  const app = document.getElementById('app');
  app.innerHTML = '<div class="card empty"><p>লোড হলো না। ইন্টারনেট দেখে আবার চেষ্টা করো।<br>This did not load. Check the internet connection and try again.</p><button class="btn primary">আবার চেষ্টা · Try again</button></div>';
  app.querySelector('button').onclick = () => location.reload();
}
start().catch(failed);
