import { useEffect, useRef } from 'react';
import { gsap } from '../animations/gsap.js';
import { setupReveals } from '../animations/scrollReveal.js';

/**
 * Runs GSAP setup against a scope element and reverts everything on unmount.
 * - Does nothing when the visitor prefers reduced motion (content stays visible).
 * - Passes `desktop` / `hover` flags so mobile gets lighter animation.
 * Attach the returned ref to the section's root element.
 */
export default function useGsap(setup) {
  const scope = useRef(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 1024px)',
        hover: '(hover: hover) and (pointer: fine)',
      },
      (context) => {
        const { motion, desktop, hover } = context.conditions;
        if (!motion) return undefined;
        return setup({ scope: scope.current, desktop, hover });
      },
      scope
    );
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return scope;
}

/** Shortcut for sections that only need the standard reveals. */
export function useReveal() {
  return useGsap(({ scope, desktop }) => {
    setupReveals(scope, { distance: desktop ? 40 : 22 });
  });
}
