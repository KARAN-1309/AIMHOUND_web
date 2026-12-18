import type { TutorPromptPreset } from '../types/tutor.types';

export const HOUND_TUTOR_PRESETS: TutorPromptPreset[] = [
  {
    id: 'overshoot-19px',
    chipLabel: '01 // Vandal Flick Overshoot (+19px)',
    weaponTag: 'VANDAL',
    mapContext: 'ASCENT // MID COURTYARD',
    userQuery:
      'Audit my Vandal wide-swing flicks: why am I consistently overshooting +19px past the left ear on Ascent Mid?',
    metricTag: 'FLICK OVERSHOOT: +19.2px (LEFT)',
    severity: 'CRITICAL',
    aiDiagnosis:
      'YOLOv11s frame-by-frame trace detected a 14.8ms wrist deceleration delay on wide-angle horizontal flicks (>18°). Your initial ballistic impulse is fast (178ms reaction), but micro-correction braking engages 3 frames after passing the head bounding box.',
    drillPrescription:
      'Lower effective eDPI by 4.5% (or reduce Mouse Sensitivity Multiplier from 0.34 → 0.325) and run 10 minutes of AimHound Deadzone Micro-Braking before queuing.',
    expectedGain: '+14.6% First-Bullet Headshot Conversion',
    actionSteps: [
      'Engage wrist deceleration 25ms earlier on wide horizontal flicks (>15°)',
      'Fire only after full A/D counter-strafe velocity drops below 0.08m/s',
      'Cap Vandal initial burst at 2 rounds before resetting recoil recovery',
    ],
    telemetryMetrics: {
      reactionMs: '178ms',
      crosshairErrorPx: '+19.2px (L)',
      headLevelLockPct: 64,
    },
    playerTrajectorySvg: 'M 24 82 C 95 76, 178 14, 224 34 S 205 52, 186 52',
    optimalTrajectorySvg: 'M 24 82 C 88 72, 142 54, 186 52',
    targetPoint: [186, 52],
    errorPoint: [224, 34],
  },
  {
    id: 'smoke-spam-audit',
    chipLabel: '02 // Phantom Smoke Elevation Drop',
    weaponTag: 'PHANTOM',
    mapContext: 'BIND // B SITE POST-PLANT',
    userQuery:
      'Analyze round 9 (1:08): why did my Phantom spray into Omen Dark Cover miss the defuser on Bind B site?',
    metricTag: 'SMOKE OFFSET: Δy -11.4px',
    severity: 'WARNING',
    aiDiagnosis:
      '5-Way HSV Smoke Segmentation shows your crosshair dropped 11.4px below head elevation 420ms after Omen Dark Cover bloomed, causing bullets 4–9 of your Phantom burst to strike the lower torso hitbox instead of head level.',
    drillPrescription:
      'Anchor horizontal pre-aim to the B-Default crate top edge prior to smoke bloom and cap blind Phantom bursts at 5 rounds before resetting recoil.',
    expectedGain: '+22.0% Post-Plant Clutch Conversion',
    actionSteps: [
      'Use static world geometry outside the smoke sphere as a height reference',
      'Maintain horizontal spray transfer without pulling down past bullet 6',
      'Reposition 2 steps laterally between blind 5-round Phantom bursts',
    ],
    telemetryMetrics: {
      reactionMs: '194ms',
      crosshairErrorPx: '-11.4px (LOW)',
      headLevelLockPct: 71,
    },
    playerTrajectorySvg: 'M 28 48 C 86 48, 134 86, 190 82',
    optimalTrajectorySvg: 'M 28 48 C 92 48, 140 50, 190 50',
    targetPoint: [190, 50],
    errorPoint: [190, 82],
  },
  {
    id: 'preaim-deltay',
    chipLabel: '03 // Warden Vertical Pre-Aim Lag',
    weaponTag: 'WARDEN',
    mapContext: 'SPLIT // MID MAIL TO RAFTERS',
    userQuery:
      'Compare my Warden DMR first-frame pre-aim elevation (Δy) when clearing elevated angles on Split.',
    metricTag: 'PRE-AIM Δy: -8.7px ON STAIRS',
    severity: 'OPTIMAL',
    aiDiagnosis:
      'On flat ground, your Δy offset averages +1.8px (98th percentile). However, on vertical elevation transitions (Split Mail → Rafters), your crosshair lags -8.7px below neck level during the first 90ms of peeking.',
    drillPrescription:
      'Pre-elevate crosshair +6° above stair horizon lines 150ms prior to swinging elevated rafters angles with Warden.',
    expectedGain: '-34ms Time-To-Lethal-Damage (TTD)',
    actionSteps: [
      'Pre-align Warden optic to the upper heaven railing before clearing corner',
      'Slice elevated angles in 3 discrete micro-steps instead of one wide swing',
      'Wait 140ms between Warden single-tap shots to maintain 0.10° spread',
    ],
    telemetryMetrics: {
      reactionMs: '165ms',
      crosshairErrorPx: '-8.7px (VERT)',
      headLevelLockPct: 88,
    },
    playerTrajectorySvg: 'M 30 92 C 95 88, 148 78, 188 70',
    optimalTrajectorySvg: 'M 30 64 C 95 54, 148 44, 188 42',
    targetPoint: [188, 42],
    errorPoint: [188, 70],
  },
  {
    id: 'operator-scope-lock',
    chipLabel: '04 // Operator Scope Micro-Flick',
    weaponTag: 'OPERATOR',
    mapContext: 'LOTUS // A RUBBLE OP HOLD',
    userQuery:
      'Why did my Operator shot miss the Jett wide-swing on Lotus A Rubble despite reacting in 152ms?',
    metricTag: 'MOVEMENT INACCURACY: 18ms EARLY',
    severity: 'WARNING',
    aiDiagnosis:
      'High-speed frame audit shows your firing input triggered 18ms before your counter-strafe velocity reached zero while scoped at 2.5x zoom, introducing a +6.4px movement bloom vector on an otherwise on-target flick.',
    drillPrescription:
      'Hold Operator anchor angle 1.5 body-widths wider from the wall edge to eliminate wide-swing micro-flicks and synchronize shot timing with full scope stability indicator.',
    expectedGain: '+28.4% Opening Pick Success Rate',
    actionSteps: [
      'Set Operator crosshair 1.5 agent widths off the wall for wide-swingers',
      'Complete counter-strafe stop 20ms before left-click firing input',
      'Activate immediate knife-swap + cover strafe within 60ms of firing',
    ],
    telemetryMetrics: {
      reactionMs: '152ms',
      crosshairErrorPx: '+6.4px (EARLY)',
      headLevelLockPct: 82,
    },
    playerTrajectorySvg: 'M 34 55 C 102 55, 152 28, 204 32',
    optimalTrajectorySvg: 'M 34 55 C 102 54, 154 52, 186 52',
    targetPoint: [186, 52],
    errorPoint: [204, 32],
  },
];
