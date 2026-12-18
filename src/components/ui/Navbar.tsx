import React, { useEffect, useRef, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import aimhoundLogoSrc from '../../logos/Aimhound_logo.png';
import type { NavSectionId } from '../../types/telemetry.types';
import { NAV_SCROLL_TARGETS } from '../../config/constants';
import { tacticalSound } from '../../utils/soundEffects';

interface NavbarProps {
  activeNav: NavSectionId;
  scrollPct: number;
  onNavigatePct: (pct: number) => void;
  onOpenDrawer: () => void;
  onOpenContactModal: () => void;
}

/**
 * Strict Chronological Order matching the 5 scroll bands (0-20, 21-40, 41-60, 61-80, 81-100) + Contact
 */
const NAV_LINKS: { id: NavSectionId; label: string; rangeLabel: string }[] = [
  { id: 'HERO', label: 'HERO', rangeLabel: '00–20%' },
  { id: 'DETAILS', label: 'DETAILS', rangeLabel: '21–40%' },
  { id: 'ABOUT', label: 'ABOUT', rangeLabel: '41–60%' },
  { id: 'TUTOR', label: 'HOUND TUTOR AI', rangeLabel: '61–80%' },
  { id: 'PRICING', label: 'PRICING', rangeLabel: '81–100%' },
  { id: 'CONTACT', label: 'CONTACT US', rangeLabel: 'DIRECT' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeNav,
  scrollPct,
  onNavigatePct,
  onOpenDrawer,
  onOpenContactModal,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isManuallyPinned, setIsManuallyPinned] = useState(false);
  const [autoExpandedByScrollUp, setAutoExpandedByScrollUp] = useState(true);

  const lastScrollPctRef = useRef<number>(scrollPct);
  const collapseTimeoutRef = useRef<number | null>(null);

  // Auto-collapse when scrolling down past 4%, auto-expand when back at top (<3%) or scrolling up
  useEffect(() => {
    const delta = scrollPct - lastScrollPctRef.current;
    lastScrollPctRef.current = scrollPct;

    if (scrollPct < 3) {
      setAutoExpandedByScrollUp(true);
      return;
    }

    if (delta > 0.35 && scrollPct >= 3) {
      // Scrolling down -> auto-collapse (unless hovered)
      setAutoExpandedByScrollUp(false);
      setIsManuallyPinned(false);
    } else if (delta < -1.1) {
      // Scrolling up -> briefly auto-expand
      setAutoExpandedByScrollUp(true);
    }
  }, [scrollPct]);

  const handleMouseEnter = () => {
    if (collapseTimeoutRef.current !== null) {
      window.clearTimeout(collapseTimeoutRef.current);
      collapseTimeoutRef.current = null;
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    collapseTimeoutRef.current = window.setTimeout(() => {
      setIsHovered(false);
      if (scrollPct >= 3) {
        setIsManuallyPinned(false);
      }
    }, 420);
  };

  const isExpanded = isHovered || isManuallyPinned || autoExpandedByScrollUp;
  const activeLinkMeta =
    NAV_LINKS.find((l) => l.id === activeNav) ?? NAV_LINKS[0];

  const handleSelectNav = (linkId: NavSectionId) => {
    tacticalSound.playUiSelect();
    if (linkId === 'CONTACT') {
      onOpenContactModal();
    } else {
      onNavigatePct(NAV_SCROLL_TARGETS[linkId]);
    }
    setIsManuallyPinned(false);
    setIsHovered(false);
  };

  return (
    <header
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="fixed inset-x-0 top-0 z-30 px-4 pt-3.5 sm:px-8 sm:pt-4 select-none pointer-events-none"
    >
      <div className="mx-auto flex max-w-[1680px] items-center justify-between">
        {/* Top-Left Brand Identity */}
        <button
          type="button"
          data-magnetic
          onClick={() => {
            tacticalSound.playUiSelect();
            onNavigatePct(0);
          }}
          className="pointer-events-auto group flex items-center gap-2.5 rounded-full border border-white/10 bg-[#090A0F]/80 px-3.5 py-1.5 backdrop-blur-md transition hover:border-[#FF1E27]/50"
        >
          <img
            src={aimhoundLogoSrc}
            alt="AIMHOUND"
            className="h-7 w-7 sm:h-8 sm:w-8 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-sm sm:text-base font-bold tracking-[0.22em] text-white">
            AIMHOUND
          </span>
        </button>

        {/* Auto-Collapsible & Expandable Hamburger Navigation Pill */}
        <div className="pointer-events-auto relative flex items-center">
          <div
            className={`flex items-center overflow-hidden rounded-full border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] backdrop-blur-xl ${
              isExpanded
                ? 'border-white/20 bg-[#090A0F]/92 px-3 py-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.75)]'
                : 'border-white/15 bg-[#090A0F]/85 px-2.5 py-1 shadow-[0_6px_20px_rgba(0,0,0,0.55)] hover:border-[#FF1E27]/50'
            }`}
          >
            {/* Desktop Chronological Links (Smoothly expands/collapses horizontally) */}
            <nav
              aria-label="Primary Chronological Navigation"
              className={`hidden md:flex items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isExpanded
                  ? 'max-w-[920px] opacity-100 mr-2 gap-5 lg:gap-7 px-2'
                  : 'max-w-0 opacity-0 mr-0 gap-0 px-0 pointer-events-none'
              }`}
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeNav === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    data-magnetic
                    onClick={() => handleSelectNav(link.id)}
                    className="relative whitespace-nowrap py-1.5 text-center transition-colors duration-200"
                  >
                    <span
                      className={`font-display text-[11px] lg:text-xs tracking-[0.15em] transition-colors duration-200 ${
                        isActive
                          ? 'font-bold text-[#FF1E27]'
                          : 'font-medium text-gray-300/85 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </span>

                    {/* Glowing Crimson Active Underline Bar */}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#FF1E27] shadow-[0_0_10px_#FF1E27]" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Collapsed Active Section Badge (Shown when navbar is auto-collapsed) */}
            <button
              type="button"
              onClick={() => setIsManuallyPinned(true)}
              className={`flex items-center gap-2 overflow-hidden transition-all duration-300 ${
                isExpanded
                  ? 'md:max-w-0 md:opacity-0 md:px-0 mr-2'
                  : 'max-w-[220px] opacity-100 px-2.5 py-0.5 mr-1'
              }`}
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#FF1E27] shadow-[0_0_8px_#FF1E27]" />
              <span className="whitespace-nowrap font-display text-[11px] font-bold tracking-[0.16em] text-white">
                {activeLinkMeta.label}
              </span>
              <span className="hidden sm:inline-block font-mono-tech text-[9px] text-gray-400">
                {Math.round(scrollPct)}%
              </span>
            </button>

            {/* Hamburger Expand / Collapse Toggle Button */}
            <button
              type="button"
              data-magnetic
              aria-expanded={isExpanded}
              aria-label={
                isExpanded ? 'Collapse navigation menu' : 'Expand navigation menu'
              }
              onClick={() => {
                tacticalSound.playUiSelect();
                setIsManuallyPinned((prev) => !prev);
                setAutoExpandedByScrollUp((prev) => !prev);
              }}
              className="group flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition hover:border-[#FF1E27] hover:bg-[#FF1E27]/15"
            >
              <div className="flex w-4 flex-col items-center justify-center gap-1">
                <span
                  className={`h-[1.5px] w-full bg-white transition-all duration-300 ${
                    isExpanded ? 'translate-y-[5.5px] rotate-45 bg-[#FF1E27]' : ''
                  }`}
                />
                <span
                  className={`h-[1.5px] w-full bg-white transition-all duration-300 ${
                    isExpanded ? 'opacity-0 scale-x-0' : ''
                  }`}
                />
                <span
                  className={`h-[1.5px] w-full bg-white transition-all duration-300 ${
                    isExpanded ? '-translate-y-[5.5px] -rotate-45 bg-[#FF1E27]' : ''
                  }`}
                />
              </div>
            </button>

            {/* Tactical Command Drawer Trigger Button */}
            <button
              type="button"
              data-magnetic
              aria-label="Open Tactical Command Drawer"
              title="Tactical Command Drawer"
              onClick={() => {
                tacticalSound.playUiSelect();
                onOpenDrawer();
              }}
              className="ml-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-gray-300 transition hover:border-[#00F5D4]/60 hover:text-[#00F5D4]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile / Tablet Expandable Dropdown Menu (<768px) */}
          <div
            className={`absolute right-0 top-12 w-60 origin-top-right rounded-xl border border-white/20 bg-[#090A0F]/95 p-2.5 shadow-2xl backdrop-blur-xl transition-all duration-300 md:hidden ${
              isExpanded
                ? 'scale-100 opacity-100 pointer-events-auto'
                : 'scale-95 opacity-0 pointer-events-none'
            }`}
          >
            <div className="mb-1.5 px-2 font-mono-tech text-[9px] tracking-[0.2em] text-gray-400 uppercase">
              CHRONOLOGICAL SECTIONS
            </div>
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeNav === link.id;
                return (
                  <button
                    key={`mob-${link.id}`}
                    type="button"
                    onClick={() => handleSelectNav(link.id)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-left transition ${
                      isActive
                        ? 'border border-[#FF1E27]/50 bg-[#FF1E27]/15 text-white'
                        : 'text-gray-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="font-display text-xs font-bold tracking-[0.14em]">
                      {link.label}
                    </span>
                    <span className="font-mono-tech text-[9px] text-gray-400">
                      {link.rangeLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
