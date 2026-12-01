/** Solid header after scrolling, plus a reading-progress line. No library needed. */
export function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const progress = header.querySelector<HTMLElement>('[data-progress]');
  let queued = false;

  const update = () => {
    queued = false;
    const y = window.scrollY;
    header.toggleAttribute('data-scrolled', y > 32);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.scale = `${max > 0 ? Math.min(1, y / max) : 0} 1`;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}
