export type ScrollActId = 'HERO' | 'DETAILS' | 'ABOUT' | 'TUTOR' | 'PRICING';

export type NavSectionId =
  | 'HERO'
  | 'DETAILS'
  | 'ABOUT'
  | 'TUTOR'
  | 'PRICING'
  | 'CONTACT';

export interface ScrollTelemetryState {
  scrollPct: number;
  velocity: number;
  frameIndex: number;
  activeAct: ScrollActId;
  activeNav: NavSectionId;
  yawDegrees: number;
  explodeProgress: number;
}

export interface CVDetectionBox {
  id: string;
  label: string;
  confidence: number;
  type: 'head' | 'body' | 'smoke' | 'flash' | 'trajectory';
  /** Percentage coordinates [left, top, width, height] (0..100) */
  rect: [number, number, number, number];
  color: string;
}

export interface CVComparisonScene {
  id: string;
  indexLabel: string;
  title: string;
  mapName: string;
  subtitle: string;
  rawImageSrc: string;
  cvImageSrc: string;
  telemetryMode:
    | 'YOLO_AGENT'
    | 'HSV_SMOKE'
    | 'FLASH_POP'
    | 'THERMAL_HEATMAP'
    | 'DASH_VECTOR';
  detections: CVDetectionBox[];
  metrics: {
    fps: number;
    inferenceMs: number;
    preAimDeltaY: string;
    utilityClass: string;
  };
}
