import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  Send,
  RotateCcw,
  Crosshair,
  Activity,
  Sliders,
} from 'lucide-react';
import aimhoundLogoSrc from '../../logos/Aimhound_logo.png';
import { HOUND_TUTOR_PRESETS } from '../../data/houndTutorPresets';
import { computeSectionTransition } from '../../utils/mathInterpolation';
import { tacticalSound } from '../../utils/soundEffects';

interface HoundTutorOverlayProps {
  scrollPct: number;
}

export const HoundTutorOverlay: React.FC<HoundTutorOverlayProps> = ({ scrollPct }) => {
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [simulateCorrected, setSimulateCorrected] = useState(false);
  const [customQueryInput, setCustomQueryInput] = useState('');
  const [customActiveResponse, setCustomActiveResponse] = useState<{
    query: string;
    diagnosis: string;
    prescription: string;
    gain: string;
  } | null>(null);

  // Visible in Screen 4 (HOUND TUTOR AI: 61% - 80%)
  const { opacity, translateY, isVisible } = computeSectionTransition(
    scrollPct,
    61,
    80,
    3
  );

  const activePreset = HOUND_TUTOR_PRESETS[selectedPresetIdx];

  const displayedQuery = customActiveResponse
    ? customActiveResponse.query
    : activePreset.userQuery;
  const fullDiagnosisText = customActiveResponse
    ? customActiveResponse.diagnosis
    : activePreset.aiDiagnosis;
  const displayedPrescription = customActiveResponse
    ? customActiveResponse.prescription
    : activePreset.drillPrescription;
  const displayedGain = customActiveResponse
    ? customActiveResponse.gain
    : activePreset.expectedGain;

  useEffect(() => {
    if (!isVisible) return;
    setTypedText('');
    let charIdx = 0;

    const interval = window.setInterval(() => {
      charIdx += 4;
      if (charIdx >= fullDiagnosisText.length) {
        setTypedText(fullDiagnosisText);
        window.clearInterval(interval);
      } else {
        setTypedText(fullDiagnosisText.slice(0, charIdx));
      }
    }, 16);

    return () => window.clearInterval(interval);
  }, [selectedPresetIdx, isVisible, fullDiagnosisText]);

  const handleSelectPreset = (idx: number) => {
    tacticalSound.playUiSelect();
    setCustomActiveResponse(null);
    setSimulateCorrected(false);
    setSelectedPresetIdx(idx);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customQueryInput.trim();
    if (!trimmed) return;
    tacticalSound.playUiSelect();

    const lower = trimmed.toLowerCase();
    let diagnosis =
      'AimHound Neural Telemetry analyzed your query against 144Hz frame logs: inconsistent counter-strafe deadzone timing (22ms variance) and post-burst crosshair drop are reducing first-bullet conversion.';
    let prescription =
      'Practice 8 minutes of AimHound Counter-Strafe Rhythm Lock and maintain pre-aim elevation within ±2px of head horizon lines.';
    let gain = '+16.5% Duel Winrate Consistency';

    if (lower.includes('operator') || lower.includes('sniper') || lower.includes('op')) {
      diagnosis =
        'Operator Telemetry Audit: scoping within 12m of common flash angles increases re-peek exposure by 140ms. Holding 1.5 agent-widths wider off the corner reduces micro-flick distance by 62%.';
      prescription =
        'Widen your passive Operator hold offset by +18px and pre-plan your immediate post-shot cover strafe vector.';
      gain = '+26.0% Operator Opening Pick Survival';
    } else if (lower.includes('warden') || lower.includes('dmr')) {
      diagnosis =
        'Warden Ballistic Telemetry: firing faster than 4.8 rounds/sec introduces vertical recoil climb that pushes shot 3 above the head hitbox at 30m+.';
      prescription =
        'Pace Warden taps at 145ms intervals and prioritize high-penetration wall-bang angles.';
      gain = '+19.4% Long-Range Tap Accuracy';
    } else if (lower.includes('phantom') || lower.includes('spray') || lower.includes('smoke')) {
      diagnosis =
        'Phantom Recoil & Smoke Audit: suppressed bursts beyond 6 rounds experience horizontal T-sway oscillation. Resetting burst after bullet 5 preserves tight grouping.';
      prescription =
        'Switch from full-auto commitments to 4–5 round suppressed bursts with lateral micro-strafes.';
      gain = '+18.2% Mid-Range Spray Efficiency';
    }

    setCustomActiveResponse({
      query: trimmed,
      diagnosis,
      prescription,
      gain,
    });
    setSimulateCorrected(true);
    setCustomQueryInput('');
  };

  if (!isVisible) return null;

  return (
    <section
      aria-label="Hound Tutor AI Interactive Coaching Console"
      className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center px-4 pt-14 pb-4 sm:px-10 lg:px-14"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
      }}
    >
      <div className="pointer-events-auto mx-auto w-full max-w-[1220px] sm:ml-20 lg:ml-28 xl:mx-auto">
        {/* Top Compact Section Header */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FF1E27]/60 bg-[#12151E]/95 shadow-[0_0_24px_rgba(255,30,39,0.35)]">
              <img
                src={aimhoundLogoSrc}
                alt="HOUND TUTOR AI"
                className="h-7 w-7 object-contain drop-shadow-[0_0_8px_#FF1E27]"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[9px] tracking-[0.22em] text-[#FF1E27] uppercase">
                <Sparkles className="h-3 w-3" />
                <span>04 // NEURAL TELEMETRY COACH // INTERACTIVE DIAGNOSTICS</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-[0.04em] text-white">
                HOUND <span className="text-[#FF1E27]">TUTOR AI</span>
              </h2>
            </div>
          </div>

          {/* 4 Weapon/Scenario Preset Selector Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {HOUND_TUTOR_PRESETS.map((preset, idx) => {
              const isSelected = idx === selectedPresetIdx && !customActiveResponse;
              return (
                <button
                  key={preset.id}
                  type="button"
                  data-magnetic
                  onClick={() => handleSelectPreset(idx)}
                  className={`rounded-md border px-2.5 py-1.5 font-mono-tech text-[10px] sm:text-[11px] transition-all duration-200 ${
                    isSelected
                      ? 'border-[#FF1E27] bg-[#FF1E27]/20 text-white shadow-[0_0_16px_rgba(255,30,39,0.38)]'
                      : 'border-white/15 bg-[#12151E]/85 text-gray-300 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {preset.chipLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Tactical AI Console */}
        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
          {/* LEFT COLUMN (5 cols): Live Crosshair Trajectory Visualizer & Telemetry Metrics */}
          <div className="glass-card flex flex-col justify-between rounded-xl p-4 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <Crosshair className="h-4 w-4 text-[#FF1E27]" />
                  <span className="font-display text-xs font-bold tracking-wider text-white">
                    CROSSHAIR TRAJECTORY TRACE
                  </span>
                </div>
                <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono-tech text-[9px] text-[#00F5D4]">
                  {activePreset.weaponTag} // {activePreset.mapContext.split('//')[0]}
                </span>
              </div>

              {/* Interactive SVG Crosshair Path Visualizer */}
              <div className="relative mt-3 overflow-hidden rounded-lg border border-white/15 bg-[#080A0F] p-2.5">
                <svg viewBox="0 0 260 110" className="h-32 w-full">
                  <defs>
                    <pattern
                      id="tutor-grid"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="0.7"
                      />
                    </pattern>
                  </defs>
                  <rect width="260" height="110" fill="url(#tutor-grid)" />

                  {/* Head Elevation Reference Horizon Line */}
                  <line
                    x1="0"
                    y1={activePreset.targetPoint[1]}
                    x2="260"
                    y2={activePreset.targetPoint[1]}
                    stroke="rgba(255,255,255,0.16)"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />

                  {/* Raw Player Trajectory (Red/Amber) */}
                  <path
                    d={activePreset.playerTrajectorySvg}
                    fill="none"
                    stroke="#FF1E27"
                    strokeWidth={simulateCorrected ? '1.2' : '2.4'}
                    strokeDasharray={simulateCorrected ? '3 3' : undefined}
                    opacity={simulateCorrected ? 0.4 : 0.95}
                  />

                  {/* AI-Corrected Optimal Trajectory (Radiant Cyan) */}
                  <path
                    d={activePreset.optimalTrajectorySvg}
                    fill="none"
                    stroke="#00F5D4"
                    strokeWidth={simulateCorrected ? '2.8' : '1.6'}
                    strokeDasharray={simulateCorrected ? undefined : '4 3'}
                    opacity={simulateCorrected ? 1 : 0.7}
                  />

                  {/* Starting Point */}
                  <circle cx="28" cy="72" r="3.5" fill="#ffffff" />

                  {/* Player Error Impact Point */}
                  {!simulateCorrected && (
                    <g>
                      <circle
                        cx={activePreset.errorPoint[0]}
                        cy={activePreset.errorPoint[1]}
                        r="6"
                        fill="rgba(255,30,39,0.22)"
                        stroke="#FF1E27"
                        strokeWidth="1.2"
                      />
                      <circle
                        cx={activePreset.errorPoint[0]}
                        cy={activePreset.errorPoint[1]}
                        r="2"
                        fill="#FF1E27"
                      />
                    </g>
                  )}

                  {/* Optimal Headbox Target Reticle */}
                  <g>
                    <circle
                      cx={activePreset.targetPoint[0]}
                      cy={activePreset.targetPoint[1]}
                      r="9"
                      fill="rgba(0,245,212,0.12)"
                      stroke="#00F5D4"
                      strokeWidth="1.4"
                    />
                    <circle
                      cx={activePreset.targetPoint[0]}
                      cy={activePreset.targetPoint[1]}
                      r="3"
                      fill="#00F5D4"
                    />
                  </g>
                </svg>

                {/* Legend + Simulate AI Correction Toggle */}
                <div className="mt-1.5 flex items-center justify-between border-t border-white/10 pt-2">
                  <div className="flex items-center gap-3 font-mono-tech text-[9px]">
                    <span className="flex items-center gap-1 text-gray-300">
                      <span className="h-2 w-2 rounded-full bg-[#FF1E27]" />
                      RAW PATH
                    </span>
                    <span className="flex items-center gap-1 text-gray-300">
                      <span className="h-2 w-2 rounded-full bg-[#00F5D4]" />
                      AI OPTIMAL
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      tacticalSound.playUiSelect();
                      setSimulateCorrected((prev) => !prev);
                    }}
                    className={`flex items-center gap-1.5 rounded px-2.5 py-1 font-mono-tech text-[9px] font-bold transition ${
                      simulateCorrected
                        ? 'bg-[#00F5D4] text-[#090A0F] shadow-[0_0_12px_rgba(0,245,212,0.45)]'
                        : 'border border-[#00F5D4]/50 bg-[#00F5D4]/10 text-[#00F5D4] hover:bg-[#00F5D4]/20'
                    }`}
                  >
                    <Sliders className="h-3 w-3" />
                    <span>
                      {simulateCorrected ? 'AI CORRECTION ACTIVE' : 'SIMULATE AI FIX'}
                    </span>
                  </button>
                </div>
              </div>

              {/* 3 Live Telemetry Metric Boxes */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                  <div className="font-mono-tech text-[8px] text-gray-400 uppercase">
                    REACTION IMPULSE
                  </div>
                  <div className="mt-0.5 font-mono-tech text-sm font-bold text-white">
                    {activePreset.telemetryMetrics.reactionMs}
                  </div>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                  <div className="font-mono-tech text-[8px] text-gray-400 uppercase">
                    OFFSET ERROR
                  </div>
                  <div
                    className={`mt-0.5 font-mono-tech text-sm font-bold ${
                      simulateCorrected ? 'text-[#00F5D4]' : 'text-[#FF1E27]'
                    }`}
                  >
                    {simulateCorrected
                      ? '+0.4px (LOCKED)'
                      : activePreset.telemetryMetrics.crosshairErrorPx}
                  </div>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                  <div className="font-mono-tech text-[8px] text-gray-400 uppercase">
                    HEAD LOCK %
                  </div>
                  <div className="mt-0.5 font-mono-tech text-sm font-bold text-[#00F5D4]">
                    {simulateCorrected
                      ? '96%'
                      : `${activePreset.telemetryMetrics.headLevelLockPct}%`}
                  </div>
                </div>
              </div>
            </div>

            {/* Actionable 3-Step Micro-Checklist */}
            <div className="mt-3 border-t border-white/10 pt-2.5">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono-tech text-[9px] font-bold tracking-wider text-gray-300 uppercase">
                <Activity className="h-3 w-3 text-[#FF1E27]" />
                <span>EXECUTION PROTOCOL STEPS</span>
              </div>
              <ul className="space-y-1">
                {activePreset.actionSteps.map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-1.5 text-[11px] text-gray-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#00F5D4]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): Streaming Neural Terminal + Interactive Custom Query Input */}
          <div className="chamfer-box glass-card flex flex-col justify-between border border-white/20 p-4 sm:p-5 lg:col-span-7">
            <div>
              {/* Terminal Query Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-gray-200">
                  <Terminal className="h-4 w-4 shrink-0 text-[#FF1E27]" />
                  <span className="line-clamp-1">
                    QUERY: &ldquo;{displayedQuery}&rdquo;
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-2 py-0.5 font-mono-tech text-[9px] font-bold ${
                      activePreset.severity === 'CRITICAL'
                        ? 'border border-[#FF1E27]/40 bg-[#FF1E27]/20 text-[#FF1E27]'
                        : activePreset.severity === 'WARNING'
                          ? 'border border-[#FFB800]/40 bg-[#FFB800]/20 text-[#FFB800]'
                          : 'border border-[#00F5D4]/40 bg-[#00F5D4]/20 text-[#00F5D4]'
                    }`}
                  >
                    {customActiveResponse ? 'LIVE CUSTOM AUDIT' : activePreset.metricTag}
                  </span>
                  <button
                    type="button"
                    title="Replay AI Diagnosis Stream"
                    onClick={() => {
                      tacticalSound.playHoverTick();
                      setTypedText('');
                      setTimeout(() => setTypedText(fullDiagnosisText), 40);
                    }}
                    className="rounded border border-white/15 bg-white/5 p-1 text-gray-400 hover:border-white/40 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* Streaming AI Diagnosis Output */}
              <div className="mt-3 min-h-[76px] rounded-lg border border-white/10 bg-[#080A0F]/80 p-3.5 font-sans text-xs sm:text-[13px] leading-relaxed text-gray-200">
                <span className="mr-2 font-mono-tech text-xs font-bold text-[#FF1E27]">
                  [HOUND_AI]:
                </span>
                {typedText}
                <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-[#FF1E27]" />
              </div>

              {/* Drill Prescription & Projected Performance Delta */}
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="flex items-start gap-2.5 rounded-lg border border-[#FFB800]/30 bg-[#FFB800]/[0.07] p-3 sm:col-span-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB800]" />
                  <div>
                    <div className="font-mono-tech text-[9px] font-bold uppercase tracking-wider text-[#FFB800]">
                      RECOMMENDED TRAINING PRESCRIPTION
                    </div>
                    <div className="mt-1 text-xs leading-relaxed text-gray-200">
                      {displayedPrescription}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-lg border border-[#00F5D4]/35 bg-[#00F5D4]/10 p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00F5D4]" />
                  <div>
                    <div className="font-mono-tech text-[9px] font-bold uppercase tracking-wider text-[#00F5D4]">
                      PROJECTED GAIN
                    </div>
                    <div className="mt-1 font-mono-tech text-xs font-bold text-white">
                      {displayedGain}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Custom Query Prompt Bar */}
            <form
              onSubmit={handleCustomSubmit}
              className="mt-3.5 border-t border-white/10 pt-3"
            >
              <label
                htmlFor="hound-tutor-input"
                className="mb-1.5 block font-mono-tech text-[9px] tracking-[0.18em] text-gray-400 uppercase"
              >
                ASK HOUND TUTOR AI A CUSTOM GAMEPLAY QUESTION
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="hound-tutor-input"
                  type="text"
                  value={customQueryInput}
                  onChange={(e) => setCustomQueryInput(e.target.value)}
                  placeholder="e.g., How do I hold angles with Operator or control Warden recoil?"
                  className="w-full rounded-md border border-white/20 bg-[#090A0F]/90 px-3 py-2 font-sans text-xs text-white placeholder-gray-500 focus:border-[#FF1E27] focus:outline-none"
                />
                <button
                  type="submit"
                  data-magnetic
                  className="chamfer-btn-crimson inline-flex shrink-0 items-center gap-1.5 border border-[#FF1E27] px-4 py-2 font-display text-xs font-bold tracking-wider text-white"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>ANALYZE</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
