import React, { Suspense, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import type { SoftwareFeatureHotspotId, WeaponId } from '../../types/weapon.types';
import { StudioEnvironment } from '../webgl/StudioEnvironment';
import { AutoExplodeGun } from '../webgl/AutoExplodeGun';

interface WebGLWeaponStageProps {
  activeWeapon: WeaponId;
  scrollPct: number;
  activeHotspot: SoftwareFeatureHotspotId | null;
  hoveredHotspot: SoftwareFeatureHotspotId | null;
}

type GlitchPhase = 0 | 1 | 2 | 3 | 4;

export const WebGLWeaponStage: React.FC<WebGLWeaponStageProps> = ({
  activeWeapon,
  scrollPct,
  activeHotspot,
  hoveredHotspot,
}) => {
  const prevWeaponRef = useRef<WeaponId>(activeWeapon);
  const [glitchPhase, setGlitchPhase] = useState<GlitchPhase>(0);

  // Trigger brief 4-phase digital glitch (0-420ms) ONLY when the selected weapon changes
  useEffect(() => {
    if (prevWeaponRef.current === activeWeapon) {
      return;
    }
    prevWeaponRef.current = activeWeapon;

    // Respect prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setGlitchPhase(0);
      return;
    }

    // Phase 1 (0-90ms): Crimson/Cyan surge + opacity flicker
    setGlitchPhase(1);

    // Phase 2 (90-210ms): Strong horizontal slice displacement + RGB chromatic split
    const t1 = window.setTimeout(() => setGlitchPhase(2), 90);
    // Phase 3 (210-330ms): Weapon transition & digital displacement settle
    const t2 = window.setTimeout(() => setGlitchPhase(3), 210);
    // Phase 4 (330-430ms): Stabilization
    const t3 = window.setTimeout(() => setGlitchPhase(4), 330);
    // Complete (430ms): Clean resting state
    const t4 = window.setTimeout(() => setGlitchPhase(0), 430);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [activeWeapon]);

  const glitchClass =
    glitchPhase === 1
      ? 'weapon-glitch-phase-1'
      : glitchPhase === 2
        ? 'weapon-glitch-phase-2'
        : glitchPhase === 3
          ? 'weapon-glitch-phase-3'
          : glitchPhase === 4
            ? 'weapon-glitch-phase-4'
            : '';

  // Subtle controlled red & neutral edge backlight behind the rifle in Hero (0-20%) & About (41-60%)
  const isHeroOrAbout = scrollPct <= 21 || (scrollPct >= 40 && scrollPct <= 61);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {/* Subtle weapon silhouette separation glow */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: isHeroOrAbout ? 0.9 : 0.55,
          background:
            'radial-gradient(ellipse 36% 22% at 50% 45%, rgba(255, 30, 39, 0.11) 0%, rgba(226, 234, 255, 0.05) 45%, transparent 78%)',
        }}
      />

      {/* Isolated Glitch Wrapper around 3D Weapon Canvas so scroll transforms inside Three.js never conflict */}
      <div className={`relative h-full w-full transition-none ${glitchClass}`}>
        <Canvas
          shadows
          dpr={[1, 2]}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.32,
          }}
          camera={{
            position: [0, 0.06, 3.85],
            fov: 35,
            near: 0.1,
            far: 50,
          }}
        >
          <Suspense fallback={null}>
            <StudioEnvironment scrollPct={scrollPct} />
            <AutoExplodeGun
              activeWeapon={activeWeapon}
              scrollPct={scrollPct}
              activeHotspot={activeHotspot}
              hoveredHotspot={hoveredHotspot}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Multi-Slice Digital Glitch Overlay over the Weapon Region (Active during Phases 1-3) */}
      {glitchPhase >= 1 && glitchPhase <= 3 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="glitch-scanline-overlay relative h-[44vh] w-[68vw] max-w-[940px] rounded border border-[#FF1E27]/40 shadow-[0_0_40px_rgba(255,30,39,0.25)]">
            {/* Corner Targeting Brackets */}
            <div className="absolute -left-1 -top-1 h-4 w-4 border-l-2 border-t-2 border-[#FF1E27]" />
            <div className="absolute -right-1 -top-1 h-4 w-4 border-r-2 border-t-2 border-[#00F5D4]" />
            <div className="absolute -bottom-1 -left-1 h-4 w-4 border-b-2 border-l-2 border-[#00F5D4]" />
            <div className="absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-[#FF1E27]" />

            {/* Horizontal Digital Glitch Slice Bars across the Gun */}
            <div
              className="absolute left-[4%] top-[24%] h-3 w-[88%] bg-gradient-to-r from-transparent via-[#FF1E27]/35 to-transparent"
              style={{
                transform:
                  glitchPhase === 2 ? 'translateX(-18px) skewX(-12deg)' : 'translateX(10px)',
              }}
            />
            <div
              className="absolute left-[10%] top-[48%] h-4 w-[80%] bg-gradient-to-r from-transparent via-[#00F5D4]/30 to-transparent"
              style={{
                transform:
                  glitchPhase === 2 ? 'translateX(22px) skewX(10deg)' : 'translateX(-12px)',
              }}
            />
            <div
              className="absolute left-[6%] top-[68%] h-2 w-[86%] bg-gradient-to-r from-transparent via-[#FF1E27]/45 to-transparent"
              style={{
                transform:
                  glitchPhase === 2 ? 'translateX(-14px)' : 'translateX(8px)',
              }}
            />

            {/* Top-Right Digital Weapon Sync Telemetry Tag */}
            <div className="absolute right-3 top-2 flex items-center gap-2 rounded bg-[#090A0F]/85 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold tracking-[0.22em] text-[#FF1E27] uppercase border border-[#FF1E27]/40">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00F5D4] animate-ping" />
              <span>ARSENAL.SYNC // {activeWeapon}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
