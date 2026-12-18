import * as THREE from 'three';
import type { WeaponPoseKeyframe } from '../types/weapon.types';

export function damp(current: number, target: number, lambda: number, delta: number): number {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * Math.min(delta, 0.1)));
}

export function smoothstep01(t: number): number {
  const x = THREE.MathUtils.clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

export interface SectionTransitionStyle {
  visible: boolean;
  isVisible: boolean;
  opacity: number;
  translateY: number;
}

/**
  * Computes coordinated, predictable scroll-linked entrance and exit transitions
  * so sections glide smoothly in both forward and reverse scrolling directions.
  */
export function computeSectionTransition(
  scrollPct: number,
  startPct: number,
  endPct: number,
  fadeSpan = 4.5
): SectionTransitionStyle {
  if (scrollPct < startPct - fadeSpan || scrollPct > endPct + fadeSpan) {
    return { visible: false, isVisible: false, opacity: 0, translateY: 20 };
  }

  let opacity = 1;
  let translateY = 0;

  // Entrance ramp
  if (startPct > 0 && scrollPct < startPct + fadeSpan) {
    const t = smoothstep01((scrollPct - (startPct - fadeSpan * 0.5)) / (fadeSpan * 1.5));
    opacity = t;
    translateY = (1 - t) * 18;
  }

  // Exit ramp
  if (endPct < 100 && scrollPct > endPct - fadeSpan) {
    const t = smoothstep01(((endPct + fadeSpan * 0.5) - scrollPct) / (fadeSpan * 1.5));
    opacity = Math.min(opacity, t);
    translateY = -(1 - t) * 16;
  }

  const isVisible = opacity > 0.01;
  return {
    visible: isVisible,
    isVisible,
    opacity,
    translateY,
  };
}

export interface InterpolatedPose {
  position: [number, number, number];
  rotation: [number, number, number];
  scaleMultiplier: number;
  explodeProgress: number;
  yawDegrees: number;
}

export function evaluateWeaponPoseAtScroll(
  scrollPct: number,
  keyframes: WeaponPoseKeyframe[]
): InterpolatedPose {
  const clamped = THREE.MathUtils.clamp(scrollPct, 0, 100);

  if (keyframes.length === 0) {
    return {
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scaleMultiplier: 1,
      explodeProgress: 0,
      yawDegrees: 0,
    };
  }

  if (clamped <= keyframes[0].scrollPct) {
    const k = keyframes[0];
    return {
      position: [...k.position],
      rotation: [...k.rotation],
      scaleMultiplier: k.scaleMultiplier,
      explodeProgress: k.explodeProgress,
      yawDegrees: k.yawDegrees,
    };
  }

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (clamped >= a.scrollPct && clamped <= b.scrollPct) {
      const span = Math.max(0.0001, b.scrollPct - a.scrollPct);
      const rawT = (clamped - a.scrollPct) / span;
      const t = smoothstep01(rawT);

      return {
        position: [
          THREE.MathUtils.lerp(a.position[0], b.position[0], t),
          THREE.MathUtils.lerp(a.position[1], b.position[1], t),
          THREE.MathUtils.lerp(a.position[2], b.position[2], t),
        ],
        rotation: [
          THREE.MathUtils.lerp(a.rotation[0], b.rotation[0], t),
          THREE.MathUtils.lerp(a.rotation[1], b.rotation[1], t),
          THREE.MathUtils.lerp(a.rotation[2], b.rotation[2], t),
        ],
        scaleMultiplier: THREE.MathUtils.lerp(a.scaleMultiplier, b.scaleMultiplier, t),
        explodeProgress: THREE.MathUtils.lerp(a.explodeProgress, b.explodeProgress, t),
        yawDegrees: THREE.MathUtils.lerp(a.yawDegrees, b.yawDegrees, t),
      };
    }
  }

  const last = keyframes[keyframes.length - 1];
  return {
    position: [...last.position],
    rotation: [...last.rotation],
    scaleMultiplier: last.scaleMultiplier,
    explodeProgress: last.explodeProgress,
    yawDegrees: last.yawDegrees,
  };
}
