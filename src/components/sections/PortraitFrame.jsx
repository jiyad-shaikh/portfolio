import { User } from 'lucide-react';
import { site, floatingTags } from '../../data/site.js';

const tagPositions = [
  'left-0 top-[18%] sm:-left-6',
  'right-0 top-[44%] sm:-right-4',
  'left-[8%] bottom-[10%] sm:-left-2',
];

/** Arch-shaped portrait area. Swap in a real photo via site.portraitSrc. */
export default function PortraitFrame() {
  return (
    <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
      {/* Fine circular outlines */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2"
        fill="none"
        aria-hidden="true"
      >
        <circle data-hero="ring" cx="200" cy="200" r="190" stroke="#F5E6D0" strokeOpacity="0.18" />
        <circle data-hero="ring" cx="200" cy="200" r="150" stroke="#F5E6D0" strokeOpacity="0.1" strokeDasharray="2 6" />
      </svg>

      {/* Ambient cream glow */}
      <div
        className="pointer-events-none absolute inset-[-12%] rounded-full bg-cream/25 blur-3xl"
        aria-hidden="true"
      />

      <div
        data-hero="portrait"
        className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-cream/20 bg-gradient-to-b from-beige/30 via-navy to-midnight"
      >
        {site.portraitSrc ? (
          <img
            src={site.portraitSrc}
            alt={`Portrait of ${site.name}`}
            width="640"
            height="800"
            className="h-full w-full object-cover"
            fetchpriority="high"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-end pb-10 text-cream/40">
            <User size={140} strokeWidth={0.8} aria-hidden="true" />
            <p className="label-mono mt-3">Your photo goes here</p>
          </div>
        )}
      </div>

      {/* Small coral accent */}
      <span
        className="absolute -right-2 top-[12%] h-3 w-3 rounded-full bg-coral"
        aria-hidden="true"
      />

      {/* Floating technology labels */}
      {floatingTags.map((tag, i) => (
        <span
          key={tag}
          data-hero="tag"
          data-float
          className={`glass label-mono absolute rounded-full px-4 py-2 text-cream ${tagPositions[i]}`}
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
