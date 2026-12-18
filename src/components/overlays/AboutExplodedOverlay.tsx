import React from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import type { SoftwareFeatureHotspotId } from '../../types/weapon.types';
import { RIFLE_SOFTWARE_FEATURES } from '../../data/weaponAnatomyData';
import { computeSectionTransition } from '../../utils/mathInterpolation';
import { tacticalSound } from '../../utils/soundEffects';

interface AboutExplodedOverlayProps {
  scrollPct: number;
  activeHotspot: SoftwareFeatureHotspotId | null;
  hoveredHotspot: SoftwareFeatureHotspotId | null;
  onSelectHotspot: (id: SoftwareFeatureHotspotId | null) => void;
  onHoverHotspot: (id: SoftwareFeatureHotspotId | null) => void;
}

export const AboutExplodedOverlay: React.FC<AboutExplodedOverlayProps> = ({
  scrollPct,
  activeHotspot,
  hoveredHotspot,
  onSelectHotspot,
  onHoverHotspot,
}) => {
  // Visible in Screen 3 (ABOUT: 41% - 60%)
  const { opacity, translateY, isVisible } = computeSectionTransition(
    scrollPct,
    41,
    60,
    3
  );

  if (!isVisible) return null;

  const currentExpanded = hoveredHotspot ?? activeHotspot;

  return (
    <section
      aria-label="About AimHound Interactive Rifle Component Labels"
      className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between px-6 pt-16 pb-6 sm:px-12 lg:px-14"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
      }}
    >
      {/* Minimal Top-Left Section Title Banner (No fixed hover-changing card on the left) */}
      <div className="mx-auto w-full max-w-[1640px]">
        <div className="ml-0 sm:ml-20 lg:ml-24 max-w-md">
          <div className="font-mono-tech text-[9px] tracking-[0.22em] text-[#FF1E27] uppercase">
            //// 03 // INTERACTIVE RIFLE ARCHITECTURE
          </div>
          <h2 className="mt-0.5 font-display text-2xl sm:text-3xl font-bold tracking-[0.04em] text-white">
            ABOUT <span className="text-[#FF1E27]">AIMHOUND</span>
          </h2>
          <p className="mt-1 text-[11px] sm:text-xs text-gray-400">
            Hover or click any gun-part label to expand its AimHound capability breakdown.
          </p>
        </div>
      </div>

      {/* Tablet / Mobile Expandable Gun-Part Labels Accordion (<1024px) */}
      <div className="pointer-events-auto mx-auto w-full max-w-xl space-y-2 overflow-y-auto max-h-[58vh] pr-1 lg:hidden">
        {RIFLE_SOFTWARE_FEATURES.map((card, idx) => {
          const isExpanded = currentExpanded === card.id;
          return (
            <div
              key={`mob-card-${card.id}`}
              role="button"
              tabIndex={0}
              aria-expanded={isExpanded}
              onClick={() => {
                tacticalSound.playUiSelect();
                onSelectHotspot(activeHotspot === card.id ? null : card.id);
              }}
              onMouseEnter={() => onHoverHotspot(card.id)}
              onMouseLeave={() => onHoverHotspot(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectHotspot(activeHotspot === card.id ? null : card.id);
                }
              }}
              className={`rounded-xl p-3 transition-all duration-300 ${
                isExpanded
                  ? 'glass-card-active border-[#FF1E27]/80'
                  : 'glass-card hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-[9px] font-bold text-[#FF1E27]">
                    0{idx + 1} // {card.shortLabel}
                  </span>
                  <span className="font-display text-xs font-bold tracking-wider text-white">
                    {card.featureTitle}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${
                    isExpanded ? 'rotate-180 text-[#FF1E27]' : ''
                  }`}
                />
              </div>

              {isExpanded && (
                <div className="mt-2 border-t border-white/10 pt-2">
                  <p className="text-xs leading-relaxed text-gray-200">
                    {card.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {card.supportingLabels.map((pill) => (
                      <span
                        key={pill}
                        className="inline-flex items-center gap-1 rounded border border-[#FF1E27]/45 bg-[#FF1E27]/15 px-2 py-0.5 font-mono-tech text-[9px] text-white"
                      >
                        <CheckCircle2 className="h-2.5 w-2.5 text-[#FF1E27]" />
                        <span>{pill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom-Right Decorative 4-Point Star Sparkle */}
      <div className="pointer-events-none fixed bottom-6 right-7 text-white/35">
        <svg width="32" height="32" viewBox="0 0 36 36" fill="currentColor">
          <path d="M18 0 C19.5 12.5 23.5 16.5 36 18 C23.5 19.5 19.5 23.5 18 36 C16.5 23.5 12.5 19.5 0 18 C12.5 16.5 16.5 12.5 18 0 Z" />
        </svg>
      </div>
    </section>
  );
};
