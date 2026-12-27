// "My level" (js/my-level.js): only the chosen level is loaded, and no progress is lost. Run with: node --test tests/*.test.mjs
// The level is read once at the start, so every choice runs in a worker, which loads the app afresh.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';

const at = (Math.floor(Date.now() / 864e5) - 3) * 864e5; // the same in every worker
const card = { ease: 2.5, interval: 3, reps: 2, lapses: 0, due: at, at };
const progress = {
  game: { level: 'b2', xp: 50, days: {}, steps: { 'a2-v-familie/c1': { stars: 3, at }, 'b1-v-smalltalk/boss': { stars: 2, at }, 'b2-v-umgangssprache/c1': { stars: 1, at } } },
  srs: { cards: { 'w:lv:die Stellenanzeige': card, 'g:fill:b1-g-zu': card, 'g:turn:a2-g-perfekt': card, 'r:nominal': card, 'r:v2': card }, custom: [] },
  tests: { 'b1-g-zu': { best: 95, passedAt: at, tries: 1, wrong: [], n: 9, at } }, done: { 'a2-r-email': { at } },
  mistakes: { 's:Ich komme heute.': { de: 'Ich komme heute.', bn: 'আমি আজ আসছি।', en: 'I am coming today.', at, n: 1, ok: 0 } },
  daily: { goal: 5, learned: { 'lv:die Stellenanzeige': '2026-12-01' }, levels: ['b1', 'b2'], tenses: {} }, shares: { b1: 12.5 },
};

if (!isMainThread) {
  await import('./setup.mjs');
  localStorage.setItem('deutsch-app:v1', JSON.stringify({ ...progress, settings: { myLevel: workerData, examLevel: 'b2' } }));
  const { store } = await import('../js/store.js');
  const { LEVELS, WORD_LEVELS } = await import('../data/levels.js');
  const { UNITS } = await import('../js/game/units.js');
  const { gameLevel, catchUpGrammar } = await import('../js/game/progress.js');
  const { newWords, dueWords } = await import('../js/game/round.js');
  const { drillFor } = await import('../js/game/grammar.js');
  const { dueNow, ruleExercise } = await import('../js/game/mistakes.js');
  const { itemHref } = await import('../js/game/plan.js');
  const { itemsOf } = await import('../js/level-progress.js');
  const { lockedLevel, viewLocked } = await import('../js/switch-level.js');
  const { wordById } = await import('../data/words/index.js');
  const { default: CHEATS } = await import('../data/cheats/index.js');
  const { testOf } = await import('../js/big-test.js');
  const { exercisesFor } = await import('../js/game/player.js');
  const screen = async (file, name, ...args) => (await import(`../js/screens/${file}.js`))[name](...args);
  const { viewPath, viewUnit } = await import('../js/game/path-view.js');

  catchUpGrammar();
  const pages = {
    today: await screen('today', 'viewToday'), path: viewPath(), library: await screen('library', 'viewLibrary'), daily: await screen('daily', 'viewDaily'), exam: await screen('exam-home', 'viewExamHome'),
    more: await screen('more', 'viewMore'), settings: await screen('settings', 'viewSettings'), report: await screen('report', 'viewReport'), talks: await screen('talks', 'viewTalks'), mistakes: await screen('mistakes', 'viewMistakes'),
    rules: await screen('mistakes', 'viewRules'), locked: lockedLevel(['level', 'b1']) ? viewLocked('b1', '#/path') : 'open',
  };
  for (const lv of LEVELS) {
    pages[lv.id] = await screen('library', 'viewLevel', lv.id);
    for (const sec of ['grammar', 'vocab', 'reading', 'listening', 'writing', 'redemittel']) for (const i of itemsOf(lv, sec)) { pages[i.id] = await screen('library', 'viewItem', lv.id, sec, i.id); testOf(i.id); }
  }
  for (const lv of WORD_LEVELS) {
    pages[`${lv.id}-words`] = await screen('library', 'viewSection', lv.id, 'vocab');
    for (const th of lv.data.vocab) { pages[th.id] = await screen('library', 'viewItem', lv.id, 'vocab', th.id); if (!testOf(th.id).length) throw new Error(`no test: ${th.id}`); }
  }
  for (const c of CHEATS) pages[c.id] = await screen('cheats', 'viewCheat', c.id);
  for (const u of UNITS) { pages[u.id] = viewUnit(u.id); u.steps.forEach((s) => { if (!exercisesFor(u, s).length) throw new Error(`${u.id}/${s.key} is empty`); }); }
  const { rules, ...own } = pages; // the rule book is the same for all levels
  parentPort.postMessage({
    levels: LEVELS.map((l) => l.id), units: [...new Set(UNITS.map((u) => u.lvl))], sheets: [...new Set(CHEATS.map((c) => c.lvl))],
    now: gameLevel(), fresh: [...new Set(newWords(12).map((w) => wordById(w.id).lvl))],
    review: { words: dueWords().map((w) => w.head), drills: ['g:fill:b1-g-zu', 'g:turn:a2-g-perfekt'].every((id) => drillFor(id)), due: dueNow(), nominal: !!ruleExercise('r:nominal') },
    words: WORD_LEVELS.filter((lv) => pages.daily.includes(`#/level/${lv.id}/vocab`) && !lockedLevel(['level', lv.id, 'vocab'])).map((lv) => [lv.id, lv.data.vocab.length]),
    plan: store.get().plan.items.map(itemHref), shut: ['a1', 'a2', 'b1', 'b2'].filter((l) => lockedLevel(['level', l])),
    bad: Object.entries(pages).filter(([, html]) => !html || /undefined|NaN/.test(html)).map(([name]) => name),
    links: [...new Set(Object.values(own).flatMap((html) => [...html.matchAll(/href="#\/([^"]+)"/g)].map((x) => x[1])))].filter((x) => lockedLevel(x.split('/')) && !x.startsWith('locked/')),
    state: Object.fromEntries(Object.keys(progress).map((k) => [k, store.get()[k]])),
  });
} else {
  const run = (choice) => new Promise((resolve, reject) => { new Worker(new URL(import.meta.url), { workerData: choice }).on('message', resolve).on('error', reject); });
  const results = Object.fromEntries(await Promise.all(['a2', 'b1', 'b2', 'a2+b1', 'a1+a2', 'all', 'a1', 'nonsense'].map(async (c) => [c, await run(c)])));

  test('one level: only this level is there, on every page', () => {
    for (const lvl of ['a2', 'b1', 'b2']) {
      const r = results[lvl];
      assert.deepEqual([r.levels, r.units, r.now], [[lvl], [lvl], lvl]);
      assert.ok(r.sheets.every((x) => x === lvl));
      assert.deepEqual(r.shut, ['a1', 'a2', 'b1', 'b2'].filter((x) => x !== lvl));
      r.plan.forEach((href) => assert.ok(/^#\/play\/(review|mistakes)$/.test(href) || href.includes(`/${lvl}`), href));
      assert.deepEqual([r.bad, r.links], [[], []], lvl);
    }
  });
  test('all levels: everything is open, as before; a level nobody knows, or A1 alone, counts as all', () => {
    for (const c of ['all', 'a1', 'nonsense']) {
      const r = results[c];
      assert.deepEqual([r.levels, r.sheets, r.shut, r.bad], [['a2', 'b1', 'b2'], ['a1', 'a2', 'b1'], [], []]);
      assert.equal(r.now, 'b2', 'the choice made earlier');
    }
  });
  test('two levels: both are there, the other two are locked', () => {
    const [two, base] = [results['a2+b1'], results['a1+a2']];
    assert.deepEqual([two.levels, two.sheets, two.shut, two.bad, two.links], [['a2', 'b1'], ['a2', 'b1'], ['a1', 'b2'], [], []]);
    assert.equal(two.now, 'a2', 'the path was at B2, which is locked: the first open level');
    assert.deepEqual([base.levels, base.sheets, base.shut, base.bad, base.links], [['a2'], ['a1', 'a2'], ['b1', 'b2'], [], []]);
  });
  test('words have no level: all of them are open and new ones come from every level, whatever is chosen', () => {
    for (const r of Object.values(results)) { assert.deepEqual(r.fresh.sort(), ['a2', 'b1', 'b2']); assert.deepEqual(r.words, results.all.words); assert.equal(r.words.length, 3); }
  });
  test('a new learner who opens the link has all levels open', async () => {
    const { store } = await import('./setup.mjs').then(() => import('../js/store.js'));
    const { myLevel, isOpen } = await import('../js/my-level.js');
    assert.equal(store.get().settings.myLevel, 'all'); assert.equal(myLevel, 'all'); assert.ok(['a1', 'a2', 'b1', 'b2'].every(isOpen));
  });
  test('the progress of every level is kept, whichever is open', () => {
    for (const { state } of Object.values(results)) {
      for (const [part, saved] of Object.entries(progress)) {
        const list = part === 'srs' ? [saved.cards, state.srs.cards] : part === 'game' ? [saved.steps, state.game.steps] : [saved, state[part]];
        for (const [k, v] of Object.entries(list[0])) assert.deepEqual(list[1][k], v, `${part}: ${k}`);
      }
      assert.equal(state.game.xp, 50); assert.equal(state.game.level, 'b2');
    }
  });
  test('words and grammar learned in another level come back in the review; a rule waits for its level', () => {
    for (const { review } of Object.values(results)) { assert.ok(review.words.includes('die Stellenanzeige')); assert.ok(review.drills); assert.equal(review.due.includes('r:nominal'), review.nominal); }
    assert.equal(results.a2.review.nominal, false); assert.equal(results.b2.review.nominal, true);
  });
}
