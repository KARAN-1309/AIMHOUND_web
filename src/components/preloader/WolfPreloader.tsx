import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX, FastForward } from 'lucide-react';
import wolfVideoSrc from '../../loading/wolf_running_transparent.webm';
import aimhoundLogoSrc from '../../logos/Aimhound_logo.png';
import { PRELOADER_BOOT_LOGS } from '../../config/constants';
import { tacticalSound } from '../../utils/soundEffects';

interface WolfPreloaderProps {
  onComplete: () => void;
}

export const WolfPreloader: React.FC<WolfPreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wolfWrapRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const shockwaveRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);

  useEffect(() => {
    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });
    timelineRef.current = tl;

    tl.to(counter, {
      val: 100,
      duration: 4.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        const pct = Math.floor(counter.val);
        setProgress(pct);
        setLogIndex(Math.min(PRELOADER_BOOT_LOGS.length - 1, Math.floor((pct / 100) * PRELOADER_BOOT_LOGS.length)));

        if (videoRef.current) {
          videoRef.current.playbackRate = 1.0 + (counter.val / 100) * 0.85;
        }
        if (progressFillRef.current) {
          progressFillRef.current.style.width = `${counter.val}%`;
        }
      },
    })
      .to(
        wolfWrapRef.current,
        {
          scale: 1.32,
          filter: 'drop-shadow(0 0 48px rgba(255, 30, 39, 0.95)) brightness(1.35)',
          duration: 0.45,
          ease: 'power3.in',
        },
        '-=0.15'
      )
      .to(
        shockwaveRef.current,
        {
          opacity: 0.85,
          scale: 2.2,
          duration: 0.38,
          ease: 'power2.out',
        },
        '<'
      )
      .to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.inOut',
        },
        '-=0.1'
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  const toggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    tacticalSound.setEnabled(next);
    if (videoRef.current) {
      videoRef.current.muted = !next;
      if (next) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const handleSkip = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(0.92);
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#090A0F] px-8 py-7 select-none overflow-hidden"
    >
      {/* Background tactical grid & radial crimson pulse */}
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-35" />
      <div
        ref={shockwaveRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,30,39,0.55)_0%,rgba(255,30,39,0)_70%)] opacity-0"
      />

      {/* Top Bar: Brand Identity + Audio Toggle */}
      <div className="relative z-10 flex w-full max-w-[1440px] items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={aimhoundLogoSrc}
            alt="AIMHOUND"
            className="h-9 w-9 object-contain drop-shadow-[0_0_10px_rgba(255,30,39,0.5)]"
          />
          <span className="font-display text-lg font-bold tracking-[0.22em] text-white">
            AIMHOUND
          </span>
          <span className="ml-2 rounded border border-[#FF1E27]/40 bg-[#FF1E27]/10 px-2 py-0.5 font-mono-tech text-[10px] text-[#FF1E27]">
            ACT 0 // PRELOADER
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            data-magnetic
            onClick={toggleAudio}
            className={`flex items-center gap-2 border px-3.5 py-1.5 font-mono-tech text-xs tracking-wider transition-all duration-200 ${
              audioEnabled
                ? 'border-[#00F5D4] bg-[#00F5D4]/15 text-[#00F5D4] shadow-[0_0_16px_rgba(0,245,212,0.35)]'
                : 'border-[#FF1E27]/60 bg-[#FF1E27]/10 text-white hover:border-[#FF1E27] hover:bg-[#FF1E27]/25'
            }`}
          >
            {audioEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5 text-[#FF1E27]" />}
            <span>{audioEnabled ? 'HUNT AUDIO ARMED' : 'ENABLE HUNT AUDIO'}</span>
          </button>

          <button
            type="button"
            data-magnetic
            onClick={handleSkip}
            className="flex items-center gap-1.5 border border-white/15 bg-white/5 px-3 py-1.5 font-mono-tech text-[11px] text-gray-400 transition hover:border-white/40 hover:text-white"
          >
            <span>SKIP</span>
            <FastForward className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Center Stage: Running White Wolf Transparent WebM */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto">
        <div
          ref={wolfWrapRef}
          className="relative flex items-center justify-center w-[340px] sm:w-[460px] md:w-[540px] aspect-video"
        >
          <video
            ref={videoRef}
            src={wolfVideoSrc}
            autoPlay
            loop
            muted={!audioEnabled}
            playsInline
            className="h-full w-full object-contain wolf-video-aura"
          />
        </div>

        {/* Speed-Ramp Readout Pill */}
        <div className="mt-2 flex items-center gap-4 font-mono-tech text-[11px] tracking-widest text-gray-400">
          <span>
            VELOCITY:{' '}
            <strong className="text-[#FF1E27]">
              {(1.0 + (progress / 100) * 0.85).toFixed(2)}x
            </strong>
          </span>
          <span className="text-white/20">|</span>
          <span>
            3D GLB CACHE:{' '}
            <strong className="text-[#00F5D4]">
              {Math.min(5, Math.ceil((progress / 100) * 5))}/5 WEAPONS
            </strong>
          </span>
        </div>
      </div>

      {/* Bottom Telemetry Progress & Boot Log */}
      <div className="relative z-10 w-full max-w-xl">
        <div className="mb-2 flex items-end justify-between">
          <div className="font-mono-tech text-[11px] tracking-wider text-gray-300 truncate pr-4">
            <span className="text-[#FF1E27] mr-2">&gt;&gt;</span>
            {PRELOADER_BOOT_LOGS[logIndex]}
          </div>
          <div className="font-mono-tech text-2xl font-bold tracking-tight text-white">
            {String(progress).padStart(3, '0')}
            <span className="text-[#FF1E27]">%</span>
          </div>
        </div>

        <div className="h-1.5 w-full overflow-hidden bg-white/10 p-[1px]">
          <div
            ref={progressFillRef}
            className="h-full w-0 bg-gradient-to-r from-[#FF1E27] via-[#ff4d54] to-[#00F5D4] shadow-[0_0_16px_#FF1E27]"
          />
        </div>

        <div className="mt-2 flex justify-between font-mono-tech text-[10px] tracking-[0.2em] text-gray-500">
          <span>SYS.KERNEL // YOLOv11s</span>
          <span>//// AIMHOUND TACTICAL STAGE</span>
        </div>
      </div>
    </div>
  );
};
