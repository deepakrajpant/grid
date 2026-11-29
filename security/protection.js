const EDITABLE = 'input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]';
export function editable(target) { return !!target?.closest?.(EDITABLE); }
export function shortcut(event) {
  if (!(event.ctrlKey || event.metaKey)) return false;
  return ['c','x','v','u','s','p'].includes(String(event.key).toLowerCase());
}
export function installProtection({context, settings, report}) {
  const controller = new AbortController(), options = {capture:true,signal:controller.signal};
  const inside = target => !context().isAdmin && !!target?.closest?.('[data-dj-protected]') && !editable(target);
  const active = () => !context().isAdmin && !!document.querySelector('[data-dj-protected]');
  const focused = event => {
    if (editable(event.target) || event.target?.closest?.('button,input,select,a,[role="button"]') && !inside(event.target)) return false;
    return inside(event.target) || (active() && [document.body,document.documentElement].includes(event.target));
  };
  for (const type of ['copy','cut','paste']) document.addEventListener(type,event => {
    const selectionTarget = window.getSelection?.()?.anchorNode?.parentElement;
    if (settings().copyDetection && !editable(event.target) && (inside(event.target) || inside(selectionTarget))) {
      event.preventDefault(); report(type);
    }
  },options);
  document.addEventListener('contextmenu',event => {
    if (settings().rightClickMonitoring && inside(event.target)) {event.preventDefault();report('context_menu');}
  },options);
  document.addEventListener('selectstart',event => {
    if (settings().copyDetection && inside(event.target)) {event.preventDefault();report('selection');}
  },options);
  document.addEventListener('dragstart',event => {
    if (settings().imageMonitoring && inside(event.target) && event.target.tagName === 'IMG') {event.preventDefault();report('image_drag');}
  },options);
  window.addEventListener('keydown',event => {
    if (!focused(event)) return;
    const k = String(event.key).toLowerCase();
    const clipboard = ['c','x','v'].includes(k) && (event.ctrlKey || event.metaKey);
    if (clipboard && settings().copyDetection || shortcut(event) && !clipboard && settings().keyboardMonitoring) {
      event.preventDefault();
      // Stop the original A/B/C/D shortcut from treating Ctrl+C as answer C.
      event.stopImmediatePropagation(); report(clipboard ? ({c:'copy',x:'cut',v:'paste'})[k]:'shortcut',k);
    }
  },options);
  document.addEventListener('visibilitychange',() => {
    if (active()) report(document.hidden ? 'tab_hidden':'tab_visible');
  },{signal:controller.signal});
  return () => controller.abort();
}
export function watermark(target, value, copyDetection) {
  target.dataset.djProtected = '';
  target.classList.toggle('dj-no-selection',!!copyDetection);
  if (target.querySelector(':scope > .dj-watermark')) return;
  const overlay = document.createElement('div'); overlay.className='dj-watermark';overlay.setAttribute('aria-hidden','true');
  for (let i=0;i<18;i++) {const text=document.createElement('span');text.textContent=value;overlay.append(text);}
  target.append(overlay);
}
