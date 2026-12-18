import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fade + rise an element into view when it scrolls into the viewport. */
export function revealOnScroll(el, { y = 50, stagger = 0 } = {}) {
  if (!el || prefersReducedMotion()) return () => {};
  const targets = stagger ? el.querySelectorAll('[data-reveal]') : el;
  const tween = gsap.fromTo(
    targets,
    { opacity: 0, y },
    { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger, scrollTrigger: { trigger: el, start: 'top 80%' } }
  );
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}

export { gsap, ScrollTrigger };
