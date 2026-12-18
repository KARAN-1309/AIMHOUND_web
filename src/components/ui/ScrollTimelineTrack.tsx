import React from 'react';

interface ScrollTimelineTrackProps {
  scrollPct: number;
  onNavigatePct: (pct: number) => void;
}

const TRACK_STOPS = [
  { pct: 0, label: 'Hero Section (0–20%)' },
  { pct: 30, label: 'Details & CV Section (21–40%)' },
  { pct: 50, label: 'About Software Explorer (41–60%)' },
  { pct: 70, label: 'Hound Tutor AI (61–80%)' },
  { pct: 90, label: 'Pricing Tiers (81–100%)' },
];

export const ScrollTimelineTrack: React.FC<ScrollTimelineTrackProps> = ({
  scrollPct,
  onNavigatePct,
}) => {
  return (
    <div className="fixed bottom-12 right-6 sm:right-8 z-30 hidden md:flex flex-col items-center select-none">
      {/* Top Glowing Crimson Origin Node */}
      <button
        type="button"
        data-magnetic
        onClick={() => onNavigatePct(0)}
        aria-label="Scroll to Hero Section (0%)"
        className="relative flex h-3 w-3 items-center justify-center rounded-full border border-[#FF1E27] bg-[#FF1E27] shadow-[0_0_12px_#FF1E27]"
      >
        <span className="h-1 w-1 rounded-full bg-white" />
      </button>

      {/* Vertical Spine Line with Interactive Tick Stops */}
      <div className="relative my-1 flex h-36 w-[1px] flex-col items-center justify-between bg-white/30 py-3.5">
        {TRACK_STOPS.slice(1).map((stop) => {
          const isPassed = scrollPct >= stop.pct - 9;
          return (
            <button
              key={stop.pct}
              type="button"
              data-magnetic
              onClick={() => onNavigatePct(stop.pct)}
              aria-label={`Scroll to ${stop.label}`}
              title={stop.label}
              className={`h-2 w-2 rounded-full transition-all duration-200 ${
                isPassed
                  ? 'bg-[#FF1E27] scale-125 shadow-[0_0_8px_#FF1E27]'
                  : 'bg-white/60 hover:bg-white'
              }`}
            />
          );
        })}
      </div>

      {/* Vertical Rotated "SCROLL" Label */}
      <div
        className="mt-3 font-display text-[9px] font-semibold tracking-[0.26em] text-gray-400"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        SCROLL
      </div>
    </div>
  );
};
