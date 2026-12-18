import React from 'react';
import { computeSectionTransition } from '../../utils/mathInterpolation';

interface HeroOverlayProps {
  scrollPct: number;
}

export const HeroOverlay: React.FC<HeroOverlayProps> = ({ scrollPct }) => {
  // Visible in Screen 1 (HERO: 0% - 20%)
  const { opacity, translateY, isVisible } = computeSectionTransition(
    scrollPct,
    0,
    20,
    3
  );

  if (!isVisible) return null;

  return (
    <section
      aria-label="AimHound Hero Overview"
      className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-end px-6 pb-6 sm:px-12 sm:pb-8 lg:px-14 lg:pb-9"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
      }}
    >
      <div className="mx-auto flex w-full max-w-[1640px] flex-col items-start justify-between gap-4 md:flex-row md:items-end lg:gap-8">
        {/* Bottom-Left Bold Statement Block */}
        <div className="pointer-events-auto shrink-0">
          <h2 className="font-display text-3xl font-bold leading-[0.94] tracking-[0.03em] text-white sm:text-4xl lg:text-[46px] xl:text-[52px]">
            <span className="block">NO EXCUSES.</span>
            <span className="mt-1 block">
              ONLY <span className="text-[#FF1E27]">EXECUTIONS.</span>
            </span>
          </h2>

          {/* Four Diagonal White Hash Ticks + Horizontal Rule */}
          <div className="mt-2.5 flex items-center gap-3">
            <span className="font-mono-tech text-xs font-bold tracking-[0.15em] text-white/90">
              ////
            </span>
            <div className="h-[1px] w-32 sm:w-36 bg-gradient-to-r from-white/35 to-transparent" />
          </div>
        </div>

        {/* Bottom-Right Expanded Platform Description Block */}
        <div className="pointer-events-auto flex max-w-full items-stretch gap-4 md:mr-10 lg:mr-14 xl:mr-16">
          {/* Vertical Accent Divider */}
          <div className="w-[2px] shrink-0 self-stretch bg-gradient-to-b from-[#FF1E27] via-white/55 to-white/15" />

          <div className="flex max-w-[440px] xl:max-w-[520px] flex-col justify-between rounded-r-md bg-[#090A0F]/65 px-3.5 py-2.5 backdrop-blur-sm border border-l-0 border-white/[0.07]">
            <p className="font-sans text-[12px] sm:text-[13px] xl:text-[13.5px] font-normal leading-[1.58] tracking-[0.015em] text-gray-200/95">
              <span className="font-display font-bold tracking-[0.06em] text-white">
                AimHound
              </span>{' '}
              is an end-to-end esports analysis platform built to help competitive
              players understand their gameplay beyond the scoreboard. By bringing
              together match insights, performance analytics, tactical breakdowns,
              and AI-assisted training tools, AimHound helps players identify
              weaknesses, track improvement, and make smarter decisions in every
              round. Turn gameplay data into actionable insights and build a more
              consistent competitive edge.
            </p>

            {/* Four Diagonal Crimson Hash Ticks + Horizontal Rule */}
            <div className="mt-2.5 flex items-center gap-3">
              <span className="font-mono-tech text-[11px] font-bold tracking-[0.15em] text-[#FF1E27]">
                ////
              </span>
              <span className="font-mono-tech text-[9px] tracking-[0.2em] text-gray-400 uppercase">
                MATCH ANALYTICS • TACTICAL AI • PROGRESSION
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-white/25 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
