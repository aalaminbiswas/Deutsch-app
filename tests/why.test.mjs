// The "Why?" explanations and the mistake notebook.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { default: WHY } = await import('../data/why/index.js');
const { default: RULES, SECTIONS } = await import('../data/rules.js');
const { UNITS, unitById } = await import('../js/game/units.js');
const { drillsOf } = await import('../js/game/grammar.js');
const { tokens } = await import('../js/game/exercises.js');
const { LEVELS } = await import('../data/levels.js');
const { store } = await import('../js/store.js');
const W = await import('../js/game/why-data.js');
const M = await import('../js/game/mistakes.js');
const { partsHTML } = await import('../js/game/why.js');

const words = (s) => tokens(s).map((x) => x.toLowerCase()).sort().join(' ');

test('every sentence the learner builds or writes in an explained unit has an explanation, and nothing else has', () => {
  for (const [id, list] of Object.entries(WHY)) {
    const u = unitById(id); const need = new Set();
    u.story?.scenes.forEach((s) => [...s.beats, ...s.practice].forEach((b) => { if (b.build || b.write) need.add((b.build || b.write)[0]); }));
    u.dialog?.lines.forEach((l) => { if (l[0] === 'du') need.add(l[1]); });
    u.topics.forEach((g) => { g.examples.forEach((e) => need.add(e.de)); drillsOf(g.id).forEach((d) => { if (d.kind !== 'own') need.add(d.de); }); });
    u.words.forEach((w) => { if (w.ex) need.add(w.ex[0]); });
    const have = new Set(list.map(([markup]) => W.textOf(W.parse(markup))));
    assert.deepEqual([...need].filter((s) => !have.has(s)), [], `${id}: not explained`);
    assert.deepEqual([...have].filter((s) => !need.has(s)), [], `${id}: not in the unit`);
  }
});

test('explanations are well formed', () => {
  const used = new Set();
  for (const e of W.allWhy()) {
    e.rules.forEach((r) => { assert.ok(W.ruleById(r), `${e.de}: unknown rule ${r}`); used.add(r); });
    e.also.forEach((a) => assert.equal(words(a), words(e.de), `other order of "${e.de}" has other words`));
    assert.doesNotMatch(partsHTML(e.clauses), /undefined/, e.de);
    // In a statement the verb comes straight after position 1.
    e.clauses.forEach((c) => { const v = c.findIndex((p) => p.role === 'v'); const f = c.findIndex((p) => p.first); if (v >= 0 && f >= 0) assert.equal(v, f + 1, e.de); });
  }
  assert.deepEqual(SECTIONS.flatMap((s) => s.ids).sort(), RULES.map((r) => r.id).sort(), 'each rule has one place in the rule book');
  const topics = LEVELS.flatMap((l) => l.data.grammar.map((g) => g.id));
  RULES.forEach((r) => {
    assert.ok(used.has(r.id), `rule ${r.id} is never used`);
    assert.ok(!r.topic || topics.includes(r.topic), `rule ${r.id}: unknown topic`);
    [r.title, r.line, r.explain, ...r.examples].forEach((x) => assert.ok(x.bn && x.en, `rule ${r.id}: needs Bengali and English`));
    r.examples.forEach((e) => assert.doesNotMatch(partsHTML(W.parse(e.parts)), /undefined/));
  });
});

test('a wrong answer is explained by the rule it broke', () => {
  const de = 'Ehrlich gesagt suche ich dringend eine Wohnung.';
  const is = (sentence, given, kind, rule) => { const d = W.diagnose(sentence, given); assert.equal(d.kind, kind, given); assert.equal(d.rule, rule, given); return d; };
  const d = is(de, 'Ehrlich gesagt ich suche eine Wohnung dringend', 'verb', 'inv');
  assert.deepEqual([d.a, d.b, d.bad], ['suche', 'ich', [2]]);
  is(de, 'Ehrlich gesagt suche ich eine Wohnung dringend', 'middle', 'neu');
  is(de, 'Ehrlich suche gesagt ich dringend eine Wohnung', 'split', 'inv');
  is('Ich kann um vier Uhr vorbeikommen.', 'ich kann vorbeikommen um vier Uhr', 'end', 'modal');
  is('Suchst du noch einen Mitbewohner?', 'suchst du noch ein Mitbewohner', 'words', 'akk');
  assert.equal(W.diagnose(de, 'ehrlich gesagt suche ich dringend eine wohnung'), null);
});

test('another correct order counts as right', () => {
  const de = 'Wir können das Zimmer zusammen aufräumen.';
  assert.equal(W.checkOrder(de, tokens(de)), 'right');
  assert.equal(W.checkOrder(de, ['Wir', 'können', 'zusammen', 'das', 'Zimmer', 'aufräumen']), 'also');
  assert.equal(W.checkOrder(de, ['Wir', 'können', 'aufräumen', 'das', 'Zimmer', 'zusammen']), null);
  assert.equal(W.checkOrder('Ein Satz ohne Erklärung.', ['Ein', 'Satz', 'ohne', 'Erklärung']), 'right');
});

test('mistakes are kept, their rule comes back tomorrow, and they are solved by a right answer', () => {
  const s = ['Ehrlich gesagt suche ich dringend eine Wohnung.', 'bn', 'en'];
  M.wrongSentence(s, 'Ehrlich gesagt ich suche dringend eine Wohnung');
  M.wrongSentence(s, 'Ehrlich gesagt ich suche dringend eine Wohnung');
  const [m] = M.openMistakes();
  assert.equal(m.n, 2); assert.equal(m.rule, 'inv');
  const card = store.get().srs.cards['r:inv'];
  assert.ok(card.due > Date.now() && card.due < Date.now() + 2 * 864e5);
  assert.equal(M.ruleExercise('r:inv', card).de, s[0]);
  M.wentRight(m.key);
  assert.equal(M.openMistakes().length, 0);
  assert.equal(M.mistakes().length, 1);
  assert.ok(M.ruleExercise('r:inv', { reps: 2 }).bn); // another sentence with the same rule
  assert.equal(M.ruleExercise('r:gone'), null);
});

test('every rule has a sentence for the review', () => {
  RULES.forEach((r) => assert.ok(M.sentencesOf(r.id).length, r.id));
});

test('grammar tasks and words can be practised from the notebook', () => {
  const topic = 'b1-g-zu'; const d = drillsOf(topic).find((x) => x.kind === 'turn');
  M.wrongDrill(topic, d, 'falsch');
  const m = M.openMistakes().find((x) => x.topic === topic);
  assert.equal(M.exerciseFor(m).drill, d);
  M.wrongWord('w:x');
  assert.equal(M.exerciseFor(M.openMistakes().find((x) => x.key === 'w:x'), (c) => c), 'w:x');
  assert.ok(UNITS.length);
});
