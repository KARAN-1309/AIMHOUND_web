import React from 'react';
import {
  BarChart2,
  TrendingUp,
  Crosshair,
  Cpu,
  Target,
  Activity,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';
import type { SoftwareFeatureHotspotId } from '../../types/weapon.types';
import {
  RIFLE_SOFTWARE_FEATURES,
  type RifleSoftwareFeatureHotspot,
} from '../../data/weaponAnatomyData';
import { computeSectionTransition } from '../../utils/mathInterpolation';
import { tacticalSound } from '../../utils/soundEffects';

interface ExplodedCalloutAnchorsProps {
  scrollPct: number;
  activeHotspot: SoftwareFeatureHotspotId | null;
  hoveredHotspot: SoftwareFeatureHotspotId | null;
  onSelectHotspot: (id: SoftwareFeatureHotspotId | null) => void;
  onHoverHotspot: (id: SoftwareFeatureHotspotId | null) => void;
}

export const ExplodedCalloutAnchors: React.FC<ExplodedCalloutAnchorsProps> = ({
  scrollPct,
  activeHotspot,
  hoveredHotspot,
  onSelectHotspot,
  onHoverHotspot,
}) => {
  // Visible in Screen 3 (ABOUT: 41% - 60%)
  const { opacity, isVisible } = computeSectionTransition(scrollPct, 41, 60, 3);
  if (!isVisible) return null;

  const currentExpanded = hoveredHotspot ?? activeHotspot;

  const renderIcon = (
    iconType: RifleSoftwareFeatureHotspot['iconType'],
    isExpanded: boolean
  ) => {
    const colorClass = isExpanded ? 'text-[#FF1E27]' : 'text-gray-400';
    switch (iconType) {
      case 'analytics':
        return <BarChart2 className={`h-3.5 w-3.5 ${colorClass}`} />;
      case 'progression':
        return <TrendingUp className={`h-3.5 w-3.5 ${colorClass}`} />;
      case 'tactical':
        return <Crosshair className={`h-3.5 w-3.5 ${colorClass}`} />;
      case 'ai':
        return <Cpu className={`h-3.5 w-3.5 ${colorClass}`} />;
      case 'training':
        return <Target className={`h-3.5 w-3.5 ${colorClass}`} />;
      case 'consistency':
        return <Activity className={`h-3.5 w-3.5 ${colorClass}`} />;
    }
  };

  // Anchor coordinates for leader line endpoints connecting rifle hotspot pins to expandable labels
  const cardLeaderTargets: Record<
    SoftwareFeatureHotspotId,
    { xPct: number; yPct: number }
  > = {
    BARREL: { xPct: 26, yPct: 30 },
    IRON_SIGHT: { xPct: 49, yPct: 20 },
    UPPER_RECEIVER: { xPct: 74, yPct: 23 },
    STOCK: { xPct: 80, yPct: 47 },
    PISTOL_GRIP: { xPct: 73, yPct: 78 },
    MAGAZINE: { xPct: 31, yPct: 78 },
  };

  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 hidden lg:block"
      style={{ opacity }}
    >
      {/* SVG Callout Leader Lines Connecting Rifle Components to Expandable Labels */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {RIFLE_SOFTWARE_FEATURES.map((item) => {
          const isExpanded = currentExpanded === item.id;
          const target = cardLeaderTargets[item.id];
          return (
            <g key={`line-${item.id}`}>
              <line
                x1={`${item.hotspotPosition.leftPct}%`}
                y1={`${item.hotspotPosition.topPct}%`}
                x2={`${target.xPct}%`}
                y2={`${target.yPct}%`}
                stroke={
                  isExpanded
                    ? 'rgba(255, 30, 39, 0.9)'
                    : 'rgba(255, 255, 255, 0.22)'
                }
                strokeWidth={isExpanded ? '1.8' : '1'}
                strokeDasharray={isExpanded ? undefined : '3 5'}
                className="transition-all duration-300"
              />
              <circle
                cx={`${target.xPct}%`}
                cy={`${target.yPct}%`}
                r={isExpanded ? 3.5 : 2}
                fill={isExpanded ? '#FF1E27' : 'rgba(255,255,255,0.4)'}
              />
            </g>
          );
        })}
      </svg>

      {/* Interactive Hotspot Pins Directly on the 6 Rifle Parts */}
      {RIFLE_SOFTWARE_FEATURES.map((item, idx) => {
        const isExpanded = currentExpanded === item.id;
        return (
          <button
            key={`pin-${item.id}`}
            type="button"
            aria-label={`Expand ${item.shortLabel}: ${item.featureTitle}`}
            aria-expanded={isExpanded}
            style={{
              left: `${item.hotspotPosition.leftPct}%`,
              top: `${item.hotspotPosition.topPct}%`,
            }}
            onMouseEnter={() => {
              tacticalSound.playHoverTick();
              onHoverHotspot(item.id);
            }}
            onMouseLeave={() => onHoverHotspot(null)}
            onFocus={() => onHoverHotspot(item.id)}
            onBlur={() => onHoverHotspot(null)}
            onClick={() => {
              tacticalSound.playUiSelect();
              onSelectHotspot(activeHotspot === item.id ? null : item.id);
            }}
            className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group flex items-center justify-center rounded-full transition-all duration-300 ${
              isExpanded ? 'h-8 w-8 z-30' : 'h-6 w-6 z-20 opacity-85 hover:opacity-100'
            }`}
          >
            <span
              className={`absolute inset-0 rounded-full transition-all duration-300 ${
                isExpanded
                  ? 'border border-[#FF1E27] bg-[#FF1E27]/25 shadow-[0_0_16px_#FF1E27] animate-ping'
                  : 'border border-white/40 bg-[#090A0F]/80 group-hover:border-[#FF1E27]'
              }`}
              style={{ animationDuration: '2.2s' }}
            />
            <span
              className={`relative flex h-5 w-5 items-center justify-center rounded-full border font-mono-tech text-[9px] font-bold transition-all duration-300 ${
                isExpanded
                  ? 'border-[#FF1E27] bg-[#FF1E27] text-white shadow-[0_0_12px_#FF1E27]'
                  : 'border-white/50 bg-[#090A0F] text-gray-200 group-hover:border-white'
              }`}
            >
              {idx + 1}
            </span>
          </button>
        );
      })}

      {/* 6 In-Place Expandable Gun-Part Labels Around the Exploded Rifle */}
      {RIFLE_SOFTWARE_FEATURES.map((card, idx) => {
        const isExpanded = currentExpanded === card.id;

        return (
          <div
            key={card.id}
            role="button"
            tabIndex={0}
            aria-expanded={isExpanded}
            data-magnetic
            onMouseEnter={() => {
              tacticalSound.playHoverTick();
              onHoverHotspot(card.id);
            }}
            onMouseLeave={() => onHoverHotspot(null)}
            onFocus={() => onHoverHotspot(card.id)}
            onBlur={() => onHoverHotspot(null)}
            onClick={() => {
              tacticalSound.playUiSelect();
              onSelectHotspot(activeHotspot === card.id ? null : card.id);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                tacticalSound.playUiSelect();
                onSelectHotspot(activeHotspot === card.id ? null : card.id);
              }
            }}
            className={`pointer-events-auto absolute ${card.cardPositionClass} cursor-pointer rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isExpanded
                ? 'glass-card-active z-40 w-[305px] xl:w-[335px] scale-[1.02] border-[#FF1E27]/85 p-4 shadow-[0_14px_38px_rgba(0,0,0,0.88),0_0_25px_rgba(255,30,39,0.28)]'
                : 'glass-card z-20 w-[220px] xl:w-[242px] p-3 opacity-85 hover:opacity-100 hover:border-white/40'
            }`}
          >
            {/* Label Header: Gun Part Tag + Expand Indicator */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full font-mono-tech text-[8px] font-bold ${
                    isExpanded
                      ? 'bg-[#FF1E27] text-white'
                      : 'border border-white/25 bg-white/5 text-gray-300'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="font-mono-tech text-[9px] font-bold tracking-[0.16em] text-[#FF1E27] uppercase">
                  {card.shortLabel}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {renderIcon(card.iconType, isExpanded)}
                <ChevronDown
                  className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-300 ${
                    isExpanded ? 'rotate-180 text-[#FF1E27]' : ''
                  }`}
                />
              </div>
            </div>

            {/* Software Capability Title */}
            <h4 className="mt-1.5 font-display text-xs xl:text-sm font-bold tracking-[0.08em] text-white">
              {card.featureTitle}
            </h4>

            {/* Smoothly Expandable Details Body (Description + Supporting Capability Pills) */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isExpanded
                  ? 'mt-2.5 max-h-[260px] opacity-100 border-t border-white/10 pt-2.5'
                  : 'mt-0 max-h-0 opacity-0 pt-0'
              }`}
            >
              <p className="font-sans text-[11px] xl:text-xs leading-[1.55] text-gray-200/95">
                {card.description}
              </p>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {card.supportingLabels.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1 rounded border border-[#FF1E27]/45 bg-[#FF1E27]/15 px-2 py-0.5 font-mono-tech text-[9px] font-medium text-white"
                  >
                    <CheckCircle2 className="h-2.5 w-2.5 text-[#FF1E27]" />
                    <span>{pill}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Subtle collapsed hint when not expanded */}
            {!isExpanded && (
              <div className="mt-1 flex items-center justify-between font-mono-tech text-[8px] tracking-widest text-gray-400/80 uppercase">
                <span>{card.supportingLabels[0]}</span>
                <span className="text-[#FF1E27]/80">+ DETAILS</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
