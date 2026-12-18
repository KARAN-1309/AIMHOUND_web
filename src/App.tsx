import React, { useCallback, useRef, useState } from 'react';
import type { SoftwareFeatureHotspotId, WeaponId } from './types/weapon.types';
import { SCROLL_STAGE_HEIGHT_VH } from './config/constants';
import { DEFAULT_SOFTWARE_HOTSPOT_ID } from './data/weaponAnatomyData';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useScrollStage } from './hooks/useScrollStage';
import { useWeaponPreloader } from './hooks/useWeaponPreloader';
import { WolfPreloader } from './components/preloader/WolfPreloader';
import { BackgroundStage } from './components/stage/BackgroundStage';
import { WebGLWeaponStage } from './components/stage/WebGLWeaponStage';
import { ExplodedCalloutAnchors } from './components/webgl/ExplodedCalloutAnchors';
import { HeroOverlay } from './components/overlays/HeroOverlay';
import { DetailsCVOverlay } from './components/overlays/DetailsCVOverlay';
import { AboutExplodedOverlay } from './components/overlays/AboutExplodedOverlay';
import { HoundTutorOverlay } from './components/overlays/HoundTutorOverlay';
import { PricingContactOverlay } from './components/overlays/PricingContactOverlay';
import { Navbar } from './components/ui/Navbar';
import { CurvedWeaponSelector } from './components/ui/CurvedWeaponSelector';
import { RightTelemetryHUD } from './components/ui/RightTelemetryHUD';
import { ScrollTimelineTrack } from './components/ui/ScrollTimelineTrack';
import { TacticalDrawer } from './components/ui/TacticalDrawer';
import { ContactModal } from './components/ui/ContactModal';
import { TacticalCursor } from './components/ui/TacticalCursor';

export const App: React.FC = () => {
  // Preload all Valorant .glb weapon models in the background during Act 0
  useWeaponPreloader();

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeWeapon, setActiveWeapon] = useState<WeaponId>('VANDAL');

  // Default expanded gun-part label in About section (41-60%): MAGAZINE -> MATCH ANALYTICS
  const [activeHotspot, setActiveHotspot] =
    useState<SoftwareFeatureHotspotId | null>(DEFAULT_SOFTWARE_HOTSPOT_ID);
  const [hoveredHotspot, setHoveredHotspot] =
    useState<SoftwareFeatureHotspotId | null>(null);
  const hoverClearTimerRef = useRef<number | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const { telemetry, handleScrollUpdate } = useScrollStage();
  const { scrollToPct } = useSmoothScroll(preloaderDone, handleScrollUpdate);

  // Debounced hover handler so moving cursor between closely spaced gun-part labels never flickers
  const handleHoverHotspot = useCallback(
    (id: SoftwareFeatureHotspotId | null) => {
      if (hoverClearTimerRef.current !== null) {
        window.clearTimeout(hoverClearTimerRef.current);
        hoverClearTimerRef.current = null;
      }
      if (id !== null) {
        setHoveredHotspot(id);
      } else {
        hoverClearTimerRef.current = window.setTimeout(() => {
          setHoveredHotspot(null);
        }, 90);
      }
    },
    []
  );

  return (
    <div className="relative w-full overflow-x-hidden bg-[#090A0F] text-[#F4F6F8]">
      {/* Custom Magnetic Crosshair Cursor */}
      <TacticalCursor />

      {/* Act 0: Running Wolf Transparent WebM Preloader */}
      {!preloaderDone && (
        <WolfPreloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Standardized Scroll Driver Container (550vh tall for balanced 20%-per-section sensitivity) */}
      <div
        style={{ height: `${SCROLL_STAGE_HEIGHT_VH}vh`, minHeight: '100svh' }}
        className="relative w-full"
      >
        {/* LAYER 1 (z-0): Background Blueprint Grid, Atmospheric Particles, Scaled AIMHOUND Heading & Studio Floor */}
        <BackgroundStage scrollPct={telemetry.scrollPct} />

        {/* LAYER 2 (z-10): Transparent 3D WebGL Weapon Stage (Brightened Rifle + 4-Phase Glitch + 7-Zone Explosion) */}
        <WebGLWeaponStage
          activeWeapon={activeWeapon}
          scrollPct={telemetry.scrollPct}
          activeHotspot={activeHotspot}
          hoveredHotspot={hoveredHotspot}
        />

        {/* LAYER 3 (z-20): Scroll-Synced Foreground Section Overlays (0-20, 21-40, 41-60, 61-80, 81-100) */}
        <HeroOverlay scrollPct={telemetry.scrollPct} />

        <DetailsCVOverlay scrollPct={telemetry.scrollPct} />

        <AboutExplodedOverlay
          scrollPct={telemetry.scrollPct}
          activeHotspot={activeHotspot}
          hoveredHotspot={hoveredHotspot}
          onSelectHotspot={setActiveHotspot}
          onHoverHotspot={handleHoverHotspot}
        />

        <ExplodedCalloutAnchors
          scrollPct={telemetry.scrollPct}
          activeHotspot={activeHotspot}
          hoveredHotspot={hoveredHotspot}
          onSelectHotspot={setActiveHotspot}
          onHoverHotspot={handleHoverHotspot}
        />

        <HoundTutorOverlay scrollPct={telemetry.scrollPct} />

        <PricingContactOverlay
          scrollPct={telemetry.scrollPct}
          onOpenContactModal={() => setContactModalOpen(true)}
        />

        {/* LAYER 4 (z-30): Pinned Tactical HUD Chrome */}
        <Navbar
          activeNav={telemetry.activeNav}
          scrollPct={telemetry.scrollPct}
          onNavigatePct={scrollToPct}
          onOpenDrawer={() => setDrawerOpen(true)}
          onOpenContactModal={() => setContactModalOpen(true)}
        />

        <CurvedWeaponSelector
          active={activeWeapon}
          onSelect={setActiveWeapon}
        />

        <RightTelemetryHUD telemetry={telemetry} />

        <ScrollTimelineTrack
          scrollPct={telemetry.scrollPct}
          onNavigatePct={scrollToPct}
        />
      </div>

      {/* Overlays: Hamburger Quick-Access Drawer & Contact Modal */}
      <TacticalDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onNavigatePct={scrollToPct}
        onOpenContactModal={() => setContactModalOpen(true)}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </div>
  );
};

export default App;
