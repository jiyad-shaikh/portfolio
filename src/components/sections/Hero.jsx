import { useEffect, useRef } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import Button from '../ui/Button.jsx';
import RoleRotator from './RoleRotator.jsx';
import PortraitFrame from './PortraitFrame.jsx';
import { site } from '../../data/site.js';
import { gsap, prefersReducedMotion } from '../../animations/gsap.js';
import { playHeroIntro } from '../../animations/heroIntro.js';

export default function Hero() {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      playHeroIntro(rootRef.current);
      // Slow, gentle drift for the floating labels.
      gsap.utils.toArray('[data-float]').forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? 10 : -10,
          duration: 3.2 + i * 0.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={rootRef} className="relative pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="page-container grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p data-hero="eyebrow" className="label-mono mb-6 uppercase">
            {site.eyebrow}
          </p>
          <p data-hero="greeting" className="mb-3 font-display text-2xl text-cream sm:text-3xl">
            Hi, I'm {site.name}.
          </p>

          <h1 className="sr-only">
            {site.name}: web designer, MERN stack developer, AI integration developer and creative developer
          </h1>
          <div data-hero="role">
            <RoleRotator />
          </div>

          <p data-hero="copy" className="mt-8 max-w-md text-base leading-relaxed sm:text-lg">
            {site.intro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <div data-hero="cta">
              <Button to="/#projects" icon={ArrowUpRight}>
                Explore my work
              </Button>
            </div>
            <div data-hero="cta">
              <Button
                variant="ghost"
                icon={Download}
                href={site.resumeUrl || undefined}
                disabled={!site.resumeUrl}
                download={site.resumeUrl ? true : undefined}
                title={site.resumeUrl ? undefined : 'Resume coming soon'}
              >
                {site.resumeUrl ? 'Download resume' : 'Resume coming soon'}
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <PortraitFrame />
        </div>
      </div>
    </section>
  );
}
