// The progress report and the guide.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { default: REPORT } = await import('../data/report.js');
const { default: GUIDE } = await import('../data/guide.js');
const { contentOf, progressOf } = await import('../js/report.js');
const { unitById, unitsOf } = await import('../js/game/units.js');
const { viewReport } = await import('../js/screens/report.js');
const { viewHowto } = await import('../js/screens/howto.js');
const { store } = await import('../js/store.js');

const bilingual = (x, where) => assert.ok(x.bn && x.en, `${where}: needs Bengali and English`);

test('the report still fits the content of the app', () => {
  for (const [lid, r] of Object.entries(REPORT.levels)) {
    const has = contentOf(lid);
    const hint = `data/report.js (${lid}) is out of date: read its percentages again, then set basis`;
    assert.ok(Math.abs(has.words - r.basis.words) < 100, `${hint}.words to ${has.words}`);
    for (const k of ['grammar', 'exams', 'reading', 'listening']) assert.equal(has[k], r.basis[k], `${hint}.${k} to ${has[k]}`);
  }
});

test('the report is complete and its numbers make sense', () => {
  for (const [lid, r] of Object.entries(REPORT.levels)) {
    [r.summary, ...r.examNotes, ...r.can, ...r.gaps, ...r.situations.flatMap((x) => [x.title, x.hard])].forEach((x) => bilingual(x, lid));
    r.can.forEach((c) => assert.ok(unitById(c.unit), c.unit));
    [r.exam, r.life, r.usable, ...r.situations, ...r.marks].forEach(({ now, goal }) => [now].flat().forEach((n, i) => assert.ok(n > 0 && n <= [goal].flat()[i] && [goal].flat()[i] <= 100)));
    const average = (k) => Math.round(r.situations.reduce((n, x) => n + x[k], 0) / r.situations.length);
    assert.deepEqual(r.life, { now: average('now'), goal: average('goal') }, `${lid}.life is the average of its situations`);
    if (r.vocabulary) assert.ok(r.vocabulary.taught <= r.vocabulary.met && r.vocabulary.met <= r.vocabulary.checked);
    assert.doesNotMatch(viewReport(lid), /undefined|NaN|\{\w\}|>rep_/);
  }
});

test('the report has a date and time and says which levels a change belongs to', () => {
  assert.deepEqual(Object.keys(REPORT.levels), ['a2', 'b1', 'b2']);
  assert.equal(REPORT.updated, REPORT.log[0].date);
  REPORT.log.forEach((x, i) => { assert.match(x.date, /^\d{4}-\d\d-\d\dT\d\d:\d\d$/, x.en); assert.ok(!i || x.date <= REPORT.log[i - 1].date, `newest first: ${x.en}`); });
  assert.ok(viewReport('b1').includes(`${REPORT.updated.slice(11)} Uhr`));
  REPORT.log.forEach((x) => { bilingual(x, x.date); assert.ok(x.levels.length && x.levels.every((l) => REPORT.levels[l]), x.en); });
});

test('the report shows what the learner has finished', () => {
  assert.equal(progressOf('b1').share, 0);
  const unit = unitsOf('b1')[0];
  store.get().game.steps[`${unit.id}/boss`] = { stars: 1, at: 1 };
  assert.equal(progressOf('b1').units, 1);
  assert.equal(progressOf('b1').grammar, unit.topics.length);
  assert.ok(progressOf('b1').share > 0);
  delete store.get().game.steps[`${unit.id}/boss`];
});

test('the guide has every slide and section in both languages', () => {
  GUIDE.slides.forEach((s, i) => { bilingual(s.title, s.id); bilingual(s.text, s.id); assert.doesNotMatch(viewHowto(String(i + 1)), /undefined|>how_/); });
  GUIDE.sections.forEach((s) => { bilingual(s.what, s.href); bilingual(s.when, s.href); });
});
