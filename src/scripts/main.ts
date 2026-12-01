import { initForms } from './forms';
import { initHeader } from './header';
import { initLightbox } from './lightbox';
import { initMenu } from './menu';
import { initMotion } from './motion';
import { initProcess } from './process';

// Core interactions first, so they work even if animation setup fails.
initHeader();
initMenu();
initLightbox();
initForms();

try {
  initProcess();
  initMotion();
  window.clearTimeout(window.__motionFailsafe);
} catch (error) {
  document.documentElement.classList.remove('motion');
  console.error('Animation setup failed', error);
}
