// While the keyboard of the phone is open: no tab bar (an iPhone lets it float in the middle of the page), and the field
// that is written in stays in sight. Phones do not make the page smaller: an iPhone pushes it up, sometimes too far, and in
// both iPhone and Android the lower part lies behind the keyboard. --keyboard is the height of that part; the button of a
// lesson moves up by it (css/game.css).
const FIELD = 'textarea, input:not([type="checkbox"], [type="range"], [type="file"])';
const KEYBOARD = 150; // more height than this is only taken away by a keyboard, not by the bars of the browser

// How far to scroll so that the field can be seen; 0 if it can be already. All numbers are measured from the top of the page area.
export function shiftFor({ top, bottom }, from, to) {
  const seen = Math.min(bottom, to) - Math.max(top, from);
  if (seen >= Math.min(bottom - top, 80)) return 0; // a long text field need not be seen as a whole
  return Math.round((top + Math.min(bottom, top + 80)) / 2 - (from + (to - from) * 0.55));
}

export function watchKeyboard() {
  const view = window.visualViewport; if (!view) return;
  let width = 0; let full = 0; let timer = 0;
  const shift = () => {
    const field = document.activeElement;
    if (!field?.matches(FIELD)) return 0;
    const bar = document.querySelector('.topbar').getBoundingClientRect().bottom; // 0 where the bar is hidden
    const button = document.querySelector('.player-foot')?.offsetHeight || 0; // it stands above the keyboard
    return shiftFor(field.getBoundingClientRect(), Math.max(view.offsetTop, bar) + 8, view.offsetTop + view.height - button - 8);
  };
  const settle = () => {
    if (!document.body.classList.contains('typing')) return;
    const by = shift(); if (!by) return;
    window.scrollTo(window.scrollX, Math.max(0, window.scrollY + by));
    // Still hidden: let the browser look for the field itself.
    setTimeout(() => { if (shift()) document.activeElement.scrollIntoView({ block: 'center' }); }, 150);
  };
  const later = () => { clearTimeout(timer); timer = setTimeout(settle, 120); }; // the keyboard slides in
  const root = document.documentElement;
  const lift = () => root.style.setProperty('--keyboard', `${document.body.classList.contains('typing') ? Math.max(0, Math.round(root.clientHeight - view.offsetTop - view.height)) : 0}px`);
  const measure = () => {
    if (view.scale > 1.05) return; // zoomed in with two fingers
    if (view.width !== width) { width = view.width; full = 0; }
    full = Math.max(full, view.height);
    const open = full - view.height > KEYBOARD && !!document.activeElement?.matches(FIELD);
    const was = document.body.classList.contains('typing');
    document.body.classList.toggle('typing', open); lift();
    if (open) later();
    else if (was) window.scrollTo(window.scrollX, window.scrollY); // puts the bars back in their place
  };
  view.addEventListener('resize', measure);
  view.addEventListener('scroll', lift);
  document.addEventListener('focusin', measure);
  document.addEventListener('focusout', () => setTimeout(measure)); // the next field may get the focus at once
  measure();
}
