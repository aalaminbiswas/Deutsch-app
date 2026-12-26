// Plan for today, exam readiness and cheat sheets. Run with: node --test tests/*.test.mjs
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { store } = await import('../js/store.js');
const { unitsOf } = await import('../js/game/units.js');
const P = await import('../js/game/progress.js');
const { todayPlan, planDone, itemHref, itemLocked } = await import('../js/game/plan.js');
const { readiness, skillOfArea } = await import('../js/exam-ready.js');
const { storyLines } = await import('../js/screens/cheats.js');
const { default: CHEATS } = await import('../data/cheats/index.js');
const { addCard } = await import('../js/srs.js');
const { wrongWord } = await import('../js/game/mistakes.js');

const minutes = (p) => p.items.reduce((n, i) => n + i.min, 0);
const kinds = (p) => p.items.map((i) => i.kind);
const fresh = () => { store.reset(); P.setGameLevel('b1'); };
const pass = (item) => { const unit = unitsOf('b1').find((u) => u.id === item.unit); P.finishStep(unit, unit.steps.find((s) => s.key === item.step), { stars: 3, firstTry: 5 }); };

test('the plan fits the chosen time and starts with review and mistakes', () => {
  for (const n of [15, 30, 45, 60]) {
    fresh(); store.setting('planMinutes', n);
    unitsOf('b1')[0].words.forEach((w) => addCard(w.card)); wrongWord(unitsOf('b1')[0].words[0].card);
    const p = todayPlan();
    assert.ok(minutes(p) <= n + 3 && minutes(p) >= n - 8, `${n}: ${minutes(p)}`);
    assert.equal(p.items[0].kind, 'review'); assert.ok(kinds(p).includes('lesson'));
    if (n >= 30) assert.deepEqual(kinds(p).filter((k, i, a) => a.indexOf(k) === i), ['review', 'mistakes', 'lesson', 'task']);
  }
});
test('a new learner gets lessons and a task, the first one open', () => {
  fresh();
  const p = todayPlan();
  assert.equal(p.items[0].kind, 'lesson'); assert.equal(itemLocked(p.items[0]), false);
  assert.ok(kinds(p).includes('task'));
  p.items.forEach((i) => assert.match(itemHref(i), /^#\/(play|level)\//));
});
test('finished work stays in the plan with a tick', () => {
  fresh(); addCard('w:' + unitsOf('b1')[0].words[0].id);
  const before = todayPlan().items.length;
  planDone('review'); pass(todayPlan().items.find((i) => i.kind === 'lesson'));
  const p = todayPlan();
  assert.equal(p.items.length, before); assert.equal(p.items.filter((i) => i.done).length, 2);
});
test('more minutes add to the plan and keep what is done', () => {
  fresh(); pass(todayPlan().items[0]); todayPlan(); store.setting('planMinutes', 60);
  const p = todayPlan();
  assert.equal(p.items[0].done, true); assert.ok(minutes(p) > 45);
});
test('a lesson in another unit counts, and the plan goes on there', () => {
  fresh(); todayPlan();
  const other = unitsOf('b1')[4]; P.finishStep(other, other.steps[0], { stars: 3, firstTry: 1 });
  const p = todayPlan(); const lessons = p.items.filter((i) => i.kind === 'lesson');
  assert.ok(lessons[0].done); assert.ok(lessons.every((i) => i.unit === other.id)); assert.ok(lessons.some((i) => !i.done));
});

test('readiness: the newest result of each test, and self-checks for writing', () => {
  fresh();
  assert.equal(readiness('b1', 'telc').lesen.share, null);
  assert.deepEqual(Object.keys(readiness('b1', 'telc')), ['lesen', 'bausteine', 'hoeren', 'schreiben', 'sprechen']);
  assert.deepEqual(Object.keys(readiness('b1', 'goethe')), ['lesen', 'hoeren', 'schreiben', 'sprechen']);
  const area = (name, right, count) => ({ score: right, max: count, sections: [{ name, right, count, points: right, max: count }] });
  store.saveExam('b1-telc-voll', area('Hörverstehen', 2, 20)); store.saveExam('b1-telc-voll', area('Hörverstehen', 14, 20));
  store.saveExam('b1-telc-voll', area('Leseverstehen', 5, 20));
  store.saveExam('b1-telc-bausteine', area('Übung 1', 10, 20));
  store.saveSelfcheck('b1-telc-voll/2-0', 3, 6);
  const r = readiness('b1', 'telc');
  assert.equal(r.hoeren.share, 0.7); assert.equal(r.hoeren.ok, true); assert.equal(r.lesen.share, 0.25); assert.equal(r.bausteine.share, 0.5); assert.equal(r.schreiben.share, 0.5);
  assert.notEqual(r.hoeren.exam, 'b1-telc-voll'); // the other test is next
  assert.equal(readiness('b1', 'goethe').hoeren.share, null);
  assert.equal(skillOfArea('Leseverstehen + Sprachbausteine'), 'lesen');
  store.reset();
});

test('every cheat sheet finds sentences in the story', () => {
  CHEATS.forEach((c) => { if (c.find) assert.ok(storyLines(c.find).length, c.id); });
});
