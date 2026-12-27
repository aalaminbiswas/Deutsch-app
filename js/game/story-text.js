// The long texts of the stories (beats and practice) and the translations of the other sentences. On the live site scripts/build.mjs keeps them out of js/app.js,
// because they are half of the whole app and "Heute" does not need them. They are loaded right after the first screen.
// Every level has a file of its own; only those of the open levels are loaded.
// Without the build the stories are complete from the beginning and there is nothing to load.
import STORIES from '../../data/stories/index.js';
import STEPS from '../../data/steps/index.js';
import { setSentences } from '../sentences.js';
import { openLevels } from '../my-level.js';

const scenes = Object.entries(STORIES).flatMap(([id, story]) => story.scenes.map((scene, i) => ({ id, i, scene })));
let ready = scenes.every(({ scene }) => scene.beats);
let loading = null;

export const textReady = () => ready;
export function loadText() {
  if (ready) return Promise.resolve();
  const get = (file) => fetch(`js/${file}`).then((res) => { if (!res.ok) throw new Error(`${file}: ${res.status}`); return res.json(); });
  loading ||= Promise.all(openLevels().map((id) => get(`levels/${id}-texts.json`))).then((files) => {
    const [texts, sentences, steps] = ['stories', 'sentences', 'steps'].map((part) => Object.assign({}, ...files.map((f) => f[part])));
    Object.assign(STEPS, steps);
    setSentences(sentences);
    scenes.forEach(({ id, i, scene }) => { [scene.beats, scene.practice] = texts[id]?.[i] || [[], []]; });
    ready = true;
  }).catch((err) => { loading = null; throw err; }); // the next try starts again
  return loading;
}
