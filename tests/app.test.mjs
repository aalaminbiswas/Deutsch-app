// Run with: node --test tests/*.test.mjs
import './setup.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const { conjugate, partizip } = await import('../js/conjugate.js');
const { default: VERBS } = await import('../data/words/verbs.js');
const { store } = await import('../js/store.js');
const { mergeCards, renameLearned } = await import('../js/migrate.js');
const { UNITS, unitsOf } = await import('../js/game/units.js');
const P = await import('../js/game/progress.js');
const X = await import('../js/game/exercises.js');
const G = await import('../js/game/grammar.js');
const { default: DRILLS } = await import('../data/drills.js');
const { sceneLesson } = await import('../js/game/scenes.js');

const verb = (inf) => VERBS.find((v) => v.inf === inf);
const card = (reps, interval = reps) => ({ ease: 2.5, reps, interval, lapses: 0, due: 0, at: 0 });

test('present tense of irregular stems', () => {
  const du = (inf) => conjugate(verb(inf))['Präsens'][1];
  for (const [inf, form] of [['kommen', 'kommst'], ['beginnen', 'beginnst'], ['arbeiten', 'arbeitest'], ['finden', 'findest'], ['fahren', 'fährst']]) if (verb(inf)) assert.equal(du(inf), form);
  VERBS.forEach((v) => { assert.doesNotMatch(conjugate(v)['Präsens'][1], /(mm|nn)est\b/, v.inf); assert.ok(partizip(v), v.inf); });
});

test('old double cards become one and keep the better progress', () => {
  const out = mergeCards({ 'v:die Miete': card(1), 'w:lv:die Miete': card(4), 'u:x': card(2) });
  assert.deepEqual(Object.keys(out).sort(), ['u:x', 'w:lv:die Miete']);
  assert.equal(out['w:lv:die Miete'].reps, 4);
});
test('a renamed word keeps its card and learned date', () => {
  assert.equal(mergeCards({ 'v:der Termin online buchen': card(3) })['w:lv:einen Termin online buchen'].reps, 3);
  assert.deepEqual(renameLearned({ 'lv:der Termin online buchen': '2026-12-20' }), { 'lv:einen Termin online buchen': '2026-12-20' });
});

test('60 numbered units with 15 or more words, a conversation and a challenge, and side stories between them', () => {
  assert.equal(UNITS.filter((u) => !u.side).length, 60);
  assert.deepEqual(unitsOf('b1').filter((u) => !u.side).map((u) => u.n), Array.from({ length: 25 }, (_, i) => i + 1));
  UNITS.forEach((u) => { assert.ok(u.words.length >= 15, u.id); assert.ok(u.dialog || u.side, u.id); if (u.story) assert.equal(u.steps.filter((s) => s.scene).flatMap((s) => s.words).filter(Boolean).length, u.words.length); assert.equal(u.steps.at(-1).kind, 'boss'); });
});

test('every step yields valid exercises', () => {
  for (const u of UNITS) for (const s of u.steps) for (let i = 0; i < 5; i++) {
    if (s.scene?.mode) { sceneLesson(s.scene, s.words, u.words).forEach((e) => assert.ok(e.answer !== -1 && e.options?.length !== 1)); continue; }
    if (s.kind === 'story') { X.sceneTest(s.words, u.words, { audio: true }).forEach((e) => assert.ok(e && e.options?.length !== 1)); continue; }
    const list = s.kind === 'words' ? X.wordLesson(s.words, u.words, { warm: s.warm, audio: true }) : s.kind === 'grammar' ? X.grammarLesson(s.topic) : s.kind === 'drill' ? G.drillLesson(s.topic) : s.kind === 'talk' ? X.talkLesson(s.dialog) : X.challenge(u);
    if (s.kind === 'boss') assert.equal(list.length, 12, u.id);
    if (s.kind === 'talk') assert.equal(list.filter((e) => e.say).length, u.dialog.lines.filter((l) => l[0] === 'du').length, u.id);
    list.forEach((e) => {
      assert.ok(e, `${u.id}/${s.key}`);
      if (e.w && e.options) { const names = e.options.map((o) => o.bn); assert.ok(e.options.includes(e.w)); assert.equal(new Set(names).size, names.length, `${u.id}/${s.key}`); assert.ok(names.length >= 3, `${u.id}/${s.key} ${e.type}`); }
      if (e.type === 'build') assert.deepEqual([...e.tiles].sort(), X.tokens(e.de).sort());
    });
  }
});

test('typing accepts ae/oe/ue/ss and any capitals', () => { assert.equal(X.norm('Die  STRASSE für'), X.norm('die Straße fuer')); });

test('any unit can be started, and its steps open in order', () => {
  assert.equal(store.get().settings.openUnits, true);
  const units = unitsOf('b2');
  const u = units[6];
  units.forEach((x) => { assert.equal(P.stepState(x, x.steps[0]), 'open'); x.steps.slice(1).forEach((s) => assert.equal(P.stepState(x, s), 'locked')); });
  assert.equal(P.currentStep('b2').unit, units[0]);
  P.finishStep(u, u.steps[0], { stars: 3, firstTry: 1 });
  assert.equal(P.stepState(u, u.steps[1]), 'open');
  assert.equal(P.stepState(u, u.steps.at(-1)), 'locked');
  assert.deepEqual(P.currentStep('b2'), { unit: u, step: u.steps[1] });
  u.steps.slice(1).forEach((s) => { assert.equal(P.stepState(u, s), 'open'); P.finishStep(u, s, { stars: 3, firstTry: 1 }); });
  assert.equal(P.currentStep('b2').unit, units[7]);
});

test('with the setting off, the challenge opens the next unit', () => {
  store.setting('openUnits', false);
  const [u1, u2] = unitsOf('b1');
  assert.equal(P.stepState(u1, u1.steps[0]), 'open');
  assert.equal(P.stepState(u1, u1.steps[1]), 'locked');
  assert.equal(P.stepState(u2, u2.steps.at(-1)), 'locked');
  P.finishStep(u1, u1.steps[0], { stars: 3, firstTry: 10 });
  assert.equal(P.stepState(u1, u1.steps[1]), 'open');
  const { srs } = store.get();
  assert.equal(srs.cards[u1.words[0].card].interval, 1);
  P.finishStep(u1, u1.steps.at(-1), { stars: 1, firstTry: 10 });
  assert.equal(P.stepState(u2, u2.steps[0]), 'open');
  assert.equal(P.currentStep('b1').unit, u2);
  store.setting('openUnits', true);
});

test('written answers: small typos pass, wrong grammar does not', () => {
  const ok = ['Ich wohne im Moment in einem Hostel.'];
  assert.deepEqual(X.compare('ich wohne im moment in einem hostel', ok), { ok: true, match: ok[0] });
  assert.equal(X.compare('Ich wohne im Momment in einem Hostel', ok).typo, true);
  assert.equal(X.compare('Ich wohne im Moment in einen Hostel', ok).ok, false);
  assert.equal(X.compare('Ich wohne Hostel', ok).ok, false);
});

test('words from memory: article or sich may be missing, a wrong article may not', () => {
  const noun = { head: 'der Mitbewohner' };
  assert.deepEqual(X.checkRecall('Der Mitbewohner', noun), { ok: true, note: '' });
  assert.deepEqual(X.checkRecall('mitbewohner', noun), { ok: true, note: 'article_off' });
  assert.equal(X.checkRecall('die Mitbewohner', noun).ok, false);
  assert.equal(X.checkRecall('trauen', { head: 'sich trauen' }).note, 'whole_form');
  assert.equal(X.checkRecall('die Vorgesetzte', { head: 'der/die Vorgesetzte' }).note, '');
  assert.equal(X.checkRecall('Vorgesetzte', { head: 'der/die Vorgesetzte' }).note, 'article_off');
  assert.equal(X.checkRecall('die Überweisung', { head: 'die Überweisung (zum Facharzt)' }).ok, true);
  assert.equal(X.checkRecall('warten auf', { head: 'warten auf + Akk.' }).ok, true);
  assert.equal(X.checkRecall('dunkel', { head: 'hell / dunkel' }).note, 'whole_form');
  assert.equal(X.checkRecall('die Behörde', { head: 'das Amt / die Behörde' }).ok, true);
  assert.equal(X.isPhrase("Wie läuft's?") && X.isPhrase('ehrlich gesagt'), true);
  assert.equal(X.isPhrase('sich trauen') || X.isPhrase('die Ausrede'), false);
});
test('later scenes start with words from earlier ones', () => {
  const [first, second, third] = unitsOf('b1')[0].steps.filter((s) => s.kind === 'story');
  assert.deepEqual(first.warm, []);
  assert.deepEqual(second.warm.map((w) => w.head), ['sich verlaufen', 'zufällig']);
  assert.equal(third.warm[0].head, 'gemütlich');
});
test('every recording belongs to a text and is listed', async () => {
  const fs = await import('node:fs');
  const { collectTexts } = await import('../scripts/audio/texts.mjs');
  const { default: CLIPS } = await import('../data/audio-index.js');
  const { audioKey } = await import('../js/audio-key.js');
  const texts = collectTexts(); // throws if two texts share a key
  assert.ok(texts.every((x) => ['lena', 'jonas', 'tom', 'mia'].includes(x.voice)));
  assert.equal(audioKey(' Guten  Tag! '), audioKey('Guten Tag!'));
  assert.ok(CLIPS.every((name) => fs.existsSync(new URL(`../audio/${name}.mp3`, import.meta.url))));
});

test('word lessons show every word first, and start with words from the lesson before', () => {
  const unit = UNITS[0]; // every unit has a story by now, so the two lessons are made here
  const w1 = { words: unit.words.slice(0, 5) };
  const w2 = { words: unit.words.slice(5, 10), warm: w1.words.slice(0, 2) };
  const list = X.wordLesson(w2.words, unit.words, { warm: w2.warm });
  assert.ok(list[0].warm && w1.words.includes(list[0].w));
  w2.words.forEach((w) => {
    const at = list.findIndex((e) => e.type === 'intro' && e.w === w);
    assert.ok(at > 0 && !list.slice(0, at).some((e) => e.w === w && e.type !== 'guess'), w.head);
  });
});

test('written grammar: every model answer is accepted, the untouched sentence is not', () => {
  for (const d of Object.values(DRILLS).flat().filter((x) => x.kind !== 'own')) {
    d.answers.forEach((a) => assert.deepEqual(G.checkDrill(a, d), { ok: true, match: a }));
    if (d.given) assert.equal(G.checkDrill(d.given, d).ok, false, d.given);
  }
});
test('written grammar: a wrong form fails, a slip in a copied word passes', () => {
  const drill = (id, i) => DRILLS[id][i];
  assert.equal(G.checkDrill('hatte', drill('b1-g-konj2', 0)).ok, false);
  assert.equal(G.checkDrill('haette', drill('b1-g-konj2', 0)).ok, true);
  assert.equal(G.checkDrill('Kollege', drill('b1-g-ndekl', 1)).ok, false);
  assert.equal(G.checkDrill('Ich spreche mit den Studenten.', drill('b1-g-ndekl', 4)).ok, false);
  assert.equal(G.checkDrill('Das Formullar muss ausgefüllt werden', drill('b1-g-passiv', 5)).typo, true);
  assert.equal(G.checkDrill('Das Formular muss ausgefüllt worden', drill('b1-g-passiv', 5)).ok, false);
});
test('grammar comes back in the review with a new task each time', () => {
  const unit = UNITS.find((u) => u.id === 'b1-v-wohnen');
  assert.ok(unit.steps.findIndex((s) => s.kind === 'drill') > unit.steps.findIndex((s) => s.kind === 'grammar'));
  P.finishStep(unit, unit.steps.find((s) => s.kind === 'grammar'), { stars: 3, firstTry: 5 });
  const { cards } = store.get().srs;
  for (const id of ['g:fill:b1-g-passiv', 'g:turn:b1-g-passiv']) {
    assert.equal(cards[id].interval, 1);
    assert.notEqual(G.drillFor(id, { reps: 1 }).drill, G.drillFor(id, { reps: 2 }).drill);
  }
  for (let i = 0; i < 20; i++) assert.equal(X.challenge(unit).filter((e) => e.drill).length, 3);
});
test('grammar finished before the written practice existed joins the review', () => {
  const { game, srs } = store.get();
  game.steps['b1-v-familie/g1'] = { stars: 3, at: 1 };
  P.catchUpGrammar();
  assert.ok(srs.cards['g:turn:b1-g-relativ'].due <= Date.now());
});
test('the service worker is valid JavaScript', () => {
  // A merge can leave conflict markers behind that build-sw.mjs keeps.
  assert.doesNotThrow(() => new vm.Script(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8')));
});
test('every B1 unit teaches grammar and has it written', () => {
  unitsOf('b1').filter((u) => !u.side).forEach((u) => assert.deepEqual(['grammar', 'drill'].map((k) => u.steps.filter((s) => s.kind === k).length), [1, 1], u.id));
});

test('full exams have the size and points of the real ones', async () => {
  const { default: exams } = await import('../data/b1/exams-full.js');
  const { scoreExam, passed } = await import('../js/exam-score.js');
  const allRight = (ex) => Object.fromEntries(ex.sections.flatMap((s, si) => s.parts.flatMap((p, pi) => (p.questions || []).map((q, qi) => [`${si}-${pi}-${qi}`, q.answer]))));
  const areas = (id, answers) => { const ex = exams.find((e) => e.id === id); return scoreExam(ex, answers || allRight(ex)).map((a) => [a.name, a.count, a.points, a.max]); };
  assert.deepEqual(areas('b1-goethe-voll'), [['Lesen', 30, 100, 100], ['Hören', 30, 100, 100]]);
  assert.deepEqual(areas('b1-telc-voll'), [['Leseverstehen', 20, 75, 75], ['Sprachbausteine', 20, 30, 30], ['Hörverstehen', 20, 75, 75]]);
  assert.deepEqual(areas('b1-goethe-voll', {}), [['Lesen', 30, 0, 100], ['Hören', 30, 0, 100]]);
  const goethe = exams[0]; const onlyReading = Object.fromEntries(Object.entries(allRight(goethe)).filter(([k]) => k[0] === '0'));
  assert.equal(passed(goethe, scoreExam(goethe, onlyReading)), false); // every module counts by itself
  assert.equal(passed(goethe, scoreExam(goethe, onlyReading, [0])), true);
  // An ad, a heading or a word is used once at most; only "nothing fits" may come back.
  for (const p of exams.flatMap((e) => e.sections.flatMap((s) => s.parts)).filter((x) => x.short)) {
    const used = p.questions.map((q) => q.options[q.answer]).filter((o) => o !== '0' && o !== 'x');
    assert.equal(new Set(used).size, used.length, p.title);
  }
});

test('self-check counts words, greeting, closing and linking words', async () => {
  const { textFacts, countWords } = await import('../js/selfcheck.js');
  const { LEVELS } = await import('../data/levels.js');
  assert.equal(countWords('Ich komme um 18 Uhr, mein E-Mail-Programm geht nicht!'), 9);
  assert.deepEqual(textFacts('Liebeskummer ist schlimm, weil man traurig ist.'), { words: 7, greeting: false, closing: false, links: ['weil'] });
  const b1 = LEVELS.find((l) => l.id === 'b1').data;
  const letters = [...b1.writing, ...b1.exams.flatMap((e) => e.sections.flatMap((s) => s.parts))].filter((x) => ['email', 'formal', 'telc'].includes(x.check));
  assert.equal(letters.length, 6);
  for (const x of letters) { const f = textFacts(x.model); assert.ok(f.greeting && f.closing && f.links.length > 0, x.id || x.title); if (x.words) assert.ok(f.words >= x.words * 0.9 && f.words <= x.words * 1.6, `${x.title?.en || x.title}: ${f.words}`); }
});
