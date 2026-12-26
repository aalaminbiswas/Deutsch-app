// Checking an own text: typical mistakes are found, and correct German is left alone.
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

const { findMistakes, sentencesOf, sameStart } = await import('../js/german-checks.js');
const { NOTES, ANSWERS, STEPS } = await import('../data/writing-hints.js');
const { reviewers, reviewText } = await import('../js/reviewers.js');
const { pointsOf, insert } = await import('../js/screens/write-check.js');
const { LEVELS } = await import('../data/levels.js');
const { ruleById } = await import('../js/game/why-data.js');
const { WORDS } = await import('../data/words/index.js');
const { default: COMMON } = await import('../data/noun-genders.js');

const WRONG = [
  ['Ich komme nicht, weil ich habe keine Zeit.', 'verb_last', 'habe'],
  ['Ich lerne Deutsch, weil ich will in Deutschland arbeiten.', 'verb_last', 'will'],
  ['Ich glaube, dass mein Bruder ist krank.', 'verb_last', 'ist'],
  ['Wenn ich Zeit habe, ich komme gern.', 'after_clause', 'ich komme'],
  ['Heute ich gehe ins Kino.', 'verb_second', 'ich gehe'],
  ['Am Montag ich habe einen Termin.', 'verb_second', 'ich habe'],
  ['Ich weiß nicht, wo ist der Bahnhof.', 'indirect', 'ist'],
  ['Wir haben gekauft ein Auto.', 'second_part', 'gekauft'],
  ['Ich hat gestern gearbeitet.', 'verb_form', 'Ich hat', 'habe'],
  ['Du kommt immer zu spät.', 'verb_form', 'Du kommt', 'kommst'],
  ['Wir geht heute einkaufen.', 'verb_form', 'Wir geht', 'gehen'],
  ['Ich fahre mit die Bus.', 'dative', 'mit die'],
  ['Das ist für dem Chef.', 'accusative', 'für dem'],
  ['Das Wohnung ist schön.', 'gender', 'Das Wohnung', 'die Wohnung'],
  ['Ich habe ein Balkon.', 'object', 'ein Balkon', 'einen Balkon'],
  ['Ich habe den Kollege gefragt.', 'n_noun', 'den Kollege', 'Kollegen'],
  ['Meine wohnung ist groß.', 'noun_capital', 'wohnung', 'Wohnung'],
  ['Ich habe meine Shcwester besucht.', 'typo', 'Shcwester', 'Schwester'],
  ['Ich bin müde. du auch.', 'sentence_start', 'du', 'Du'],
  ['Lieber Jan,\nIch habe eine Frage.', 'after_greeting', 'Ich', 'ich'],
  ['Lieber Jan,\nwie geht es Ihnen?', 'use_du', 'Ihnen', undefined, 'email'],
  ['Sehr geehrte Frau Wolf,\nich danke dir.', 'use_sie', 'dir', undefined, 'formal'],
];

test('typical mistakes are found where they are', () => {
  for (const [text, note, place, fix, kind] of WRONG) {
    const found = findMistakes(text, { kind });
    const hit = found.find((f) => f.note === note);
    assert.ok(hit, `${text}: ${note} not found, only ${found.map((f) => f.note)}`);
    assert.equal(text.slice(hit.from, hit.to), place, text);
    if (fix) assert.equal(hit.fix, fix, text);
    assert.equal(found.length, 1, `${text}: ${found.map((f) => f.note)}`);
  }
});

test('every finding has a hint, an answer, a step and, if named, a rule', () => {
  assert.deepEqual(Object.keys(NOTES).sort(), Object.keys(ANSWERS).sort());
  for (const [text, , , , kind] of WRONG) for (const f of findMistakes(text, { kind })) {
    assert.ok(NOTES[f.note].bn && NOTES[f.note].en && ANSWERS[f.note].bn && STEPS[f.step], f.note);
    if (ANSWERS[f.note].en.includes('{fix}')) assert.ok(f.fix, `${text}: no fix`);
    if (f.rule) assert.ok(ruleById(f.rule), f.rule);
  }
});

const models = LEVELS.flatMap(({ data }) => [...data.writing.filter((w) => w.type === 'write'), ...data.exams.flatMap((e) => e.sections.flatMap((s) => s.parts.filter((p) => p.model && p.check && !/sprech|mündlich/i.test(s.name))))]);
test('the model answers get no hints, apart from a word the app does not know', () => {
  assert.ok(models.length > 12);
  for (const m of models) assert.deepEqual(findMistakes(m.model, { kind: m.check }).filter((f) => f.note !== 'typo').map((f) => `${f.note}: ${m.model.slice(f.from, f.to)}`), []);
});

test('correct German in the whole app is left alone', () => {
  const texts = LEVELS.flatMap(({ data }) => [...data.grammar.flatMap((g) => g.examples.map((e) => e.de)), ...data.vocab.flatMap((v) => v.words.map((w) => w[3])), ...data.listening.flatMap((l) => l.lines.map((x) => x.t))]).filter((x) => x && !/[/|_]/.test(x));
  const wrong = texts.flatMap((x) => findMistakes(x).filter((f) => f.note !== 'typo').map((f) => `${f.note}: ${x}`));
  assert.ok(texts.length > 1200, String(texts.length));
  assert.ok(wrong.length <= texts.length * 0.005, `${wrong.length} of ${texts.length}: ${wrong.slice(0, 8).join(' | ')}`);
});

test('the extra nouns agree with the vocabulary lists', () => {
  const own = Object.fromEntries(WORDS.map((w) => /^(der|die|das) (\S+)$/.exec(w.de)).filter(Boolean).map((m) => [m[2], m[1]]));
  for (const [article, list] of Object.entries(COMMON)) for (const noun of list.split(' ')) if (own[noun]) assert.equal(own[noun], article, noun);
});

test('points of a task, new sentences and equal beginnings', () => {
  for (const m of models) assert.ok(pointsOf({ task: m.task, kind: m.check }).length >= 2, m.id || m.title);
  assert.equal(insert('Hallo Jan,\nich bin krank.\nViele Grüße\nAmin', 'Kommst du?'), 'Hallo Jan,\nich bin krank. Kommst du?\nViele Grüße\nAmin');
  assert.equal(insert('Eins. Zwei.', 'Neu.', 5), 'Eins. Neu. Zwei.');
  assert.equal(sentencesOf('Lieber Jan,\nam 3. Mai komme ich. Passt das?').length, 3);
  assert.equal(sameStart('Ich esse. Ich trinke. Ich schlafe. Dann gehe ich.').length, 3);
  assert.equal(sameStart('Ich esse. Dann trinke ich.').length, 0);
});

test('another reviewer can be added, and one that fails does no harm', async () => {
  reviewers.push({ id: 'x', review: async () => [{ step: 'verb', note: 'x', from: 0, to: 3, say: { bn: 'ক', en: 'a' } }] }, { id: 'offline', review: async () => { throw new Error('offline'); } });
  const warn = console.warn; console.warn = () => {};
  const found = await reviewText('Heute ich gehe ins Kino.');
  console.warn = warn; reviewers.splice(1);
  assert.deepEqual(found.map((f) => f.note), ['x', 'verb_second']);
});
