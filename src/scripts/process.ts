import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';

/**
 * Syncs the pinned image with the step being read. This is navigation feedback
 * rather than decoration, so it also runs for reduced-motion visitors (the CSS
 * transitions are disabled for them).
 */
export function initProcess() {
  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll<HTMLElement>('[data-process]').forEach((root) => {
    const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-process-step]'));
    const frames = Array.from(root.querySelectorAll<HTMLElement>('[data-process-frame]'));
    const count = root.querySelector<HTMLElement>('[data-process-count]');
    const label = root.querySelector<HTMLElement>('[data-process-label]');
    const progress = root.querySelector<HTMLElement>('[data-process-progress]');

    const activate = (active: number) => {
      steps.forEach((step, i) => step.toggleAttribute('data-active', i === active));
      frames.forEach((frame, i) => (frame.dataset.state = i < active ? 'past' : i === active ? 'active' : 'next'));
      if (count) count.textContent = String(active + 1).padStart(2, '0');
      if (label) label.textContent = steps[active]?.dataset.stage ?? '';
    };

    gsap.matchMedia().add('(min-width: 64rem)', () => {
      root.setAttribute('data-ready', '');
      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && activate(i),
        });
      });
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top 55%', end: 'bottom 55%', scrub: true } },
        );
      }
      return () => root.removeAttribute('data-ready');
    });
  });
}
