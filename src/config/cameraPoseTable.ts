import type { WeaponPoseKeyframe } from '../types/weapon.types';

/**
 * Master 00% -> 100% Scroll Camera & Weapon Choreography Table.
 * Aligned strictly to the 5 chronological 20% scroll bands:
 * - HERO:          0% - 20%
 * - DETAILS:      21% - 40%
 * - ABOUT:        41% - 60%
 * - HOUND TUTOR:  61% - 80%
 * - PRICING:      81% - 100%
 */
export const WEAPON_POSE_KEYFRAMES: WeaponPoseKeyframe[] = [
  // Act I: HERO (00% - 20%) — Centered horizontal side profile
  {
    scrollPct: 0,
    position: [0.06, -0.02, 0.0],
    rotation: [0.0, 0.0, 0.0],
    scaleMultiplier: 0.92,
    explodeProgress: 0.0,
    yawDegrees: 0.0,
  },
  {
    scrollPct: 18,
    position: [0.06, -0.01, 0.0],
    rotation: [0.02, 0.05, -0.01],
    scaleMultiplier: 0.92,
    explodeProgress: 0.0,
    yawDegrees: 2.8,
  },

  // Act II: DETAILS & CV DOCK (21% - 40%) — 3/4 dynamic angle above comparison dock
  {
    scrollPct: 24,
    position: [-0.42, 0.34, 0.14],
    rotation: [0.15, 0.44, -0.11],
    scaleMultiplier: 0.92,
    explodeProgress: 0.0,
    yawDegrees: 38.4,
  },
  {
    scrollPct: 38,
    position: [-0.38, 0.32, 0.14],
    rotation: [0.14, 0.42, -0.1],
    scaleMultiplier: 0.92,
    explodeProgress: 0.0,
    yawDegrees: 36.0,
  },

  // Act III: ABOUT SOFTWARE FEATURE EXPLORER (41% - 60%) — Centered exploded view surrounded by expandable part labels
  {
    scrollPct: 44,
    position: [0.02, 0.03, 0.12],
    rotation: [0.16, -0.26, 0.06],
    scaleMultiplier: 0.88,
    explodeProgress: 0.6,
    yawDegrees: -21.5,
  },
  {
    scrollPct: 58,
    position: [0.02, 0.03, 0.12],
    rotation: [0.16, -0.24, 0.05],
    scaleMultiplier: 0.88,
    explodeProgress: 0.6,
    yawDegrees: -19.8,
  },

  // Act IV: HOUND TUTOR AI (61% - 80%) — Reassembled background silhouette
  {
    scrollPct: 64,
    position: [0.0, 0.24, -0.62],
    rotation: [0.42, 0.16, -0.05],
    scaleMultiplier: 0.76,
    explodeProgress: 0.0,
    yawDegrees: 90.0,
  },
  {
    scrollPct: 78,
    position: [0.0, 0.22, -0.62],
    rotation: [0.38, 0.12, -0.04],
    scaleMultiplier: 0.76,
    explodeProgress: 0.0,
    yawDegrees: 84.0,
  },

  // Act V: PRICING & DEPLOYMENT (81% - 100%) — Clean resting backdrop
  {
    scrollPct: 84,
    position: [0.0, 0.16, -0.78],
    rotation: [0.08, 0.0, 0.0],
    scaleMultiplier: 0.72,
    explodeProgress: 0.0,
    yawDegrees: 180.0,
  },
  {
    scrollPct: 100,
    position: [0.0, 0.15, -0.82],
    rotation: [0.05, 0.0, 0.0],
    scaleMultiplier: 0.7,
    explodeProgress: 0.0,
    yawDegrees: 180.0,
  },
];
