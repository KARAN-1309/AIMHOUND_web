import React from 'react';
import type { WeaponId } from '../../types/weapon.types';
import { WEAPON_REGISTRY } from '../../data/weaponWheelData';

interface PreAimBullseyePreviewProps {
  activeWeapon: WeaponId;
}

export const PreAimBullseyePreview: React.FC<PreAimBullseyePreviewProps> = ({
  activeWeapon,
}) => {
  const weaponMeta = WEAPON_REGISTRY[activeWeapon] ?? WEAPON_REGISTRY.VANDAL;

  return (
    <div className="mt-2.5 rounded border border-[#00F5D4]/35 bg-[#090A0F]/85 p-3">
      <div className="flex items-center justify-between gap-3">
        {/* Mini 2D Pre-Aim Bullseye Reticle */}
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#12151E]">
          <div className="h-9 w-9 rounded-full border border-[#00F5D4]/45" />
          <div className="absolute h-4 w-4 rounded-full border border-[#FF1E27]" />
          <div className="absolute h-1.5 w-1.5 rounded-full bg-[#00F5D4] -translate-y-1 translate-x-0.5 shadow-[0_0_8px_#00F5D4]" />
          <div className="absolute h-[1px] w-full bg-white/10" />
          <div className="absolute h-full w-[1px] bg-white/10" />
        </div>

        {/* Telemetry Readout */}
        <div className="grid flex-1 grid-cols-2 gap-1.5 font-mono-tech text-[10px]">
          <div className="rounded bg-white/[0.04] px-2 py-1">
            <div className="text-gray-400">CATEGORY</div>
            <div className="font-bold text-[#00F5D4]">{weaponMeta.category}</div>
          </div>
          <div className="rounded bg-white/[0.04] px-2 py-1">
            <div className="text-gray-400">WEAPON</div>
            <div className="font-bold text-white">{weaponMeta.label}</div>
          </div>
          <div className="rounded bg-white/[0.04] px-2 py-1">
            <div className="text-gray-400">FIRE RATE</div>
            <div className="font-bold text-gray-200">{weaponMeta.fireRate}</div>
          </div>
          <div className="rounded bg-white/[0.04] px-2 py-1">
            <div className="text-gray-400">1ST SHOT SPREAD</div>
            <div className="font-bold text-[#FFB800]">{weaponMeta.firstShotSpread}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
