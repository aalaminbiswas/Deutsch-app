// Short ways to write the cards of a lesson; the format is explained in index.js.
const card = (who) => (part, bn, en, show = {}, ask = null) => ({ who, part, say: [bn, en], ...show, ...(ask && { ask }) });
export const w = card('w'); // Frau Jilapi speaks: she teaches
export const h = card('h'); // Herr Brezel speaks: he asks and makes the usual mistakes
// The right answer comes first; `ok` says why it is right, `hint` helps after a wrong tap.
export const q = (options, okBn, okEn, hintBn, hintEn) => ({ options, ok: [okBn, okEn], hint: [hintBn, hintEn] });
