import type Lenis from 'lenis';

let instance: Lenis | null = null;
let locks = 0;

export function registerLenis(lenis: Lenis | null) {
  instance = lenis;
}

/** Freeze page scrolling while a dialog is open. */
export function lockScroll() {
  locks += 1;
  instance?.stop();
  document.documentElement.style.overflow = 'hidden';
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  document.documentElement.style.overflow = '';
  instance?.start();
}
