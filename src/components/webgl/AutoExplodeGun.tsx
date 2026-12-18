import React, { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import type { ExplosionZoneId, SoftwareFeatureHotspotId, WeaponId } from '../../types/weapon.types';
import { WEAPON_MODEL_PATHS } from '../../config/constants';
import { WEAPON_POSE_KEYFRAMES } from '../../config/cameraPoseTable';
import { buildExplodedWeaponAssembly } from '../../utils/glbExplosionEngine';
import { damp, evaluateWeaponPoseAtScroll } from '../../utils/mathInterpolation';
import { WeaponRecoilSpline } from './WeaponRecoilSpline';

interface AutoExplodeGunProps {
  activeWeapon: WeaponId;
  scrollPct: number;
  activeHotspot: SoftwareFeatureHotspotId | null;
  hoveredHotspot: SoftwareFeatureHotspotId | null;
}

const HOTSPOT_EMISSIVE_COLOR = new THREE.Color('#FF1E27');
const GLITCH_CYAN_COLOR = new THREE.Color('#00F5D4');
const DEFAULT_RIM_EMISSIVE_COLOR = new THREE.Color('#2a080a');

export const AutoExplodeGun: React.FC<AutoExplodeGunProps> = ({
  activeWeapon,
  scrollPct,
  activeHotspot,
  hoveredHotspot,
}) => {
  const outerGroupRef = useRef<THREE.Group | null>(null);
  const prevWeaponRef = useRef<WeaponId>(activeWeapon);
  const switchGlitchIntensityRef = useRef<number>(0);

  const modelPath = WEAPON_MODEL_PATHS[activeWeapon];
  const gltf = useGLTF(modelPath);

  const assembly = useMemo(() => {
    return buildExplodedWeaponAssembly(gltf.scene);
  }, [gltf.scene]);

  // Trigger a crisp 3D mesh & material digital glitch burst whenever activeWeapon changes
  useEffect(() => {
    if (prevWeaponRef.current === activeWeapon) return;
    prevWeaponRef.current = activeWeapon;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      switchGlitchIntensityRef.current = 1.0;
    }
  }, [activeWeapon]);

  const effectiveHotspot: ExplosionZoneId | null = hoveredHotspot ?? activeHotspot;

  useFrame((state, delta) => {
    const pose = evaluateWeaponPoseAtScroll(scrollPct, WEAPON_POSE_KEYFRAMES);
    const smooth = 1 - Math.exp(-10 * Math.min(delta, 0.1));

    // Decay 3D weapon switch glitch intensity over ~420ms
    if (switchGlitchIntensityRef.current > 0.005) {
      switchGlitchIntensityRef.current = Math.max(
        0,
        switchGlitchIntensityRef.current - delta * 2.45
      );
    } else {
      switchGlitchIntensityRef.current = 0;
    }
    const glitch = switchGlitchIntensityRef.current;

    // Restrained pointer parallax
    const pointerX = state.pointer.x * 0.045;
    const pointerY = state.pointer.y * 0.032;

    // Stepped digital horizontal slice jitter on outer group during weapon switch glitch
    const glitchJitterX =
      glitch > 0
        ? Math.round(Math.sin(state.clock.elapsedTime * 115) * 3) * 0.038 * glitch
        : 0;
    const glitchJitterY =
      glitch > 0
        ? Math.round(Math.cos(state.clock.elapsedTime * 88) * 2) * 0.018 * glitch
        : 0;

    if (outerGroupRef.current) {
      outerGroupRef.current.position.x =
        damp(
          outerGroupRef.current.position.x,
          pose.position[0] + pointerX,
          9.5,
          delta
        ) + glitchJitterX;
      outerGroupRef.current.position.y =
        damp(
          outerGroupRef.current.position.y,
          pose.position[1] + pointerY + Math.sin(state.clock.elapsedTime * 1.5) * 0.012,
          9.5,
          delta
        ) + glitchJitterY;
      outerGroupRef.current.position.z = damp(
        outerGroupRef.current.position.z,
        pose.position[2],
        9.5,
        delta
      );

      outerGroupRef.current.rotation.x = damp(
        outerGroupRef.current.rotation.x,
        pose.rotation[0] - pointerY * 0.28,
        9.5,
        delta
      );
      outerGroupRef.current.rotation.y = damp(
        outerGroupRef.current.rotation.y,
        pose.rotation[1] + pointerX * 0.36 + glitch * 0.12 * Math.sin(state.clock.elapsedTime * 75),
        9.5,
        delta
      );
      outerGroupRef.current.rotation.z = damp(
        outerGroupRef.current.rotation.z,
        pose.rotation[2],
        9.5,
        delta
      );

      const targetScale = pose.scaleMultiplier;
      const nextScale = damp(outerGroupRef.current.scale.y, targetScale, 9.5, delta);

      // Give OPERATOR Sniper a sleek elongated long-barrel profile compared to WARDEN DMR
      if (activeWeapon === 'OPERATOR') {
        outerGroupRef.current.scale.set(
          nextScale * 1.12,
          nextScale * 0.94,
          nextScale * 0.92
        );
      } else {
        outerGroupRef.current.scale.setScalar(nextScale);
      }
    }

    // Interpolate all anatomical explosion zones smoothly (About section: 41% - 60%)
    const isAboutScreen = scrollPct >= 40 && scrollPct <= 61;
    const pulseWave = 1 + Math.sin(state.clock.elapsedTime * 5.2) * 0.08;

    let zoneIdx = 0;
    for (const part of assembly.zoneGroups) {
      zoneIdx++;
      const isZoneSelected =
        isAboutScreen &&
        effectiveHotspot !== null &&
        (effectiveHotspot === part.zone ||
          (effectiveHotspot === 'UPPER_RECEIVER' && part.zone === 'LOWER_RECEIVER'));

      const boostMultiplier = isZoneSelected ? 1.22 * pulseWave : 1.0;
      // During weapon switch glitch, briefly slice-separate the 7 weapon sub-parts!
      const glitchExplodePulse =
        glitch > 0
          ? glitch * 0.26 * Math.sin(state.clock.elapsedTime * 90 + zoneIdx * 1.7)
          : 0;
      const effectiveExplode = pose.explodeProgress * boostMultiplier + glitchExplodePulse;

      const targetPos = part.baseLocalPos
        .clone()
        .addScaledVector(part.worldOffset, effectiveExplode);

      if (glitch > 0) {
        // Horizontal slice displacement per gun component during weapon switch
        targetPos.x +=
          Math.sin(state.clock.elapsedTime * 110 + zoneIdx * 2.3) * 0.14 * glitch;
      }

      part.object.position.lerp(targetPos, glitch > 0 ? 0.65 : smooth);
      part.object.rotation.z = THREE.MathUtils.lerp(
        part.object.rotation.z,
        part.baseLocalRot.z + part.rotZOffset * effectiveExplode,
        smooth
      );

      // Update zone material emissive highlight for active software hotspot OR weapon-switch glitch surge
      const mats = assembly.zoneMaterials.get(part.zone);
      if (mats) {
        if (glitch > 0.05) {
          const useCyan =
            Math.sin(state.clock.elapsedTime * 95 + zoneIdx * 1.9) > 0.15;
          const glitchColor = useCyan ? GLITCH_CYAN_COLOR : HOTSPOT_EMISSIVE_COLOR;
          for (const mat of mats) {
            mat.emissive.copy(glitchColor);
            mat.emissiveIntensity = 0.95 * glitch;
          }
        } else {
          const targetEmissiveIntensity = isZoneSelected ? 0.26 : 0.03;
          const targetColor = isZoneSelected
            ? HOTSPOT_EMISSIVE_COLOR
            : DEFAULT_RIM_EMISSIVE_COLOR;
          for (const mat of mats) {
            mat.emissive.lerp(targetColor, smooth);
            mat.emissiveIntensity = THREE.MathUtils.lerp(
              mat.emissiveIntensity,
              targetEmissiveIntensity,
              smooth
            );
          }
        }
      }
    }
  });

  const showRecoilSpline =
    scrollPct >= 40 && scrollPct <= 61 && effectiveHotspot === 'BARREL';

  return (
    <group ref={outerGroupRef}>
      <primitive object={assembly.rootGroup} />
      {showRecoilSpline && <WeaponRecoilSpline activeWeapon={activeWeapon} />}
    </group>
  );
};
