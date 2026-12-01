import { lockScroll, unlockScroll } from './scroll';

/** Progressive enhancement: without this script, gallery links open the image directly. */
export function initLightbox() {
  const dialog = document.querySelector<HTMLDialogElement>('#lightbox');
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-lightbox]'));
  if (!dialog || links.length === 0) return;

  const image = dialog.querySelector<HTMLImageElement>('[data-lightbox-image]')!;
  const title = dialog.querySelector<HTMLElement>('[data-lightbox-title]')!;
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]')!;
  const counter = dialog.querySelector<HTMLElement>('[data-lightbox-counter]')!;
  let index = 0;
  let opener: HTMLElement | null = null;

  const show = (next: number) => {
    index = (next + links.length) % links.length;
    const link = links[index]!;
    image.setAttribute('data-loading', '');
    image.src = link.href;
    image.alt = link.dataset.alt ?? '';
    title.textContent = link.dataset.title ?? '';
    caption.textContent = link.dataset.caption ?? '';
    counter.textContent = `${index + 1} / ${links.length}`;
    if (image.complete) image.removeAttribute('data-loading');
  };

  image.addEventListener('load', () => image.removeAttribute('data-loading'));
  image.addEventListener('error', () => {
    image.removeAttribute('data-loading');
    caption.textContent = 'This image could not be loaded.';
  });

  links.forEach((link, i) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      opener = link;
      show(i);
      dialog.showModal();
      lockScroll();
    });
  });

  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(index - 1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(index + 1));

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });

  // Click on the empty area around the image closes the viewer.
  dialog.querySelector('[data-lightbox-stage]')?.addEventListener('click', (event) => {
    const { clientX, clientY } = event as MouseEvent;
    const box = image.getBoundingClientRect();
    const ratio = image.naturalWidth / image.naturalHeight || 1;
    const width = Math.min(box.width, box.height * ratio);
    const height = width / ratio;
    const insideX = Math.abs(clientX - (box.left + box.width / 2)) <= width / 2;
    const insideY = Math.abs(clientY - (box.top + box.height / 2)) <= height / 2;
    if (!insideX || !insideY) dialog.close();
  });

  // Swipe between images on touch screens.
  let startX: number | null = null;
  dialog.addEventListener('touchstart', (event) => (startX = event.touches[0]?.clientX ?? null), { passive: true });
  dialog.addEventListener(
    'touchend',
    (event) => {
      const endX = event.changedTouches[0]?.clientX;
      if (startX === null || endX === undefined) return;
      const delta = endX - startX;
      if (Math.abs(delta) > 50) show(index + (delta < 0 ? 1 : -1));
      startX = null;
    },
    { passive: true },
  );

  dialog.addEventListener('close', () => {
    unlockScroll();
    opener?.focus({ preventScroll: true });
  });
}
