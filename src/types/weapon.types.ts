import type * as THREE from 'three';

export type WeaponId = 'VANDAL' | 'PHANTOM' | 'SPECTRE' | 'WARDEN' | 'OPERATOR';

export type ExplosionZoneId =
  | 'IRON_SIGHT'
  | 'MAGAZINE'
  | 'STOCK'
  | 'BARREL'
  | 'PISTOL_GRIP'
  | 'UPPER_RECEIVER'
  | 'LOWER_RECEIVER';

export type SoftwareFeatureHotspotId =
  | 'MAGAZINE'
  | 'STOCK'
  | 'IRON_SIGHT'
  | 'UPPER_RECEIVER'
  | 'PISTOL_GRIP'
  | 'BARREL';

export interface WeaponNeighbors {
  top: WeaponId;
  center: WeaponId;
  bottom: WeaponId;
}

export interface WeaponWheelItem {
  id: WeaponId;
  label: string;
  category: string;
  modelPath: string;
  neighbors: WeaponNeighbors;
  fireRate: string;
  magazineSize: number;
  wallPenetration: 'Low' | 'Medium' | 'High';
  firstShotSpread: string;
}

export interface ExplodedPartMesh {
  object: THREE.Object3D;
  zone: ExplosionZoneId;
  baseLocalPos: THREE.Vector3;
  baseLocalRot: THREE.Euler;
  worldOffset: THREE.Vector3;
  rotZOffset: number;
}

export interface RifleSoftwareFeatureHotspot {
  id: SoftwareFeatureHotspotId;
  zone: ExplosionZoneId;
  code: string;
  shortLabel: string;
  componentName: string;
  componentLabel: string;
  featureTitle: string;
  description: string;
  supportingLabels: [string, string, string];
  iconType:
    | 'analytics'
    | 'progression'
    | 'tactical'
    | 'ai'
    | 'training'
    | 'consistency';
  statusBadge: 'CORE MODULE' | 'AI MODULE' | 'ANALYTICS MODULE';
  /** Percentage position { leftPct, topPct } on the viewport for the hotspot pin */
  hotspotPosition: { leftPct: number; topPct: number };
  /** Positioning utility classes for the perimeter callout card */
  cardPositionClass: string;
}

export interface WeaponPoseKeyframe {
  scrollPct: number;
  position: [number, number, number];
  rotation: [number, number, number];
  scaleMultiplier: number;
  explodeProgress: number;
  yawDegrees: number;
}
