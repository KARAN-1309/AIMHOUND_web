import type { NavSectionId, ScrollActId } from '../types/telemetry.types';
import type { WeaponId } from '../types/weapon.types';

/** Reduced by ~21% from 4.25 so the full weapon fits comfortably inside all viewports */
export const TARGET_WORLD_WEAPON_LENGTH = 3.36;

/** Standardized scroll stage height (550vh = 110vh per 20% section for smooth, balanced scroll sensitivity) */
export const SCROLL_STAGE_HEIGHT_VH = 550;

export const WEAPON_MODEL_PATHS: Record<WeaponId, string> = {
  VANDAL: '/models/valorant_weapon_vandal_rifle.glb',
  PHANTOM: '/models/valorant_weapon_phantom_rifle.glb',
  SPECTRE: '/models/valorant_weapon_spectre_submachinegun.glb',
  WARDEN: '/models/valorant_weapon_warden_rifle.glb',
  OPERATOR: '/models/valorant_weapon_warden_rifle.glb',
};

export const PRELOADER_BOOT_LOGS: string[] = [
  'INITIALIZING AIMHOUND TELEMETRY KERNEL v2.4...',
  'LOADING 3D WEAPON ARSENAL (VANDAL / PHANTOM / SPECTRE / WARDEN / OPERATOR)...',
  'CALIBRATING YOLOv11s COMPUTER VISION PIPELINE...',
  'MAPPING INTERACTIVE RIFLE SOFTWARE CAPABILITY NODES...',
  'SYNCHRONIZING 144FPS STAGE TIMELINE — READY FOR EXECUTION.',
];

/**
 * Chronological Section Scroll Targets:
 * - HERO:           0% - 20%  (target 0%)
 * - DETAILS:       21% - 40%  (target 30%)
 * - ABOUT:         41% - 60%  (target 50%)
 * - HOUND TUTOR:   61% - 80%  (target 70%)
 * - PRICING:       81% - 100% (target 90%)
 */
export const NAV_SCROLL_TARGETS: Record<NavSectionId, number> = {
  HERO: 0,
  DETAILS: 30,
  ABOUT: 50,
  TUTOR: 70,
  PRICING: 90,
  CONTACT: 96,
};

export function resolveScrollAct(pct: number): ScrollActId {
  if (pct <= 20) return 'HERO';
  if (pct <= 40) return 'DETAILS';
  if (pct <= 60) return 'ABOUT';
  if (pct <= 80) return 'TUTOR';
  return 'PRICING';
}

export function resolveActiveNav(pct: number): NavSectionId {
  if (pct <= 20) return 'HERO';
  if (pct <= 40) return 'DETAILS';
  if (pct <= 60) return 'ABOUT';
  if (pct <= 80) return 'TUTOR';
  return 'PRICING';
}
