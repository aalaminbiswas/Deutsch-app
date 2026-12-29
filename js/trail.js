// The pages the learner came through, in step with the history of the browser. It lets a finished topic lead straight
// back to its list, without leaving the test or the topic behind for the back button.
const KEY = 'deutsch-app:trail';
let pages = []; let at = 0; // at: place of the page on the screen
const here = () => location.hash || '#/';
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(pages)); } catch { /* only until the app is closed */ } };

// Call it at the start and after every change of the address.
export function follow() {
  const known = history.state?.at; // set: a page that was there before (back, forward or a reload)
  if (known === undefined) {
    at = pages.length ? at + 1 : 0; pages.length = at;
    history.replaceState({ at }, '');
  } else {
    if (!pages.length) { try { pages = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { /* start again from here */ } }
    at = known;
  }
  pages[at] = here(); save();
}
export const canGoBack = () => at > 0;
// Another page in place of this one.
export function replacePage(to) {
  history.replaceState({ at }, '', to);
  window.dispatchEvent(new Event('hashchange'));
}
// Back to a page that was open before, however many steps that is; otherwise it takes the place of this one.
export function goBackTo(to) {
  const i = pages.lastIndexOf(to, at - 1);
  if (at > 0 && i >= 0) history.go(i - at); else replacePage(to);
}
// Where the topic `home` was opened from (its own test does not count).
export function cameFrom(home) {
  for (let i = at; i >= 0; i--) if (pages[i] && pages[i] !== home && pages[i] !== `${home}/test`) return pages[i];
  return '';
}
