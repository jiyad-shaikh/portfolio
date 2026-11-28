import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../animations/gsap.js';
import { roles } from '../../data/site.js';

/**
 * Cycles through roles. All roles share one grid cell so the layout never jumps.
 * The first role is the static, readable default; the cycle only starts when motion is allowed.
 */
export default function RoleRotator() {
  const wrapRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('[data-role]');
      gsap.set(items.slice(1), { autoAlpha: 0, yPercent: 30 });

      const tl = gsap.timeline({ repeat: -1, delay: 3 });
      items.forEach((el, i) => {
        const next = items[(i + 1) % items.length];
        tl.to(el, { autoAlpha: 0, yPercent: -30, duration: 0.7, ease: 'power2.in' })
          .fromTo(
            next,
            { autoAlpha: 0, yPercent: 30 },
            { autoAlpha: 1, yPercent: 0, duration: 0.9, ease: 'power3.out' },
            '-=0.15'
          )
          .to({}, { duration: 2.6 });
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="grid" aria-hidden="true">
      {roles.map(([top, bottom]) => (
        <div
          key={top + bottom}
          data-role
          className="col-start-1 row-start-1 text-[clamp(2.9rem,7.4vw,6.6rem)] font-medium leading-[0.92] tracking-[-0.02em]"
        >
          <span className="block">{top}</span>
          <span className="block italic text-coral">{bottom}</span>
        </div>
      ))}
    </div>
  );
}
