// Accessible tabs for any [data-tabs] block. Panels are visible without JS;
// this script hides the inactive ones and adds arrow-key navigation.
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
  if (root.dataset.ready) return;
  root.dataset.ready = '1';
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panel = (t: HTMLButtonElement) => document.getElementById(t.getAttribute('aria-controls')!)!;
  const select = (t: HTMLButtonElement, focus = false) => {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      panel(x).hidden = !on;
    });
    if (focus) t.focus();
    root.style.setProperty('--active', String(tabs.indexOf(t)));
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const n = tabs.length;
      const k = e.key;
      const j = k === 'ArrowRight' || k === 'ArrowDown' ? (i + 1) % n
        : k === 'ArrowLeft' || k === 'ArrowUp' ? (i - 1 + n) % n
        : k === 'Home' ? 0 : k === 'End' ? n - 1 : -1;
      if (j < 0) return;
      e.preventDefault();
      select(tabs[j], true);
    });
  });
  select(tabs.find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs[0]);
});
