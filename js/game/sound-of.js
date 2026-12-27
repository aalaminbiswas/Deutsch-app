// Which recording belongs to the sentence of a kept word? The stories were recorded line by line, and a line can have
// several sentences: then the whole line is played. No DOM here, so it can be tested in Node.
import STORIES from '../../data/stories/index.js';
import SCENES from '../../data/scenes/index.js';
import { isRecorded } from '../tts.js';

const LONGEST = 450; // characters; longer texts are recorded sentence by sentence as well

function* lines() {
  for (const { scenes } of Object.values(STORIES)) for (const scene of scenes) {
    if (scene.recap) yield scene.recap[0];
    for (const beat of [...(scene.beats || []), ...(scene.practice || [])]) for (const part of Object.values(beat)) if (typeof part?.[0] === 'string') yield part[0];
  }
  for (const scene of Object.values(SCENES)) for (const line of scene.lines) yield line.t;
}
const found = new Map();
// The text to play, or null if nothing was recorded.
export function soundOf(sentence) {
  if (!sentence || isRecorded(sentence)) return sentence || null;
  if (!found.has(sentence)) for (const text of lines()) if (text.length <= LONGEST && text.includes(sentence) && isRecorded(text)) { found.set(sentence, text); break; }
  return found.get(sentence) || null;
}
