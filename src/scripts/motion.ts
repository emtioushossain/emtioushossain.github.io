// Site-wide motion: scroll reveals, count-ups, card spotlight, portrait tilt,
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
  const count = (el: HTMLElement) => {
    const text = el.textContent ?? '';
    const m = text.match(/^(\D*)(\d+)(.*)$/);
    if (!m) return;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / 1400));
      el.textContent = t < 1 ? m[1] + Math.round(+m[2] * (1 - (1 - t) ** 3)) + m[3] : text;
      if (t < 1) requestAnimationFrame(step);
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
    const card = (e.target as Element).closest?.<HTMLElement>('.card, .id-card');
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

/* Portrait card tilt. */
const tilt = document.querySelector<HTMLElement>('[data-tilt]');
if (tilt && finePointer && !still) {
  tilt.addEventListener('pointermove', (e) => {
    const r = tilt.getBoundingClientRect();
    tilt.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
    tilt.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -9}deg`);
  });
  tilt.addEventListener('pointerleave', () => {
    tilt.style.removeProperty('--rx');
    tilt.style.removeProperty('--ry');
  });
}

/* No hover on touch: light whatever crosses the middle of the screen. */
if (matchMedia('(hover: none)').matches) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.toggleAttribute('data-lit', e.isIntersecting)),
    { rootMargin: '-50% 0px -50% 0px' },
  );
  document.querySelectorAll('.card:not(.no-glow), .id-card, .rail').forEach((el) => io.observe(el));
}

/* Tagline: one pass through the product areas, then it rests on the original line. */
const swap = document.querySelector<HTMLElement>('[data-swap]');
if (swap && !still) {
  const final = swap.textContent!;
  const words = [...swap.dataset.swap!.split('|'), final];
  let i = 0;
  // Class toggles rather than awaited animations, so the word can never be left hidden.
  const next = () => {
    swap.classList.add('out');
    setTimeout(() => {
      swap.textContent = words[i++];
      swap.classList.remove('out');
      if (i < words.length) setTimeout(next, 1500);
    }, 200);
  };
  setTimeout(next, 1500);
}
