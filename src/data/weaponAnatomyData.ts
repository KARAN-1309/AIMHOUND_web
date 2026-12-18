import type {
  RifleSoftwareFeatureHotspot,
  SoftwareFeatureHotspotId,
} from '../types/weapon.types';

export type { RifleSoftwareFeatureHotspot };

/**
 * Interactive Rifle Software Feature Explorer Mapping (Act III: ABOUT 41% - 60%).
 * Each gun-part label around the centered 3D exploded rifle expands in-place on hover/click
 * to reveal its AimHound software capability details and supporting labels.
 */
export const RIFLE_SOFTWARE_FEATURES: RifleSoftwareFeatureHotspot[] = [
  {
    id: 'MAGAZINE',
    zone: 'MAGAZINE',
    code: 'MOD-01',
    shortLabel: 'MAGAZINE',
    componentName: 'MAGAZINE HOTSPOT',
    componentLabel: 'A. MAGAZINE // MATCH ANALYTICS',
    featureTitle: 'MATCH ANALYTICS',
    description:
      'Break down match performance through round-by-round insights, key statistics, and gameplay trends. Understand what influenced the outcome of a match and identify the areas that need improvement.',
    supportingLabels: ['Round Performance', 'Match Statistics', 'Performance Trends'],
    iconType: 'analytics',
    statusBadge: 'ANALYTICS MODULE',
    hotspotPosition: { leftPct: 48, topPct: 60 },
    cardPositionClass: 'bottom-[9%] left-[18%] xl:left-[21%]',
  },
  {
    id: 'STOCK',
    zone: 'STOCK',
    code: 'MOD-02',
    shortLabel: 'STOCK',
    componentName: 'STOCK HOTSPOT',
    componentLabel: 'B. STOCK // PLAYER PROGRESSION',
    featureTitle: 'PLAYER PROGRESSION',
    description:
      'Track your performance over time, monitor improvements across key gameplay metrics, and identify recurring weaknesses. Turn individual matches into a clearer picture of your long-term development.',
    supportingLabels: ['Performance History', 'Improvement Trends', 'Consistency Tracking'],
    iconType: 'progression',
    statusBadge: 'CORE MODULE',
    hotspotPosition: { leftPct: 69, topPct: 47 },
    cardPositionClass: 'top-[42%] right-[7%] xl:right-[9%]',
  },
  {
    id: 'IRON_SIGHT',
    zone: 'IRON_SIGHT',
    code: 'MOD-03',
    shortLabel: 'SCOPE / RAIL',
    componentName: 'SCOPE / OPTIC HOTSPOT',
    componentLabel: 'C. SCOPE / UPPER RAIL // TACTICAL INTELLIGENCE',
    featureTitle: 'TACTICAL INTELLIGENCE',
    description:
      'Review tactical decisions, evaluate positioning, and uncover patterns that influence round outcomes. Use structured insights to make more informed decisions during future matches.',
    supportingLabels: ['Tactical Patterns', 'Decision Analysis', 'Positioning Insights'],
    iconType: 'tactical',
    statusBadge: 'ANALYTICS MODULE',
    hotspotPosition: { leftPct: 50, topPct: 33 },
    cardPositionClass: 'top-[12%] left-[41%] xl:left-[42%]',
  },
  {
    id: 'UPPER_RECEIVER',
    zone: 'UPPER_RECEIVER',
    code: 'MOD-04',
    shortLabel: 'MAIN RECEIVER',
    componentName: 'MAIN RECEIVER HOTSPOT',
    componentLabel: 'D. MAIN RECEIVER // AI-ASSISTED ANALYSIS',
    featureTitle: 'AI-ASSISTED ANALYSIS',
    description:
      'Transform gameplay information into useful feedback with AI-assisted analysis. Surface patterns, highlight potential weaknesses, and help players focus their practice on areas that matter most.',
    supportingLabels: ['AI-Assisted Feedback', 'Weakness Identification', 'Training Priorities'],
    iconType: 'ai',
    statusBadge: 'AI MODULE',
    hotspotPosition: { leftPct: 54, topPct: 44 },
    cardPositionClass: 'top-[15%] right-[12%] xl:right-[14%]',
  },
  {
    id: 'PISTOL_GRIP',
    zone: 'PISTOL_GRIP',
    code: 'MOD-05',
    shortLabel: 'GRIP / TRIGGER',
    componentName: 'GRIP HOTSPOT',
    componentLabel: 'E. GRIP / TRIGGER // PERSONALIZED TRAINING',
    featureTitle: 'PERSONALIZED TRAINING',
    description:
      'Use performance insights to identify skills that need attention and build a more focused training routine. Make practice more deliberate by connecting weaknesses with specific improvement goals.',
    supportingLabels: ['Skill Development', 'Training Priorities', 'Goal Tracking'],
    iconType: 'training',
    statusBadge: 'AI MODULE',
    hotspotPosition: { leftPct: 58, topPct: 56 },
    cardPositionClass: 'bottom-[9%] right-[13%] xl:right-[15%]',
  },
  {
    id: 'BARREL',
    zone: 'BARREL',
    code: 'MOD-06',
    shortLabel: 'BARREL / MUZZLE',
    componentName: 'BARREL / MUZZLE HOTSPOT',
    componentLabel: 'F. BARREL / MUZZLE // PERFORMANCE CONSISTENCY',
    featureTitle: 'PERFORMANCE CONSISTENCY',
    description:
      'Explore the consistency of your gameplay and identify patterns that affect execution. Understand how performance changes across matches and use the findings to guide future practice.',
    supportingLabels: ['Consistency Analysis', 'Performance Variation', 'Historical Trends'],
    iconType: 'consistency',
    statusBadge: 'CORE MODULE',
    hotspotPosition: { leftPct: 34, topPct: 45 },
    cardPositionClass: 'top-[22%] left-[15%] xl:left-[17%]',
  },
];

export const DEFAULT_SOFTWARE_HOTSPOT_ID: SoftwareFeatureHotspotId = 'MAGAZINE';

export function getSoftwareFeatureById(
  id: SoftwareFeatureHotspotId
): RifleSoftwareFeatureHotspot {
  return (
    RIFLE_SOFTWARE_FEATURES.find((item) => item.id === id) ??
    RIFLE_SOFTWARE_FEATURES[0]
  );
}
