import type { WeaponId, WeaponWheelItem } from '../types/weapon.types';
import { WEAPON_MODEL_PATHS } from '../config/constants';

/**
 * Centralized 5-Weapon Registry & Dynamic 3-Weapon Dial Neighbor Mapping:
 * Full Arsenal Cycle: PHANTOM -> VANDAL -> SPECTRE -> WARDEN -> OPERATOR
 * - When PHANTOM is selected  -> Top: OPERATOR, Center: PHANTOM,  Bottom: VANDAL
 * - When VANDAL is selected   -> Top: PHANTOM,  Center: VANDAL,   Bottom: SPECTRE
 * - When SPECTRE is selected  -> Top: VANDAL,   Center: SPECTRE,  Bottom: WARDEN
 * - When WARDEN is selected   -> Top: SPECTRE,  Center: WARDEN,   Bottom: OPERATOR
 * - When OPERATOR is selected -> Top: WARDEN,   Center: OPERATOR, Bottom: PHANTOM
 */
export const WEAPON_REGISTRY: Record<WeaponId, WeaponWheelItem> = {
  PHANTOM: {
    id: 'PHANTOM',
    label: 'PHANTOM',
    category: 'SUPPRESSED RIFLE',
    modelPath: WEAPON_MODEL_PATHS.PHANTOM,
    neighbors: {
      top: 'OPERATOR',
      center: 'PHANTOM',
      bottom: 'VANDAL',
    },
    fireRate: '11.0 RDS/SEC',
    magazineSize: 30,
    wallPenetration: 'Medium',
    firstShotSpread: '0.20°',
  },
  VANDAL: {
    id: 'VANDAL',
    label: 'VANDAL',
    category: 'HEAVY ASSAULT RIFLE',
    modelPath: WEAPON_MODEL_PATHS.VANDAL,
    neighbors: {
      top: 'PHANTOM',
      center: 'VANDAL',
      bottom: 'SPECTRE',
    },
    fireRate: '9.75 RDS/SEC',
    magazineSize: 25,
    wallPenetration: 'Medium',
    firstShotSpread: '0.25°',
  },
  SPECTRE: {
    id: 'SPECTRE',
    label: 'SPECTRE',
    category: 'SUPPRESSED SMG',
    modelPath: WEAPON_MODEL_PATHS.SPECTRE,
    neighbors: {
      top: 'VANDAL',
      center: 'SPECTRE',
      bottom: 'WARDEN',
    },
    fireRate: '13.33 RDS/SEC',
    magazineSize: 30,
    wallPenetration: 'Medium',
    firstShotSpread: '0.40°',
  },
  WARDEN: {
    id: 'WARDEN',
    label: 'WARDEN',
    category: 'TACTICAL DMR RIFLE',
    modelPath: WEAPON_MODEL_PATHS.WARDEN,
    neighbors: {
      top: 'SPECTRE',
      center: 'WARDEN',
      bottom: 'OPERATOR',
    },
    fireRate: '5.25 RDS/SEC',
    magazineSize: 12,
    wallPenetration: 'High',
    firstShotSpread: '0.10°',
  },
  OPERATOR: {
    id: 'OPERATOR',
    label: 'OPERATOR',
    category: 'HIGH-CALIBER SNIPER',
    modelPath: WEAPON_MODEL_PATHS.OPERATOR,
    neighbors: {
      top: 'WARDEN',
      center: 'OPERATOR',
      bottom: 'PHANTOM',
    },
    fireRate: '0.60 RDS/SEC',
    magazineSize: 5,
    wallPenetration: 'High',
    firstShotSpread: '0.00° (SCOPED)',
  },
};

export const WEAPON_WHEEL_ITEMS: WeaponWheelItem[] = [
  WEAPON_REGISTRY.PHANTOM,
  WEAPON_REGISTRY.VANDAL,
  WEAPON_REGISTRY.SPECTRE,
  WEAPON_REGISTRY.WARDEN,
  WEAPON_REGISTRY.OPERATOR,
];

export interface WeaponDialTriplet {
  top: WeaponWheelItem;
  center: WeaponWheelItem;
  bottom: WeaponWheelItem;
}

export function getDialTripletForWeapon(selected: WeaponId): WeaponDialTriplet {
  const current = WEAPON_REGISTRY[selected] || WEAPON_REGISTRY.VANDAL;
  return {
    top: WEAPON_REGISTRY[current.neighbors.top],
    center: WEAPON_REGISTRY[current.neighbors.center],
    bottom: WEAPON_REGISTRY[current.neighbors.bottom],
  };
}
