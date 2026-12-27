// Short ways to write a lesson; the format is explained in index.js.
const part = (kind) => (bn, en, ...blocks) => ({ kind, title: [bn, en], blocks });
export const U = part('u');
export const M = part('m');
export const X = part('x');
export const B = part('b');
export const p = (bn, en) => ({ p: [bn, en] });
export const s = (...line) => ({ s: line });
export const g = (...words) => ({ g: words });
export const ol = (...steps) => ({ ol: steps });
export const t = (table) => ({ t: table });
export const skip = (bn, en) => ({ skip: [bn, en] });
export const diff = { sheet: 'diff' };
export const tip = { sheet: 'tip' };
// The right answer comes first; `ok` says why it is right, `hint` helps after a wrong tap.
export const ask = (bn, en, options, okBn, okEn, hintBn, hintEn) => ({ ask: [bn, en], options, ok: [okBn, okEn], hint: [hintBn, hintEn] });
