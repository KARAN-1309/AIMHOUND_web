import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Line } from '@react-three/drei';
import type { WeaponId } from '../../types/weapon.types';

interface WeaponRecoilSplineProps {
  activeWeapon: WeaponId;
}

export const WeaponRecoilSpline: React.FC<WeaponRecoilSplineProps> = ({ activeWeapon }) => {
  const { points, colors } = useMemo(() => {
    const spreadScale =
      activeWeapon === 'VANDAL'
        ? 1.0
        : activeWeapon === 'PHANTOM'
          ? 0.78
          : activeWeapon === 'SPECTRE'
            ? 1.25
            : 0.45;

    // 3D T-shaped Valorant recoil spray curve starting near muzzle (-2.1, 0.15, 0)
    const rawControlPoints = [
      new THREE.Vector3(-2.15, 0.12, 0.0),
      new THREE.Vector3(-2.22, 0.32, 0.04 * spreadScale),
      new THREE.Vector3(-2.28, 0.58, -0.05 * spreadScale),
      new THREE.Vector3(-2.34, 0.86, 0.08 * spreadScale),
      new THREE.Vector3(-2.38, 1.12, 0.28 * spreadScale),
      new THREE.Vector3(-2.40, 1.18, -0.32 * spreadScale),
      new THREE.Vector3(-2.42, 1.22, 0.36 * spreadScale),
    ];

    const curve = new THREE.CatmullRomCurve3(rawControlPoints);
    const sampled = curve.getPoints(48);
    const colArray: [number, number, number][] = sampled.map((_, idx) => {
      const t = idx / (sampled.length - 1);
      if (t < 0.45) return [0.0, 0.96, 0.83]; // Radiant Cyan (First 7 controllable bullets)
      if (t < 0.75) return [1.0, 0.72, 0.0]; // Spike Amber (Vertical climb transition)
      return [1.0, 0.12, 0.15]; // Hound Crimson (Horizontal T-sway)
    });

    return { points: sampled, colors: colArray };
  }, [activeWeapon]);

  return (
    <group>
      <Line
        points={points}
        vertexColors={colors}
        lineWidth={3.2}
        transparent
        opacity={0.95}
      />
      {/* Muzzle Origin Telemetry Ring */}
      <mesh position={[-2.15, 0.12, 0]} rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[0.08, 0.11, 24]} />
        <meshBasicMaterial color="#00F5D4" side={THREE.DoubleSide} />
      </mesh>
      {/* Peak Recoil Vector Target Node */}
      <mesh position={points[points.length - 1]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#FF1E27" />
      </mesh>
    </group>
  );
};
