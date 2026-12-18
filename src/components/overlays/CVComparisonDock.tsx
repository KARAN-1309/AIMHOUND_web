import React from 'react';
import { ChevronUp } from 'lucide-react';
import type { CVComparisonScene } from '../../types/telemetry.types';

interface CVComparisonDockProps {
  scene: CVComparisonScene;
}

interface ViewportArtworkProps {
  scene: CVComparisonScene;
  isCVMode: boolean;
}

const TacticalGameplayViewport: React.FC<ViewportArtworkProps> = ({
  scene,
  isCVMode,
}) => {
  const imageSrc = isCVMode ? scene.cvImageSrc : scene.rawImageSrc;

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-white/15 bg-[#0e1118]">
      {/* Actual Gameplay / CV Detection Screenshot */}
      <img
        key={imageSrc}
        src={imageSrc}
        alt={`${scene.title} - ${isCVMode ? 'AimHound CV Vision' : 'Raw Gameplay'}`}
        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.015]"
        loading="eager"
      />

      {/* Top-Left HUD Badge ("RAW GAMEPLAY" vs "AIMHOUND CV VISION") */}
      <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 flex items-center gap-2">
        <div
          className={`px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.14em] backdrop-blur-md ${
            isCVMode
              ? 'border border-[#FF1E27]/60 bg-[#1a0c10]/90 text-[#FF1E27] shadow-[0_0_12px_rgba(255,30,39,0.35)]'
              : 'border border-white/20 bg-[#090A0F]/85 text-white'
          }`}
        >
          {isCVMode ? 'AIMHOUND CV VISION' : 'RAW GAMEPLAY'}
        </div>
      </div>

      {/* Bottom-Right Map & Utility Telemetry Tag */}
      <div className="pointer-events-none absolute bottom-2 right-2.5 z-10 rounded border border-white/15 bg-[#090A0F]/85 px-2 py-0.5 font-mono-tech text-[9px] tracking-wider text-gray-200 backdrop-blur-sm">
        {isCVMode ? scene.metrics.utilityClass : scene.mapName}
      </div>
    </div>
  );
};

export const CVComparisonDock: React.FC<CVComparisonDockProps> = ({ scene }) => {
  return (
    <div className="relative mx-auto w-full max-w-[1040px]">
      {/* Top Center Metallic Tab Chevron */}
      <div className="mx-auto -mb-[1px] flex h-5 w-14 items-center justify-center rounded-t border-x border-t border-white/25 bg-[#141821]">
        <ChevronUp className="h-3.5 w-3.5 text-white/80" />
      </div>

      {/* Main Chamfered Dual-Viewport Metallic Frame */}
      <div className="chamfer-box relative border border-white/25 bg-gradient-to-b from-[#1c212d]/95 to-[#0c0e14]/95 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-md">
        {/* Scene Subtitle Header Bar */}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-1 pb-1.5">
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-[10px] font-bold text-[#FF1E27]">
              [{scene.indexLabel}]
            </span>
            <span className="font-display text-xs font-bold tracking-wider text-white">
              {scene.title}
            </span>
          </div>
          <span className="font-mono-tech text-[10px] text-gray-400">
            {scene.subtitle}
          </span>
        </div>

        {/* Dual 16:9 Viewports Side-by-Side */}
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
          <TacticalGameplayViewport scene={scene} isCVMode={false} />
          <TacticalGameplayViewport scene={scene} isCVMode={true} />
        </div>
      </div>
    </div>
  );
};
