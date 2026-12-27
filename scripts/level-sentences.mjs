// Which translations a level needs: the keys of data/sentences/ that stand on its pages, as JSON. Used by scripts/build.mjs.
//   node scripts/level-sentences.mjs b1
// A process of its own for each level, because the chosen level is read only once (js/my-level.js).
globalThis.buildLevel = process.argv[2];
globalThis.window = globalThis;
Object.defineProperty(globalThis, 'localStorage', { value: { getItem: () => null, setItem() {}, removeItem() {} } });
const { pageTexts, longTexts } = await import('./page-texts.mjs');
const { sentencesIn } = await import('../js/sentences.js');
const { default: SENTENCES } = await import('../data/sentences/index.js');
const texts = [...Object.values(pageTexts()), ...Object.values(longTexts())].flat().flatMap((x) => [x, ...x.split('\n')]);
const found = new Set(texts.flatMap(sentencesIn).filter((s) => Object.hasOwn(SENTENCES, s)));
process.stdout.write(JSON.stringify([...found]));
