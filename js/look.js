// The theme chosen in Settings: 'game', or 'simple' (the book). Both have the same pages; the book has its own colours (css/book.css)
// and leaves out the two characters with their jokes and the traffic on the map.
import { store } from './store.js';
export const simple = () => store.get().settings.look === 'simple';
