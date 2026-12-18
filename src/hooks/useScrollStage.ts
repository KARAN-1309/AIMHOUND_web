import { useState, useCallback } from 'react';
import type { ScrollTelemetryState } from '../types/telemetry.types';
import { resolveActiveNav, resolveScrollAct } from '../config/constants';
import { WEAPON_POSE_KEYFRAMES } from '../config/cameraPoseTable';
import { evaluateWeaponPoseAtScroll } from '../utils/mathInterpolation';

export function useScrollStage() {
  const [telemetry, setTelemetry] = useState<ScrollTelemetryState>({
    scrollPct: 0,
    velocity: 0,
    frameIndex: 1,
    activeAct: 'HERO',
    activeNav: 'HERO',
    yawDegrees: 0.0,
    explodeProgress: 0.0,
  });

  const handleScrollUpdate = useCallback((pct: number, velocity: number) => {
    const pose = evaluateWeaponPoseAtScroll(pct, WEAPON_POSE_KEYFRAMES);
    const frameIndex = Math.max(1, Math.min(144, 1 + Math.round((pct / 100) * 143)));

    setTelemetry({
      scrollPct: pct,
      velocity,
      frameIndex,
      activeAct: resolveScrollAct(pct),
      activeNav: resolveActiveNav(pct),
      yawDegrees: pose.yawDegrees,
      explodeProgress: pose.explodeProgress,
    });
  }, []);

  return {
    telemetry,
    handleScrollUpdate,
  };
}
