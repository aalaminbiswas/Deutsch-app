// Live talks: the content, the lesson and people interrupting each other.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { default: TALKS, KINDS } = await import('../data/talks/index.js');
const { UNITS, unitById } = await import('../js/game/units.js');
const { liveLesson, linesOf, LIVE_SCREENS } = await import('../js/game/live.js');
const { stepState } = await import('../js/game/progress.js');
const { viewTalks } = await import('../js/screens/talks.js');
const { glossesOf } = await import('../js/game/gloss-lookup.js');
const { bestOf } = await import('../js/spoken.js');
const { PLACE_NAMES } = await import('../js/soundscape.js');
const { audioKey } = await import('../js/audio-key.js');
const { collectTexts } = await import('../scripts/audio/texts.mjs');
const { default: CLIPS } = await import('../data/audio-index.js');

const both = (x, at) => assert.ok(x?.bn && x?.en, `${at}: needs Bengali and English`);
const sentence = (x, at) => assert.ok(x.length >= 3 && x.slice(0, 3).every((y) => typeof y === 'string' && y), `${at}: needs German, Bengali and English`);
const learner = (talk) => talk.turns.flatMap((x) => (x.say ? x.say.models : [x.pick.options[0]]));
const spoken = (talk) => [...talk.help, ...learner(talk), ...talk.turns.flatMap((x) => [...x.hear, ...(x.again ? [x.again] : [])].map((l) => l.slice(1)))].map((l) => l[0]);

test('every talk is complete', () => {
  for (const [id, talk] of Object.entries(TALKS)) {
    assert.ok(unitById(id), id); assert.ok(KINDS[talk.kind], id); assert.ok(PLACE_NAMES.includes(talk.place), id);
    [talk.title, talk.about, talk.goal].forEach((x) => both(x, id));
    talk.help.forEach((x) => sentence(x, id));
    if (talk.kind === 'group') assert.equal(Object.keys(talk.cast).length, 3, id);
    assert.equal(new Set(Object.values(talk.cast)).size, Object.keys(talk.cast).length, `${id}: everyone needs a voice of their own`);
    talk.turns.forEach((x, i) => {
      const at = `${id} turn ${i + 1}`;
      [...x.hear, ...(x.again ? [x.again] : [])].forEach((l) => { assert.ok(talk.cast[l[0]], `${at}: ${l[0]}`); assert.notEqual(talk.cast[l[0]], 'jonas', at); sentence(l.slice(1), at); });
      assert.ok(!x.say !== !x.pick, `${at}: say or pick`);
      if (x.note) { both(x.note.q, at); assert.equal(x.note.options.length, 3, at); x.note.options.forEach((o) => assert.ok(o[0] && o[1], at)); }
      if (x.pick) { both(x.pick.why, at); assert.equal(x.pick.options.length, 3, at); x.pick.options.forEach((o) => sentence(o, at)); }
      if (x.say) { both(x.say.task, at); x.say.models.forEach((m) => { sentence(m, at); assert.equal(bestOf(m[0], [m[0]]).score, 1, m[0]); }); }
    });
    assert.ok(talk.turns.filter((x) => x.say).length >= 3, `${id}: the learner speaks too little`);
  }
  for (const kind of Object.keys(KINDS)) assert.ok(Object.values(TALKS).filter((x) => x.kind === kind).length >= 4, kind);
});
test('every word has a meaning', () => {
  for (const [id, talk] of Object.entries(TALKS)) assert.deepEqual(spoken(talk).flatMap((x) => glossesOf(x, 'talks')).filter((w) => w.missing).map((w) => w.word), [], id);
});
test('a lesson follows the conversation and can be started at any time', () => {
  for (const u of UNITS.filter((x) => TALKS[x.id])) {
    const step = u.steps.at(-2);
    assert.equal(step.kind, 'live', u.id); assert.equal(stepState(u, step), 'open');
    const list = liveLesson(step.talk);
    assert.equal(list[0].type, 'livestart'); assert.equal(list.at(-1).type, 'livescript');
    list.forEach((e) => { assert.doesNotMatch(LIVE_SCREENS[e.type].html(e), /undefined|\[object/, u.id); });
    list.filter((e) => e.type === 'livepick').forEach((e) => assert.equal(e.options[e.answer], e.turn.pick.options[0]));
    assert.equal(linesOf(step.talk).filter((l) => l[0] === 'du').length, step.talk.turns.length);
  }
  assert.equal((viewTalks().match(/#\/play\//g) || []).length, Object.keys(TALKS).length);
});
test('every line has the voice of its speaker and a recording', () => {
  const voices = new Map(collectTexts().map((x) => [x.key, x.voice])); const clips = new Set(CLIPS.map((n) => n.split('.')[0]));
  for (const [id, talk] of Object.entries(TALKS)) {
    talk.turns.forEach((x) => [...x.hear, ...(x.again ? [x.again] : [])].forEach((l) => assert.equal(voices.get(audioKey(l[1])), talk.cast[l[0]], `${id}: ${l[1]}`)));
    spoken(talk).forEach((x) => assert.ok(clips.has(audioKey(x)), `${id}: no recording of "${x}"`));
  }
});
