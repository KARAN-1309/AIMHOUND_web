import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { CV_COMPARISON_SCENES } from '../../data/cvComparisonScenes';
import { CVComparisonDock } from './CVComparisonDock';
import { CVSceneCarousel } from './CVSceneCarousel';
import { computeSectionTransition } from '../../utils/mathInterpolation';
import { tacticalSound } from '../../utils/soundEffects';

interface DetailsCVOverlayProps {
  scrollPct: number;
}

export const DetailsCVOverlay: React.FC<DetailsCVOverlayProps> = ({ scrollPct }) => {
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);

  // Visible in Screen 2 (DETAILS: 21% - 40%)
  const { opacity, translateY, isVisible } = computeSectionTransition(
    scrollPct,
    21,
    40,
    3
  );

  if (!isVisible) return null;

  const currentScene = CV_COMPARISON_SCENES[activeSceneIdx];

  return (
    <section
      aria-label="AimHound Computer Vision Telemetry"
      className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between px-6 pt-16 pb-4 sm:px-12 sm:pt-20 lg:px-14"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
      }}
    >
      {/* Upper-Right Editorial & Download Block (Positioned beside the 3/4 angled 3D weapon) */}
      <div className="mx-auto flex w-full max-w-[1440px] justify-end">
        <div className="pointer-events-auto mt-1 w-full max-w-[430px] lg:mr-24">
          {/* Top Crimson Accent Bar */}
          <div className="mb-2.5 h-[3px] w-16 bg-[#FF1E27] shadow-[0_0_12px_#FF1E27]" />

          <h2 className="font-display text-2xl sm:text-3xl lg:text-[38px] font-bold leading-[0.96] tracking-[0.03em] text-white">
            SEE WHAT
            <br />
            HUMAN EYES <span className="text-[#FF1E27]">MISS.</span>
          </h2>

          <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-gray-300/90 font-normal">
            Toggle between raw gameplay and our AIMHOUND CV vision using YOLO11s telemetry
            lens over peeking agents, deployed utility, and active spike states.
          </p>

          {/* Glowing Crimson Chamfered Download Button */}
          <div className="mt-3.5 flex items-center gap-4">
            <a
              href="/downloads/AIMHOUND_Scout_Setup_x64.exe"
              download="AIMHOUND_Scout_Setup_x64.exe"
              data-magnetic
              onClick={() => tacticalSound.playUiSelect()}
              className="chamfer-btn-crimson inline-flex items-center gap-3 border border-[#FF1E27] px-6 py-2 text-sm font-semibold text-white transition-all duration-300"
            >
              <Download className="h-4 w-4 text-white" />
              <span>Download</span>
            </a>

            <div className="hidden sm:flex flex-col font-mono-tech text-[10px] text-gray-400">
              <span>LATENCY: {currentScene.metrics.inferenceMs}ms</span>
              <span className="text-[#00F5D4]">Δy: {currentScene.metrics.preAimDeltaY}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Dual-Viewport Comparison Dock & Scene Thumbnail Carousel */}
      <div className="pointer-events-auto relative mx-auto w-full max-w-[1440px]">
        <CVComparisonDock scene={currentScene} />
        <CVSceneCarousel
          scenes={CV_COMPARISON_SCENES}
          activeIndex={activeSceneIdx}
          onSelectIndex={setActiveSceneIdx}
        />

        {/* Bottom-Left "02" & Bottom-Right "AIMHOUND ////" HUD Markers */}
        <div className="pointer-events-none mt-1 flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <span className="font-mono-tech text-xs font-semibold text-white/80">02</span>
            <div className="h-[1px] w-16 bg-white/25" />
          </div>
          <div className="font-display text-[11px] font-bold tracking-[0.18em] text-white/80">
            AIMHOUND <span className="text-[#FF1E27]">////</span>
          </div>
        </div>
      </div>
    </section>
  );
};
