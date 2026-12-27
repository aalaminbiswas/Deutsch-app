// The long texts of the stories (beats and practice). On the live site scripts/build.mjs keeps them out of js/app.js,
// because they are half of the whole app and "Heute" does not need them. They are loaded right after the first screen.
// Without the build the stories are complete from the beginning and there is nothing to load.
import STORIES from '../../data/stories/index.js';

const scenes = Object.entries(STORIES).flatMap(([id, story]) => story.scenes.map((scene, i) => ({ id, i, scene })));
let ready = scenes.every(({ scene }) => scene.beats);
let loading = null;

export const textReady = () => ready;
export function loadText() {
  if (ready) return Promise.resolve();
  loading ||= fetch('js/stories.json').then((res) => { if (!res.ok) throw new Error(`stories.json: ${res.status}`); return res.json(); }).then((texts) => {
    scenes.forEach(({ id, i, scene }) => { [scene.beats, scene.practice] = texts[id]?.[i] || [[], []]; });
    ready = true;
  }).catch((err) => { loading = null; throw err; }); // the next try starts again
  return loading;
}
