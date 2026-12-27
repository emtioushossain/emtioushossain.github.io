// Site-wide motion: scroll reveals, card spotlight
// and the touch stand-in for hover. Content is visible without this script.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Scroll reveal: only elements below the fold are hidden, then staggered in. */
if (!still) {
  document.addEventListener('animationend', (e) => {
    const el = e.target as HTMLElement;
    if (e.animationName === 'rise') el.classList.remove('reveal', 'in');
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        el.style.setProperty('--d', String(i));
        el.classList.replace('pre', 'in');
        io.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -6% 0px' },
  );
  // Read every position first, then write: interleaving them forces a style and layout pass per element.
  const below = [...document.querySelectorAll<HTMLElement>('.reveal')].filter((el) => el.getBoundingClientRect().top > innerHeight);
  below.forEach((el) => {
    el.classList.add('pre');
    io.observe(el);
  });
}

/* A closed disclosure would be missing from the printed page. */
const opened: HTMLDetailsElement[] = [];
addEventListener('beforeprint', () => document.querySelectorAll<HTMLDetailsElement>('details:not([open])').forEach((d) => { d.open = true; opened.push(d); }));
addEventListener('afterprint', () => opened.splice(0).forEach((d) => { d.open = false; }));

/* Safari and Firefox don't prerender from the speculation rules in Base.astro, so fetch a page once its link is pointed at or touched. */
if (!HTMLScriptElement.supports?.('speculationrules')) {
  const fetched = new Set([location.pathname]);
  const warm = (e: Event) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]');
    if (!a || a.origin !== location.origin || !a.pathname.endsWith('/') || fetched.has(a.pathname)) return;
    fetched.add(a.pathname);
    fetch(a.pathname).catch(() => {});
  };
  document.addEventListener('pointerover', warm, { passive: true });
  document.addEventListener('touchstart', warm, { passive: true });
}

/* Spotlight that follows the pointer across a card. */
if (finePointer) {
  document.addEventListener('pointermove', (e) => {
    const card = (e.target as Element).closest?.<HTMLElement>('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* Backdrop: the dots under the pointer light up. */
const backdrop = document.querySelector<HTMLElement>('.backdrop');
if (backdrop && finePointer && !still) {
  let frame = 0, x = 0, y = 0;
  document.addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      backdrop.style.setProperty('--px', `${x}px`);
      backdrop.style.setProperty('--py', `${y}px`);
      frame = 0;
    });
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    backdrop.style.removeProperty('--px');
    backdrop.style.removeProperty('--py');
  });
}

/* No hover on touch: light whatever crosses the middle of the screen. */
if (matchMedia('(hover: none)').matches) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.toggleAttribute('data-lit', e.isIntersecting)),
    { rootMargin: '-50% 0px -50% 0px' },
  );
  document.querySelectorAll('.card:not(.no-glow), .rail').forEach((el) => io.observe(el));
}
