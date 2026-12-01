/**
 * Lenis smooth scrolling and GSAP animation.
 * Only runs when the visitor has not asked for reduced motion.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { registerLenis } from './scroll';

gsap.registerPlugin(ScrollTrigger, SplitText);

const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector));

function smoothScroll() {
  const lenis = new Lenis({
    autoRaf: false, // driven by the GSAP ticker so both share one frame loop
    lerp: 0.11,
    wheelMultiplier: 0.95,
    anchors: true,
  });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  registerLenis(lenis);

  return () => {
    gsap.ticker.remove(raf);
    gsap.ticker.lagSmoothing(500, 33);
    registerLenis(null);
    lenis.destroy();
  };
}

function hero() {
  const section = document.querySelector<HTMLElement>('[data-hero]');
  if (!section) return;
  const media = section.querySelector('[data-hero-media]');
  const curtain = section.querySelector('[data-hero-curtain]');
  const lines = $$('[data-hero-line] > span', section);
  const fades = $$('[data-hero-fade]', section);
  const labels = $$('[data-hero-label]', section);

  gsap.set(lines, { y: 0, yPercent: 112 });
  gsap.set(fades, { y: 26 });

  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  // The image is painted from the first frame (good for LCP); a curtain lifts off it.
  if (curtain) {
    intro.fromTo(
      curtain,
      { display: 'block', scaleY: 1, transformOrigin: '50% 0%' },
      { scaleY: 0, duration: 1.25, ease: 'expo.inOut' },
      0,
    );
    intro.set(curtain, { display: 'none' });
  }
  if (media) intro.fromTo(media, { scale: 1.16 }, { scale: 1, duration: 2.6, ease: 'power3.out' }, 0.1);
  intro
    .to(lines, { yPercent: 0, duration: 1.35, stagger: 0.13 }, 0.5)
    .to(fades, { opacity: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.8);
  if (labels.length) {
    intro.from(labels, { opacity: 0, x: 28, duration: 1.1, stagger: 0.18 }, 1.35);
  }

  // Scroll-away parallax
  const parallax = section.querySelector('[data-hero-parallax]');
  const content = section.querySelector('[data-hero-content]');
  const trigger = { trigger: section, start: 'top top', end: 'bottom top', scrub: true };
  if (parallax) gsap.to(parallax, { yPercent: 16, ease: 'none', scrollTrigger: { ...trigger } });
  if (content) gsap.to(content, { y: -50, opacity: 0.25, ease: 'none', scrollTrigger: { ...trigger } });
}

function textReveals() {
  $$('[data-split]').forEach((element) => {
    SplitText.create(element, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      // aria-label is only valid on elements that can be named, such as headings.
      aria: /^H[1-6]$/.test(element.tagName) ? 'auto' : 'none',
      autoSplit: true, // re-splits after fonts load or the width changes
      onSplit(self) {
        gsap.set(element, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 112,
          duration: 1.25,
          stagger: 0.095,
          ease: 'expo.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      },
    });
  });
}

function fadeReveals() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  gsap.set(items, { y: 34 });
  ScrollTrigger.batch(items, {
    start: 'top 92%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 1.15,
        stagger: 0.09,
        ease: 'expo.out',
        overwrite: true,
        clearProps: 'transform',
      }),
  });
}

function imageReveals() {
  $$('[data-clip]').forEach((frame) => {
    // Fetch lazy images a little before their reveal begins.
    ScrollTrigger.create({
      trigger: frame,
      start: 'top 160%',
      once: true,
      onEnter: () => $$<HTMLImageElement>('img', frame).forEach((img) => (img.loading = 'eager')),
    });

    const target = frame.querySelector('img');
    const timeline = gsap.timeline({ scrollTrigger: { trigger: frame, start: 'top 86%', once: true } });
    // The final inline clip-path stays in place to override the hidden CSS state.
    timeline.fromTo(
      frame,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: 'expo.inOut' },
    );
    if (target) timeline.fromTo(target, { scale: 1.28 }, { scale: 1, duration: 1.8, ease: 'expo.out' }, 0.15);
  });
}

function parallax() {
  $$('[data-parallax]').forEach((layer) => {
    gsap.fromTo(
      layer,
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: layer.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  });
}

function sectionTransitions() {
  // Full-bleed image grows from an inset card to the edges.
  $$('[data-expand]').forEach((wrapper) => {
    const frame = wrapper.querySelector('[data-expand-frame]');
    if (!frame) return;
    gsap.fromTo(
      frame,
      { clipPath: 'inset(9% 6% 0% 6% round 6px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        ease: 'none',
        scrollTrigger: { trigger: wrapper, start: 'top 90%', end: 'top 15%', scrub: true },
      },
    );
  });

  const ring = document.querySelector('[data-loop-ring]');
  if (ring) {
    gsap.to(ring, {
      rotation: 200,
      svgOrigin: '200 200',
      ease: 'none',
      scrollTrigger: { trigger: ring.closest('.loop'), start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    });
  }

  const mark = document.querySelector('[data-footer-mark]');
  if (mark) {
    gsap.fromTo(
      mark,
      { yPercent: 55 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: { trigger: mark.parentElement, start: 'top bottom', end: 'bottom bottom', scrub: true },
      },
    );
  }
}

/** Animated counters. Only present when verified statistics have been configured. */
function counters() {
  $$('[data-count]').forEach((element) => {
    const end = Number(element.dataset.count);
    if (!Number.isFinite(end)) return;
    const decimals = (String(end).split('.')[1] ?? '').length;
    const format = (n: number) =>
      n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    const state = { value: 0 };
    element.textContent = format(0);
    gsap.to(state, {
      value: end,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => (element.textContent = format(state.value)),
      scrollTrigger: { trigger: element, start: 'top 90%', once: true },
    });
  });
}

export function initMotion() {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    document.documentElement.classList.add('motion');
    const stopScroll = smoothScroll();
    hero();
    sectionTransitions();
    parallax();
    imageReveals();
    textReveals();
    fadeReveals();
    counters();

    // Runs if the preference changes while the page is open.
    return () => {
      document.documentElement.classList.remove('motion');
      stopScroll();
    };
  });

  // Lazy images and late fonts change page height.
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
