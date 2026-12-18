import React from 'react';
import { useMagneticCursor } from '../../hooks/useMagneticCursor';

export const TacticalCursor: React.FC = () => {
  const { dotRef, reticleRef, isHovered, isPressed } = useMagneticCursor();

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden lg:block overflow-hidden">
      {/* Instant 2px Radiant Cyan Center Dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#00F5D4] shadow-[0_0_8px_#00F5D4]"
      />

      {/* Spring-Lagged 36px Hound Crimson Reticle */}
      <div
        ref={reticleRef}
        className="fixed left-0 top-0 flex items-center justify-center"
      >
        <div
          className={`relative flex items-center justify-center rounded-full border transition-all duration-200 ${
            isPressed
              ? 'h-7 w-7 border-[#00F5D4] bg-[#00F5D4]/15 scale-90'
              : isHovered
                ? 'h-12 w-12 border-[#FF1E27] bg-[#FF1E27]/10 shadow-[0_0_16px_rgba(255,30,39,0.5)]'
                : 'h-9 w-9 border-[#FF1E27]/65'
          }`}
        >
          {/* Crosshair Ticks */}
          <span className="absolute -top-1 h-1.5 w-[1px] bg-[#FF1E27]" />
          <span className="absolute -bottom-1 h-1.5 w-[1px] bg-[#FF1E27]" />
          <span className="absolute -left-1 h-[1px] w-1.5 bg-[#FF1E27]" />
          <span className="absolute -right-1 h-[1px] w-1.5 bg-[#FF1E27]" />
        </div>
      </div>
    </div>
  );
};
