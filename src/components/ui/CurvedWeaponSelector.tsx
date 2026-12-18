import React, { useEffect, useRef, useState } from 'react';
import type { WeaponId } from '../../types/weapon.types';
import {
  getDialTripletForWeapon,
  WEAPON_REGISTRY,
  WEAPON_WHEEL_ITEMS,
} from '../../data/weaponWheelData';
import { WeaponSilhouetteIcon } from './WeaponSilhouetteIcon';
import { tacticalSound } from '../../utils/soundEffects';

interface CurvedWeaponSelectorProps {
  active: WeaponId;
  onSelect: (w: WeaponId) => void;
}

export const CurvedWeaponSelector: React.FC<CurvedWeaponSelectorProps> = ({
  active,
  onSelect,
}) => {
  const triplet = getDialTripletForWeapon(active);
  const [dialRotationDeg, setDialRotationDeg] = useState<number>(0);
  const [isRotating, setIsRotating] = useState<boolean>(false);
  const prevActiveRef = useRef<WeaponId>(active);

  useEffect(() => {
    if (prevActiveRef.current === active) return;
    const prevTriplet = getDialTripletForWeapon(prevActiveRef.current);
    const direction = active === prevTriplet.top.id ? -1 : 1;
    prevActiveRef.current = active;

    setDialRotationDeg((deg) => deg + direction * 36);
    setIsRotating(true);
    const timer = window.setTimeout(() => setIsRotating(false), 380);
    return () => window.clearTimeout(timer);
  }, [active]);

  const handleSelectWeapon = (targetId: WeaponId) => {
    if (targetId === active) return;
    tacticalSound.playWeaponSwitch();
    onSelect(targetId);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      handleSelectWeapon(triplet.top.id);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      handleSelectWeapon(triplet.bottom.id);
    }
  };

  const visibleSlots = [
    {
      slot: 'TOP' as const,
      weapon: triplet.top,
      isActive: false,
      xOffset: 24,
      yClass: 'top-4',
    },
    {
      slot: 'CENTER' as const,
      weapon: triplet.center,
      isActive: true,
      xOffset: 50,
      yClass: 'top-1/2 -translate-y-1/2',
    },
    {
      slot: 'BOTTOM' as const,
      weapon: triplet.bottom,
      isActive: false,
      xOffset: 24,
      yClass: 'bottom-4',
    },
  ];

  const activeIdx = WEAPON_WHEEL_ITEMS.findIndex((w) => w.id === active);

  return (
    <>
      {/* Desktop & Laptop Left-Side Dynamic Three-Weapon Curved Dial (Cycles all 5 weapons: Phantom, Vandal, Spectre, Warden, Operator) */}
      <nav
        aria-label="Weapon Selector Dial (3 visible options, 5 total weapons)"
        onKeyDown={handleKeyDown}
        className="fixed left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 hidden sm:flex items-center select-none"
      >
        {/* 5-Dot Arsenal Cycle Indicator on Far Left */}
        <div className="mr-1.5 flex flex-col items-center gap-2">
          {WEAPON_WHEEL_ITEMS.map((item, idx) => {
            const isCurrent = item.id === active;
            return (
              <button
                key={`dot-${item.id}`}
                type="button"
                title={`Switch to ${item.label} (${idx + 1}/5)`}
                aria-label={`Switch to ${item.label}`}
                onClick={() => handleSelectWeapon(item.id)}
                className={`pointer-events-auto rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'h-4 w-1.5 bg-[#FF1E27] shadow-[0_0_8px_#FF1E27]'
                    : 'h-1.5 w-1.5 bg-white/30 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>

        {/* Curved Quadratic Bezier Arc + Interactive Top/Bottom Step Controls */}
        <div className="relative flex flex-col items-center">
          <button
            type="button"
            aria-label={`Rotate dial up to ${triplet.top.label}`}
            onClick={() => handleSelectWeapon(triplet.top.id)}
            className="pointer-events-auto mb-1 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-[#090A0F]/80 text-white/75 transition-colors hover:border-[#FF1E27] hover:text-white"
          >
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 fill-current">
              <polygon points="6,2 11,9 1,9" />
            </svg>
          </button>

          <svg
            width="82"
            height="280"
            viewBox="0 0 82 280"
            className="overflow-visible pointer-events-none max-h-[38vh]"
          >
            <defs>
              <linearGradient id="arc-grad-3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.45)" />
                <stop offset="50%" stopColor="#FF1E27" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.45)" />
              </linearGradient>
            </defs>

            {/* Primary Bezier Dial Track */}
            <path
              d="M 10 14 Q 76 140 10 266"
              fill="none"
              stroke="url(#arc-grad-3)"
              strokeWidth="1.6"
            />

            {/* Secondary Telemetry Tick Arc that rotates with weapon switches */}
            <g
              style={{
                transformOrigin: '10px 140px',
                transform: `rotate(${(dialRotationDeg % 360) * 0.14}deg)`,
                transition: 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <path
                d="M 4 36 Q 62 140 4 244"
                fill="none"
                stroke="rgba(255, 30, 39, 0.35)"
                strokeWidth="1.2"
                strokeDasharray="4 8"
              />
            </g>
          </svg>

          <button
            type="button"
            aria-label={`Rotate dial down to ${triplet.bottom.label}`}
            onClick={() => handleSelectWeapon(triplet.bottom.id)}
            className="pointer-events-auto mt-1 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-[#090A0F]/80 text-white/75 transition-colors hover:border-[#FF1E27] hover:text-white"
          >
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 fill-current">
              <polygon points="1,3 11,3 6,10" />
            </svg>
          </button>
        </div>

        {/* 3 Visible Weapon Slots Along the Arc (Top Neighbor, Active Center, Bottom Neighbor) */}
        <div
          role="radiogroup"
          aria-label="Tactical Weapon Selection"
          className="relative h-[268px] max-h-[38vh] w-[176px] -ml-14"
        >
          {visibleSlots.map(({ slot, weapon, isActive, xOffset, yClass }) => (
            <button
              key={slot}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={`${weapon.label} (${slot === 'CENTER' ? 'Selected' : slot === 'TOP' ? 'Previous option' : 'Next option'})`}
              data-magnetic
              onClick={() => handleSelectWeapon(weapon.id)}
              style={{
                transform: `translate3d(${xOffset}px, ${slot === 'CENTER' ? '-50%' : '0'}, 0) scale(${
                  isActive ? 1.05 : 0.92
                })`,
                transition:
                  'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease',
              }}
              className={`group pointer-events-auto absolute left-0 ${
                slot === 'TOP' ? 'top-2' : slot === 'BOTTOM' ? 'bottom-2' : 'top-1/2'
              } flex items-center gap-3.5 text-left focus:outline-none`}
            >
              {/* Circular Node Indicator on Bezier Arc */}
              <span
                className={`relative flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isActive
                    ? 'border-[#FF1E27] bg-white shadow-[0_0_16px_#FF1E27] scale-125'
                    : 'border-white/50 bg-[#090A0F] group-hover:border-white'
                }`}
              >
                {isActive && (
                  <span className="absolute -inset-1.5 rounded-full border border-[#FF1E27]/65 animate-ping" />
                )}
              </span>

              {/* Weapon Silhouette + Label + Active Crimson Hash Marks */}
              <div
                className={`flex flex-col items-start transition-all duration-300 ${
                  isRotating ? 'opacity-90' : 'opacity-100'
                }`}
              >
                <WeaponSilhouetteIcon weaponId={weapon.id} isActive={isActive} />
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span
                    className={`font-display text-[11px] tracking-[0.16em] transition-colors ${
                      isActive
                        ? 'font-bold text-white'
                        : 'font-semibold text-gray-400/75 group-hover:text-gray-200'
                    }`}
                  >
                    {weapon.label}
                  </span>
                  {isActive && (
                    <span className="font-mono-tech text-[8px] text-[#FF1E27]">
                      0{activeIdx + 1}/05
                    </span>
                  )}
                </div>
                {isActive ? (
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="font-mono-tech text-[9px] font-bold tracking-[0.18em] text-[#FF1E27]">
                      ////
                    </span>
                    <span className="font-mono-tech text-[8px] tracking-widest text-gray-400 uppercase">
                      {WEAPON_REGISTRY[weapon.id].category}
                    </span>
                  </div>
                ) : (
                  <span className="sr-only">{yClass}</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Compact 3-Weapon Selector Bar (<640px) */}
      <nav
        aria-label="Mobile Weapon Selector (3 visible options)"
        className="fixed left-1/2 top-[68px] z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-[#090A0F]/85 px-2.5 py-1.5 backdrop-blur-md sm:hidden"
      >
        {[triplet.top, triplet.center, triplet.bottom].map((w) => {
          const isActive = w.id === active;
          return (
            <button
              key={`${w.id}-${isActive ? 'active' : 'neighbor'}`}
              type="button"
              onClick={() => handleSelectWeapon(w.id)}
              className={`rounded-full px-3 py-1 font-display text-[10px] tracking-[0.16em] transition-all duration-300 ${
                isActive
                  ? 'border border-[#FF1E27]/60 bg-[#FF1E27]/20 font-bold text-white shadow-[0_0_12px_rgba(255,30,39,0.35)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {w.label}
            </button>
          );
        })}
      </nav>
    </>
  );
};
