import React from 'react';
import { X, Download, MessageSquare, FileText, Cpu, ExternalLink } from 'lucide-react';
import aimhoundLogoSrc from '../../logos/Aimhound_logo.png';
import { NAV_SCROLL_TARGETS } from '../../config/constants';
import type { NavSectionId } from '../../types/telemetry.types';
import { tacticalSound } from '../../utils/soundEffects';

interface TacticalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigatePct: (pct: number) => void;
  onOpenContactModal: () => void;
}

export const TacticalDrawer: React.FC<TacticalDrawerProps> = ({
  isOpen,
  onClose,
  onNavigatePct,
  onOpenContactModal,
}) => {
  if (!isOpen) return null;

  const navItems: { id: NavSectionId; title: string; subtitle: string }[] = [
    {
      id: 'HERO',
      title: '01 // HERO STAGE (0–20%)',
      subtitle: '3D Weapon Arsenal & Platform Overview',
    },
    {
      id: 'DETAILS',
      title: '02 // DETAILS & CV VISION (21–40%)',
      subtitle: 'Raw vs AimHound CV Telemetry Dock',
    },
    {
      id: 'ABOUT',
      title: '03 // ABOUT AIMHOUND (41–60%)',
      subtitle: 'Interactive Exploded Rifle Feature Labels',
    },
    {
      id: 'TUTOR',
      title: '04 // HOUND TUTOR AI (61–80%)',
      subtitle: 'Neural Telemetry Coach & Live Diagnostics',
    },
    {
      id: 'PRICING',
      title: '05 // PRICING TIERS (81–100%)',
      subtitle: 'Scout Free .EXE & Radiant Team Plans',
    },
  ];

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/75 backdrop-blur-md">
      <div className="relative flex h-full w-full max-w-md flex-col justify-between border-l border-white/15 bg-[#090A0F]/95 p-7 text-white shadow-2xl overflow-y-auto">
        {/* Top Drawer Header */}
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <img src={aimhoundLogoSrc} alt="AIMHOUND" className="h-8 w-8 object-contain" />
              <div>
                <div className="font-display text-sm font-bold tracking-[0.2em]">
                  TACTICAL COMMAND
                </div>
                <div className="font-mono-tech text-[10px] text-[#00F5D4]">
                  BUILD v2.4.0 // VANGUARD-SAFE
                </div>
              </div>
            </div>

            <button
              type="button"
              data-magnetic
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded border border-white/15 bg-white/5 text-gray-300 hover:border-[#FF1E27] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Chronological Section Jump Links */}
          <div className="mt-5 space-y-2">
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-gray-500">
              CHRONOLOGICAL STAGE NAVIGATION
            </div>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                data-magnetic
                onClick={() => {
                  tacticalSound.playUiSelect();
                  onNavigatePct(NAV_SCROLL_TARGETS[item.id]);
                  onClose();
                }}
                className="group flex w-full items-center justify-between rounded border border-white/10 bg-[#12151E]/80 p-3 text-left transition hover:border-[#FF1E27] hover:bg-[#FF1E27]/10"
              >
                <div>
                  <div className="font-display text-xs sm:text-sm font-bold tracking-wider text-white group-hover:text-[#FF1E27]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-gray-400">{item.subtitle}</div>
                </div>
                <ExternalLink className="h-4 w-4 text-gray-500 group-hover:text-[#FF1E27]" />
              </button>
            ))}
          </div>

          {/* Quick-Access Telemetry Links */}
          <div className="mt-5 space-y-2.5">
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-gray-500">
              QUICK DEPLOYMENT
            </div>

            <a
              href="/downloads/AIMHOUND_Scout_Setup_x64.exe"
              download="AIMHOUND_Scout_Setup_x64.exe"
              data-magnetic
              onClick={() => tacticalSound.playUiSelect()}
              className="chamfer-btn-crimson flex w-full items-center justify-center gap-2.5 border border-[#FF1E27] py-3 font-display text-xs font-bold tracking-wider text-white"
            >
              <Download className="h-4 w-4" />
              <span>DOWNLOAD DIRECT WINDOWS .EXE (v2.4)</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                data-magnetic
                onClick={() => {
                  onClose();
                  onOpenContactModal();
                }}
                className="flex items-center justify-center gap-2 rounded border border-white/15 bg-white/5 py-2.5 font-mono-tech text-xs text-gray-200 hover:border-[#00F5D4] hover:text-[#00F5D4]"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>CONTACT US</span>
              </button>

              <button
                type="button"
                data-magnetic
                onClick={() => {
                  onNavigatePct(NAV_SCROLL_TARGETS.TUTOR);
                  onClose();
                }}
                className="flex items-center justify-center gap-2 rounded border border-white/15 bg-white/5 py-2.5 font-mono-tech text-xs text-gray-200 hover:border-[#FFB800] hover:text-[#FFB800]"
              >
                <Cpu className="h-3.5 w-3.5" />
                <span>HOUND TUTOR AI</span>
              </button>
            </div>
          </div>
        </div>

        {/* Patch Notes Footer */}
        <div className="mt-4 rounded border border-white/10 bg-[#12151E]/60 p-3.5">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] font-bold text-[#FF1E27]">
            <FileText className="h-3.5 w-3.5" />
            <span>PATCH NOTES v2.4.0</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-gray-400">
            Added YOLOv11s live object detection scenes and expandable rifle software
            capability labels.
          </p>
        </div>
      </div>
    </div>
  );
};
