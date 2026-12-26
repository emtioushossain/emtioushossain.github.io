// Site-wide motion: scroll reveals, count-ups, card spotlight
// and the touch stand-in for hover. Content is visible without this script.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Scroll reveal: only elements below the fold are hidden, then staggered in. */
if (!still) {
  document.addEventListener('animationend', (e) => {
    const el = e.target as HTMLElement;
    if (e.animationName === 'rise') el.classList.remove('reveal');
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        el.style.setProperty('--d', String(i));
        el.classList.remove('pre');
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

/* Count up metrics such as "92%" or "50%+", ending on the exact source text. */
if (!still) {
  let printing = false;
  addEventListener('beforeprint', () => { printing = true; finish.forEach((f) => f()); });
  addEventListener('afterprint', () => { printing = false; });
  // Printing mid-count would put a wrong figure on paper, so each running count can be ended early.
  const finish = new Set<() => void>();
  const count = (el: HTMLElement) => {
    const text = el.textContent ?? '';
    const m = text.match(/^(\D*)(\d+)(.*)$/);
    if (!m) return;
    if (printing) return;
    const start = performance.now();
    let done = false;
    const end = () => { done = true; el.textContent = text; finish.delete(end); };
    finish.add(end);
    const step = (now: number) => {
      if (done) return;
      const t = Math.min(1, Math.max(0, (now - start) / 900));
      if (t === 1) return end();
      el.textContent = m[1] + Math.round(+m[2] * (1 - (1 - t) ** 3)) + m[3];
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      count(e.target as HTMLElement);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-count]').forEach((el) => io.observe(el));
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
