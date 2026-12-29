// The Back button of Android closes an open sheet instead of leaving the page (CloseWatcher, Chrome 126 and later).
// Elsewhere nothing changes: a sheet has its own button and closes with a tap beside it or with Escape.
// closeOnBack(close) is called when a sheet opens; what it returns is called when the sheet was closed in another way.
export function closeOnBack(close) {
  if (!globalThis.CloseWatcher) return () => {};
  const watcher = new CloseWatcher();
  const done = () => { watcher.onclose = null; watcher.destroy(); window.removeEventListener('hashchange', done); };
  watcher.onclose = () => { done(); close(); };
  window.addEventListener('hashchange', done); // a link in the sheet leads to another page
  return done;
}
