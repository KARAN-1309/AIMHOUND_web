import { useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';

export function useSmoothScroll(
  enabled: boolean,
  onScrollUpdate: (pct: number, velocity: number) => void
) {
  const lenisRef = useRef<Lenis | null>(null);
  const callbackRef = useRef(onScrollUpdate);
  callbackRef.current = onScrollUpdate;

  useEffect(() => {
    if (!enabled) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const emitCurrentScroll = (velocity = 0) => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const rawPct = (window.scrollY / maxScroll) * 100;
      const pct = Math.max(0, Math.min(100, rawPct));
      callbackRef.current(pct, velocity);
    };

    if (prefersReducedMotion) {
      const onNativeScroll = () => emitCurrentScroll(0);
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      window.addEventListener('resize', onNativeScroll, { passive: true });
      emitCurrentScroll(0);
      return () => {
        window.removeEventListener('scroll', onNativeScroll);
        window.removeEventListener('resize', onNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.18,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.78,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    const handleScroll = () => {
      emitCurrentScroll(lenis.velocity);
    };

    lenis.on('scroll', handleScroll);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Emit initial position
    handleScroll();

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled]);

  const scrollToPct = useCallback((targetPct: number) => {
    const clamped = Math.max(0, Math.min(100, targetPct));
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const targetY = (clamped / 100) * maxScroll;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (lenisRef.current && !prefersReducedMotion) {
      lenisRef.current.scrollTo(targetY, {
        duration: 1.2,
        easing: (t: number) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
      });
    } else {
      window.scrollTo({
        top: targetY,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, []);

  return { scrollToPct };
}
