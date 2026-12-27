// The tab "Levelwelt": every level with everything in it. Run with: node --test tests/*.test.mjs
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
const { viewLibrary, viewLevel } = await import('../js/screens/library.js');
const { viewCheats } = await import('../js/screens/cheats.js');
const { viewMore } = await import('../js/screens/more.js');
const { default: CHEATS } = await import('../data/cheats/index.js');

const links = (html) => [...html.matchAll(/href="([^"]+)"/g)].map((x) => x[1]);

test('A1, A2, B1 and B2 are there; cheat sheets and levels are not in "Mehr" any more', () => {
  assert.deepEqual(links(viewLibrary()), ['#/level/a1', '#/level/a2', '#/level/b1', '#/level/b2']);
  assert.ok(!links(viewMore()).some((x) => /cheats|library/.test(x)));
});

test('every cheat sheet is found in its own level, A1 has nothing else', () => {
  for (const lvl of ['a1', 'a2', 'b1']) assert.deepEqual(links(viewCheats(lvl)).sort(), CHEATS.filter((c) => c.lvl === lvl).map((c) => `#/cheats/${c.id}`).sort(), lvl);
  for (const lvl of ['a2', 'b1', 'b2']) assert.equal(links(viewLevel(lvl)).includes(`#/level/${lvl}/cheats`), CHEATS.some((c) => c.lvl === lvl), lvl);
});
