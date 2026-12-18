export interface TutorPromptPreset {
  id: string;
  chipLabel: string;
  weaponTag: string;
  mapContext: string;
  userQuery: string;
  metricTag: string;
  severity: 'CRITICAL' | 'WARNING' | 'OPTIMAL';
  aiDiagnosis: string;
  drillPrescription: string;
  expectedGain: string;
  actionSteps: [string, string, string];
  telemetryMetrics: {
    reactionMs: string;
    crosshairErrorPx: string;
    headLevelLockPct: number;
  };
  /** SVG cubic bezier path for player's raw crosshair trajectory (viewBox 0 0 260 110) */
  playerTrajectorySvg: string;
  /** SVG cubic bezier path for AI-corrected optimal trajectory (viewBox 0 0 260 110) */
  optimalTrajectorySvg: string;
  /** Target bullseye coordinate [x, y] in SVG viewBox 0 0 260 110 */
  targetPoint: [number, number];
  /** Player initial impact coordinate [x, y] before micro-correction */
  errorPoint: [number, number];
}

export interface PricingTier {
  id: 'SCOUT' | 'PRO' | 'RADIANT_TEAM';
  name: string;
  badge: string;
  priceUsd: string;
  priceInr: string;
  period: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaType: 'download' | 'checkout';
  highlighted?: boolean;
}
