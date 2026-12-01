import { lockScroll, unlockScroll } from './scroll';

/** Full-screen drawer built on <dialog>, which provides focus containment and Escape. */
export function initMenu() {
  const dialog = document.querySelector<HTMLDialogElement>('#mobile-menu');
  const opener = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  if (!dialog || !opener) return;
  let closeTimer = 0;

  const open = () => {
    window.clearTimeout(closeTimer);
    if (!dialog.open) {
      dialog.showModal();
      lockScroll();
    }
    // Force a style flush so the transition starts from the closed state.
    void dialog.offsetWidth;
    dialog.setAttribute('data-open', '');
  };

  const close = () => {
    if (!dialog.open) return;
    dialog.removeAttribute('data-open');
    const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    closeTimer = window.setTimeout(() => dialog.close(), instant ? 0 : 600);
  };

  opener.addEventListener('click', open);
  dialog.querySelector('[data-menu-close]')?.addEventListener('click', close);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });
  // Runs however the dialog was closed.
  dialog.addEventListener('close', () => {
    dialog.removeAttribute('data-open');
    unlockScroll();
  });
  dialog.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a[href]')) close();
  });

  const desktop = window.matchMedia('(min-width: 80rem)');
  desktop.addEventListener('change', () => desktop.matches && dialog.open && dialog.close());
  // Do not restore an open menu from the back/forward cache.
  window.addEventListener('pagehide', () => dialog.open && dialog.close());
}
