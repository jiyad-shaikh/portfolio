import { gsap } from './gsap.js';

/**
 * Single orchestrated hero entrance. Elements opt in with data-hero="<name>".
 * Call inside gsap.context so everything is reverted on unmount.
 */
export function playHeroIntro(root) {
  const q = (name) => root.querySelectorAll(`[data-hero="${name}"]`);
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from(q('eyebrow'), { autoAlpha: 0, y: 14, duration: 0.7 })
    .from(q('greeting'), { autoAlpha: 0, y: 24, duration: 0.8 }, '-=0.4')
    .from(q('role'), { autoAlpha: 0, y: 60, duration: 1.1, ease: 'expo.out' }, '-=0.5')
    .from(q('copy'), { autoAlpha: 0, y: 20, duration: 0.8 }, '-=0.6')
    .from(q('cta'), { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.1 }, '-=0.5')
    .from(
      q('portrait'),
      { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut' },
      0.2
    )
    .from(q('ring'), { autoAlpha: 0, scale: 0.9, duration: 1.4, stagger: 0.15 }, 0.6)
    .from(q('tag'), { autoAlpha: 0, scale: 0.8, duration: 0.6, stagger: 0.12 }, 1.2);

  return tl;
}
