import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import STORIES from '../data/stories/index.js';
import SCENES from '../data/scenes/index.js';
import UNITS from '../data/glosses/index.js';
import { glossesOf } from '../js/game/gloss-lookup.js';
import { glossed, useGlosses } from '../js/game/gloss.js';
import { unitById } from '../js/game/units.js';

// Every German text of a unit in which words can be tapped.
function textsOf(id) {
  const beats = STORIES[id].scenes.flatMap((s) => [...(s.recap ? [{ tell: s.recap }] : []), ...s.beats, ...s.practice]);
  const story = beats.flatMap((b) => [b.tell, b.line, b.truth, b.speak, b.build, b.write, b.model, b.reply && b.options[b.answer]].filter(Boolean).map((x) => x[0]).concat(b.real ? b.real.slice(0, 2) : [], b.ask || []));
  const scene = SCENES[id];
  const daily = scene ? [...scene.lines.flatMap((l) => [l.t, l.std]), ...(scene.turns || []).map((x) => x.model?.[0]), scene.say?.[0]] : [];
  return [...story, ...daily].filter(Boolean);
}
const meaning = (text, unit, word) => { const w = glossesOf(text, unit).find((x) => x.text === word); return `${w.base} = ${w.en}`; };

test('every word of the glossed units has a meaning', () => {
  for (const id of Object.keys(UNITS)) {
    assert.ok(unitById(id), `${id} is a unit`);
    const missing = new Set(textsOf(id).flatMap((x) => glossesOf(x, id)).filter((w) => w.missing).map((w) => w.word));
    assert.deepEqual([...missing], [], `${id}: add these to data/glosses/`);
  }
});

test('meanings are short', () => {
  for (const id of Object.keys(UNITS)) for (const text of textsOf(id)) for (const w of glossesOf(text, id)) {
    if (w.en) assert.ok(w.en.split(' ').length <= 6, `${w.text}: ${w.en}`);
  }
});

test('the sentence decides the meaning', () => {
  const [one, two, three] = Object.keys(UNITS);
  assert.equal(meaning('Soll er Tom die Wahrheit sagen?', one, 'Wahrheit'), 'die Wahrheit = truth');
  assert.equal(meaning('Ich rufe später noch einmal an.', three, 'an'), 'anrufen = am calling, will call');
  assert.equal(meaning('Rafi legt auf und atmet aus.', three, 'legt'), 'auflegen = hangs up');
  assert.equal(meaning('Sie setzen sich in die Küche.', two, 'Sie'), 'Sie = they');
  assert.equal(meaning('Können Sie das bitte buchstabieren?', three, 'Sie'), 'Sie = you (polite)');
});

test('a word that is being asked for stays locked', () => {
  for (const id of Object.keys(UNITS)) {
    useGlosses(id);
    for (const b of STORIES[id].scenes.flatMap((s) => s.practice).filter((x) => x.guess)) {
      assert.match(glossed(b.tell[0], [b.guess]), /data-locked/, `${id}: ${b.guess} in "${b.tell[0]}"`);
    }
  }
  useGlosses(null);
  assert.equal(glossed('A & B'), 'A &amp; B');
});
