import React from 'react';
import type { WeaponId } from '../../types/weapon.types';

interface WeaponSilhouetteIconProps {
  weaponId: WeaponId;
  isActive: boolean;
}

export const WeaponSilhouetteIcon: React.FC<WeaponSilhouetteIconProps> = ({
  weaponId,
  isActive,
}) => {
  const fillClass = isActive
    ? 'text-[#FF1E27] drop-shadow-[0_0_8px_rgba(255,30,39,0.55)]'
    : 'text-gray-400/70 group-hover:text-gray-200';

  switch (weaponId) {
    case 'PHANTOM':
      return (
        <svg
          viewBox="0 0 120 34"
          className={`h-5 w-20 transition-colors duration-300 ${fillClass}`}
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Suppressor + Receiver + Curved Mag + Tactical Stock */}
          <path d="M2 14 h26 v-2 h18 l4 -3 h36 l4 2 h26 v9 l-6 4 h-16 l-4 -5 h-12 l-5 11 h-7 l2 -11 h-11 l-6 13 h-9 l4 -13 h-18 v-2 h-26 z" />
        </svg>
      );
    case 'VANDAL':
      return (
        <svg
          viewBox="0 0 120 36"
          className={`h-6 w-24 transition-colors duration-300 ${fillClass}`}
          fill="currentColor"
          aria-hidden="true"
        >
          {/* AK/Vandal Muzzle + Gas Block + Receiver + Iconic Curved Mag + Heavy Stock */}
          <path d="M4 14 h18 l3 -2 h14 l4 -3 h38 l5 2 h28 v11 l-8 4 h-15 l-5 -6 h-11 l-5 12 h-8 l3 -12 h-10 l-8 15 h-10 l6 -15 h-19 v-3 h-18 z" />
        </svg>
      );
    case 'SPECTRE':
      return (
        <svg
          viewBox="0 0 110 34"
          className={`h-5 w-18 transition-colors duration-300 ${fillClass}`}
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Compact Suppressed SMG Silhouette */}
          <path d="M8 14 h24 v-2 h14 l3 -3 h26 l4 3 h20 v5 h-14 v4 h-8 l-4 10 h-7 l2 -10 h-10 l-4 12 h-7 l2 -12 h-17 v-2 h-24 z" />
        </svg>
      );
    case 'WARDEN':
      return (
        <svg
          viewBox="0 0 124 34"
          className={`h-5 w-22 transition-colors duration-300 ${fillClass}`}
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Designated Marksman Rifle + Scope + Box Mag */}
          <path d="M2 15 h32 v-2 h16 l3 -2 h10 v-4 h18 v4 h12 l4 2 h23 v9 l-7 3 h-16 l-4 -4 h-12 l-4 10 h-7 l2 -10 h-12 v9 h-10 v-9 h-16 v-2 h-32 z" />
        </svg>
      );
    case 'OPERATOR':
      return (
        <svg
          viewBox="0 0 132 34"
          className={`h-5 w-24 transition-colors duration-300 ${fillClass}`}
          fill="currentColor"
          aria-hidden="true"
        >
          {/* Long Barrel Sniper + Dual-Zoom Scope + Chassis Stock */}
          <path d="M1 15 h42 v-2 h12 v-6 h26 v2 h-4 v4 h16 l5 2 h28 v9 l-8 3 h-17 l-4 -5 h-12 l-4 10 h-7 l2 -10 h-14 v7 h-9 v-7 h-12 v-2 h-42 z" />
        </svg>
      );
  }
};
