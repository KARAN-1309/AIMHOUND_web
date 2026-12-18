import React from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import type { CVComparisonScene } from '../../types/telemetry.types';
import { tacticalSound } from '../../utils/soundEffects';

interface CVSceneCarouselProps {
  scenes: CVComparisonScene[];
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
}

export const CVSceneCarousel: React.FC<CVSceneCarouselProps> = ({
  scenes,
  activeIndex,
  onSelectIndex,
}) => {
  const handlePrev = () => {
    tacticalSound.playUiSelect();
    onSelectIndex((activeIndex - 1 + scenes.length) % scenes.length);
  };

  const handleNext = () => {
    tacticalSound.playUiSelect();
    onSelectIndex((activeIndex + 1) % scenes.length);
  };

  return (
    <div className="mt-2.5 flex flex-col items-center">
      {/* Thumbnail Strip + Prev/Next Arrows */}
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          data-magnetic
          onClick={handlePrev}
          aria-label="Previous CV Scene"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-white/15 bg-black/50 text-white/75 transition hover:border-[#FF1E27] hover:text-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {scenes.map((sc, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={sc.id}
                type="button"
                data-magnetic
                onClick={() => {
                  tacticalSound.playUiSelect();
                  onSelectIndex(idx);
                }}
                className={`group relative h-11 w-18 sm:h-12 sm:w-22 overflow-hidden rounded-sm border transition-all duration-300 ${
                  isActive
                    ? 'border-[#FF1E27] scale-105 shadow-[0_0_16px_rgba(255,30,39,0.55)]'
                    : 'border-white/20 opacity-65 hover:opacity-100 hover:border-white/45'
                }`}
              >
                {/* Actual Screenshot Thumbnail */}
                <img
                  src={sc.cvImageSrc}
                  alt={sc.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />

                {/* Dark Vignette Overlay for Readable Scene Index & Map Label */}
                <div className=" inset-0 absolute bg-gradient-to-t from-black/85 via-black/25 to-black/50 p-1 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[8px] font-bold text-white/95">
                      {sc.indexLabel}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-[#FF1E27] shadow-[0_0_6px_#FF1E27]' : 'bg-white/40'
                      }`}
                    />
                  </div>

                  <div className="truncate font-display text-[7px] font-bold tracking-wider text-white/95">
                    {sc.mapName.split('//')[0]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          data-magnetic
          onClick={handleNext}
          aria-label="Next CV Scene"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-white/15 bg-black/50 text-white/75 transition hover:border-[#FF1E27] hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Pagination Dots + Bottom Chevron */}
      <div className="mt-2 flex flex-col items-center gap-1">
        <div className="flex items-center gap-2">
          {scenes.map((sc, idx) => (
            <button
              key={`dot-${sc.id}`}
              type="button"
              aria-label={`Select scene ${sc.indexLabel}`}
              onClick={() => onSelectIndex(idx)}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                idx === activeIndex
                  ? 'bg-[#FF1E27] scale-125 shadow-[0_0_8px_#FF1E27]'
                  : 'bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-white/50" />
      </div>
    </div>
  );
};
