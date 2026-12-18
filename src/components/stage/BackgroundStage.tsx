import React, { useEffect, useRef } from 'react';
import backgroundStencilSrc from '../../logos/background_design.png';

interface BackgroundStageProps {
  scrollPct: number;
}

interface AtmosphericParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  baseAlpha: number;
  phase: number;
  phaseSpeed: number;
  kind: 'ember' | 'dust' | 'spark' | 'bokeh';
}

export const BackgroundStage: React.FC<BackgroundStageProps> = ({ scrollPct }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollPctRef = useRef<number>(scrollPct);
  scrollPctRef.current = scrollPct;

  // Giant AIMHOUND stencil text is fully visible at 0% (HERO) and fades out smoothly by 19% scroll
  const heroTextOpacity = Math.max(0, Math.min(1, 1 - scrollPct / 19));
  const heroTextTranslateY = scrollPct * -1.25;

  // Atmospheric smoke intensifies slightly during Screen 2 (DETAILS) and Screen 3 (ABOUT)
  const smokeOpacity = scrollPct >= 18 && scrollPct <= 62 ? 0.76 : 0.48;

  // High-definition, subtle atmospheric particle system across the background & around the weapon
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const configureCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    configureCanvasSize();

    const isMobile = width < 768;
    const particleCount = isMobile ? 24 : 52;

    const createParticle = (): AtmosphericParticle => {
      // Concentrate ~65% of particles in the central weapon & hero corridor, ~35% across the full viewport
      const inWeaponCorridor = Math.random() < 0.65;
      const x = inWeaponCorridor
        ? width * (0.16 + Math.random() * 0.68)
        : width * (0.04 + Math.random() * 0.92);
      const y = inWeaponCorridor
        ? height * (0.18 + Math.random() * 0.62)
        : height * (0.06 + Math.random() * 0.88);

      const roll = Math.random();
      const kind: AtmosphericParticle['kind'] =
        roll < 0.42
          ? 'ember'
          : roll < 0.76
            ? 'dust'
            : roll < 0.9
              ? 'spark'
              : 'bokeh';

      return {
        x,
        y,
        radius:
          kind === 'bokeh'
            ? 7 + Math.random() * 9
            : kind === 'spark'
              ? 1.8 + Math.random() * 1.4
              : kind === 'ember'
                ? 1.8 + Math.random() * 2.1
                : 1.3 + Math.random() * 1.6,
        vx:
          kind === 'spark'
            ? (Math.random() - 0.35) * 0.42
            : (Math.random() - 0.46) * 0.24,
        vy:
          kind === 'spark'
            ? -0.28 - Math.random() * 0.36
            : -0.1 - Math.random() * 0.22,
        baseAlpha:
          kind === 'bokeh'
            ? 0.09 + Math.random() * 0.08
            : kind === 'spark'
              ? 0.65 + Math.random() * 0.28
              : kind === 'ember'
                ? 0.48 + Math.random() * 0.34
                : 0.32 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.014 + Math.random() * 0.02,
        kind,
      };
    };

    const particles: AtmosphericParticle[] = Array.from(
      { length: particleCount },
      createParticle
    );

    window.addEventListener('resize', configureCanvasSize, { passive: true });

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const currentScroll = scrollPctRef.current;
      // Visible throughout all sections, strongest in Hero (0-20%) and About (41-60%)
      const sectionVisibility =
        currentScroll <= 22
          ? 1.0
          : currentScroll >= 40 && currentScroll <= 62
            ? 0.92
            : 0.75;

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx + Math.sin(p.phase * 0.7) * 0.08;
          p.y += p.vy;
          p.phase += p.phaseSpeed;

          if (p.y < -20) {
            p.y = height + 16;
            p.x = width * (0.08 + Math.random() * 0.84);
          }
          if (p.x < -20) p.x = width + 16;
          if (p.x > width + 20) p.x = -16;
        }

        const gentlePulse = 0.72 + 0.28 * Math.sin(p.phase);
        const alpha = Math.min(1, p.baseAlpha * gentlePulse * sectionVisibility);

        ctx.save();

        if (p.kind === 'ember') {
          const grad = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.radius * 3.2
          );
          grad.addColorStop(0, `rgba(255, 110, 115, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.4, `rgba(255, 30, 39, ${(alpha * 0.75).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 30, 39, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'spark') {
          // Rising ember spark with subtle micro-streak
          ctx.strokeStyle = `rgba(255, 95, 75, ${(alpha * 0.85).toFixed(3)})`;
          ctx.lineWidth = p.radius * 0.9;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 8, p.y - p.vy * 8);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 220, 200, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 0.75, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'bokeh') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(255, 30, 39, ${alpha.toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 30, 39, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Crisp floating neutral dust mote
          const grad = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.radius * 2.2
          );
          grad.addColorStop(0, `rgba(240, 246, 255, ${alpha.toFixed(3)})`);
          grad.addColorStop(0.5, `rgba(200, 216, 240, ${(alpha * 0.5).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(200, 216, 240, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.removeEventListener('resize', configureCanvasSize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#090A0F]">
      {/* Studio radial spotlight & dark vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 58% at 50% 42%, #242936 0%, #13161F 48%, #08090D 100%)',
        }}
      />

      {/* Top-right studio volumetric light beam */}
      <div
        className="absolute -top-24 right-[14%] h-[500px] w-[600px] rotate-12 opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(160,175,205,0.05) 55%, transparent 75%)',
        }}
      />

      {/* Tactical Blueprint Grid + Crosshair "+" Intersections + Diagonal Construction Lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-25"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="tactical-grid" width="120" height="120" patternUnits="userSpaceOnUse">
            <path
              d="M 120 0 L 0 0 0 120"
              fill="none"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="1"
            />
            {/* Crosshair "+" at grid intersections */}
            <path
              d="M -4 0 L 4 0 M 0 -4 L 0 4 M 116 0 L 124 0 M 120 -4 L 120 4 M 0 116 L 0 124 M -4 120 L 4 120"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="1"
            />
          </pattern>

          {/* Hexagonal Blueprint Pattern for Right Side */}
          <pattern
            id="hex-blueprint"
            width="56"
            height="96"
            patternUnits="userSpaceOnUse"
            patternTransform="scale(1.15)"
          >
            <path
              d="M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z M28 96 L28 64"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#tactical-grid)" />
        <rect x="58%" y="5%" width="40%" height="70%" fill="url(#hex-blueprint)" />

        {/* Architectural Diagonal Construction Lines */}
        <line
          x1="14%"
          y1="14%"
          x2="34%"
          y2="52%"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <line
          x1="15%"
          y1="44%"
          x2="28%"
          y2="16%"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <line
          x1="68%"
          y1="14%"
          x2="86%"
          y2="46%"
          stroke="rgba(255,30,39,0.18)"
          strokeWidth="1"
        />
      </svg>

      {/* Subtle Wireframe Wolf Watermark (background_design.png) */}
      <img
        src={backgroundStencilSrc}
        alt=""
        className="absolute right-[8%] top-[10%] h-[54vh] w-[54vh] object-contain opacity-[0.035] mix-blend-screen select-none"
      />

      {/* LAYER 1 METALLIC "AIMHOUND" HERO HEADING (Reduced ~22% with responsive clamp, sits cleanly above/behind weapon) */}
      {heroTextOpacity > 0.01 && (
        <div
          className="absolute inset-x-0 top-[29%] sm:top-[31%] lg:top-[32%] -translate-y-1/2 flex flex-col items-center justify-center px-6 select-none"
          style={{
            opacity: heroTextOpacity,
            transform: `translate3d(0, calc(-50% + ${heroTextTranslateY}px), 0)`,
          }}
        >
          <h1 className="stencil-metal-text m-0 max-w-full text-center">
            AIMHOUND
          </h1>
          {/* Subtle Floor Reflection of AIMHOUND Heading */}
          <div
            aria-hidden="true"
            className="stencil-metal-reflection mt-1 max-w-full text-center"
          >
            AIMHOUND
          </div>
        </div>
      )}

      {/* Volumetric Studio Smoke / Mist Clouds Behind Weapon */}
      <div
        className="absolute inset-x-0 bottom-[16%] h-[38vh] transition-opacity duration-700"
        style={{
          opacity: smokeOpacity,
          background:
            'radial-gradient(ellipse 62% 48% at 42% 62%, rgba(168, 178, 195, 0.12) 0%, transparent 70%), radial-gradient(ellipse 52% 42% at 65% 68%, rgba(255, 30, 39, 0.05) 0%, transparent 72%)',
          filter: 'blur(24px)',
        }}
      />

      {/* Wet Dark Studio Asphalt / Slate Reflective Horizon Floor */}
      <div
        className="absolute inset-x-0 bottom-0 h-[26vh]"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,10,15,0) 0%, rgba(18,21,30,0.78) 28%, rgba(12,14,20,0.96) 62%, #06070B 100%)',
        }}
      >
        {/* Horizon Specular Line & Floor Reflection */}
        <div className="mx-auto mt-[6.8vh] h-[1px] w-[86%] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div
          className="mx-auto h-[15vh] w-[74%]"
          style={{
            background:
              'radial-gradient(ellipse 58% 36% at 50% 18%, rgba(255, 255, 255, 0.08) 0%, rgba(255, 30, 39, 0.035) 45%, transparent 80%)',
          }}
        />
      </div>

      {/* High-Definition Atmospheric Particle Canvas (Rendered above floor/smoke so embers & dust motes shine clearly) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Outer Viewport Frame Line & Corner Brackets */}
      <div className="absolute inset-3 sm:inset-4 border border-white/[0.06] pointer-events-none">
        <div className="absolute -left-[1px] -top-[1px] h-4 w-4 border-l-2 border-t-2 border-white/30" />
        <div className="absolute -right-[1px] -top-[1px] h-4 w-4 border-r-2 border-t-2 border-white/30" />
        <div className="absolute -bottom-[1px] -left-[1px] h-4 w-4 border-b-2 border-l-2 border-white/30" />
        <div className="absolute -bottom-[1px] -right-[1px] h-4 w-4 border-b-2 border-r-2 border-white/30" />
      </div>
    </div>
  );
};
