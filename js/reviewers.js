// Who looks over an own text. Today only the app itself, on the phone and for free.
// A later reviewer, such as an AI, only has to be added to the list: it gets the text and the task and returns
// (or promises) findings in the format of js/german-checks.js, with its own words in `say: { bn, en }`.
// The steps on the screen stay the same. A reviewer that fails, for example offline, is left out.
import { findMistakes } from './german-checks.js';

export const reviewers = [{ id: 'app', review: findMistakes }];

export async function reviewText(text, task = {}) {
  const lists = await Promise.all(reviewers.map(async (r) => { try { return await r.review(text, task); } catch (e) { console.warn(r.id, e); return []; } }));
  return lists.flat().sort((a, b) => a.from - b.from);
}
