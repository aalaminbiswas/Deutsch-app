// The two looks of the app: the game with the couple and the landscapes, or the simple one with text only.
// Both have the same content and the same functions. The simple look leaves the drawings out here in the code; its colours and shapes are in css/simple.css.
import { store } from './store.js';

export const simple = () => store.get().settings.look === 'simple';
