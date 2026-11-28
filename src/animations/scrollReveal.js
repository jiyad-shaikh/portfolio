import { gsap } from './gsap.js';

const base = { autoAlpha: 0, duration: 0.9, ease: 'power3.out' };

/**
 * Opt-in scroll reveals inside a scope element:
 *  - [data-reveal]          -> the element fades/slides in on its own
 *  - [data-reveal-stagger]  -> its direct children reveal one after another
 * Runs once per element so scrolling back up never replays or hides content.
 */
export function setupReveals(scope, { distance = 36 } = {}) {
  gsap.utils.toArray('[data-reveal]', scope).forEach((el) => {
    gsap.from(el, { ...base, y: distance, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  gsap.utils.toArray('[data-reveal-stagger]', scope).forEach((group) => {
    gsap.from(group.children, {
      ...base,
      y: distance,
      stagger: 0.12,
      scrollTrigger: { trigger: group, start: 'top 85%', once: true },
    });
  });
}
