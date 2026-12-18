import type { PricingTier } from '../types/tutor.types';

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'SCOUT',
    name: 'SCOUT',
    badge: 'FREE FOREVER',
    priceUsd: '$0',
    priceInr: '₹0',
    period: '/ forever',
    description:
      'Local YOLOv11s desktop telemetry overlay & post-match recoil vector analyzer for solo competitive grinders.',
    features: [
      'Real-time 144FPS First-Frame Pre-Aim (Δy) Audit',
      '5-Weapon 3D Ballistic Recoil & Spread Visualizer',
      'Last 5 Match CV Vision Replay & Hitbox Breakdown',
      'Vanguard-Safe Passive OBS/DXGI Frame Capture',
    ],
    ctaLabel: 'Download Free .EXE',
    ctaType: 'download',
  },
  {
    id: 'PRO',
    name: 'PRO HUNTER',
    badge: 'MOST POPULAR',
    priceUsd: '$12',
    priceInr: '₹799',
    period: '/ month',
    description:
      'Full neural CV telemetry suite with 5-way HSV smoke segmentation, unlimited VOD indexing & live Hound Tutor AI.',
    features: [
      'Everything in SCOUT + Unlimited Cloud VOD Archive',
      '5-Way HSV Smoke, Flash & 70+ Utility Class Tracking',
      'Unlimited HOUND TUTOR AI Radiant Coaching Prescriptions',
      'Thermal Pre-Aim Probability Heatmaps Across All Maps',
      'Custom eDPI & Micro-Flick Overshoot Calibration Engine',
    ],
    ctaLabel: 'Deploy Pro License',
    ctaType: 'checkout',
    highlighted: true,
  },
  {
    id: 'RADIANT_TEAM',
    name: 'RADIANT TEAM',
    badge: 'ORG & ROSTER SUITE',
    priceUsd: '$24',
    priceInr: '₹1,499',
    period: '/ month',
    description:
      'Multi-seat esports coaching portal for Tier-1/Tier-2 rosters, analysts, and collegiate programs.',
    features: [
      '5 Player Seats + 2 Coach/Analyst Telemetry Dashboards',
      'Synchronized 5-POV Scrim Replay & Trade-Window Audit',
      'Automated Opponent Tendency & Smoke Timing Scouting',
      'Raw JSON/CSV Telemetry Export & Discord Webhook Bot',
      'Priority Dedicated GPU Cloud VOD Processing',
    ],
    ctaLabel: 'Initialize Roster Portal',
    ctaType: 'checkout',
  },
];
