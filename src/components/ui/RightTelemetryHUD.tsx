import React from 'react';
import type { ScrollTelemetryState } from '../../types/telemetry.types';

interface RightTelemetryHUDProps {
  telemetry: ScrollTelemetryState;
}

export const RightTelemetryHUD: React.FC<RightTelemetryHUDProps> = ({ telemetry }) => {
  const formattedPct = String(Math.round(telemetry.scrollPct)).padStart(2, '0');
  const formattedFrame = String(telemetry.frameIndex).padStart(3, '0');
  const formattedYaw = `${telemetry.yawDegrees.toFixed(1)}°`;

  return (
    <aside className="pointer-events-none fixed right-6 sm:right-9 top-[29%] -translate-y-1/2 z-30 hidden md:flex items-stretch select-none">
      {/* Vertical 2px Hound Crimson Accent Line on Left Edge */}
      <div className="w-[2px] bg-gradient-to-b from-[#FF1E27] via-[#FF1E27]/80 to-[#FF1E27]/20 shadow-[0_0_10px_#FF1E27]" />

      <div className="pl-3.5 w-[124px] flex flex-col gap-3">
        {/* Metric 1: ROTATION / YAW */}
        <div className="border-b border-white/15 pb-2.5">
          <div className="font-display text-[9px] font-semibold tracking-[0.14em] text-gray-400">
            ROTATION / YAW
          </div>
          <div className="mt-0.5 font-mono-tech text-sm font-bold tracking-wider text-white">
            {formattedYaw}
          </div>
        </div>

        {/* Metric 2: FRAME */}
        <div className="border-b border-white/15 pb-2.5">
          <div className="font-display text-[9px] font-semibold tracking-[0.14em] text-gray-400">
            FRAME
          </div>
          <div className="mt-0.5 font-mono-tech text-sm font-bold tracking-wider text-white">
            {formattedFrame}
          </div>
        </div>

        {/* Metric 3: SCROLL PROGRESS + Bar */}
        <div>
          <div className="font-display text-[9px] font-semibold tracking-[0.14em] text-gray-400">
            SCROLL PROGRESS
          </div>
          <div className="mt-0.5 font-mono-tech text-sm font-bold tracking-wider text-white">
            {formattedPct}%
          </div>

          {/* Horizontal Progress Bar Track */}
          <div className="mt-2 h-1.5 w-full border border-white/25 bg-black/50 p-[1px]">
            <div
              className="h-full bg-[#FF1E27] shadow-[0_0_8px_#FF1E27] transition-all duration-150"
              style={{ width: `${Math.max(4, telemetry.scrollPct)}%` }}
            />
          </div>
        </div>
      </div>
    </aside>
  );
};
