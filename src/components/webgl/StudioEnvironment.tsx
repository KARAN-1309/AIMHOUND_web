import React from 'react';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';

interface StudioEnvironmentProps {
  scrollPct: number;
}

export const StudioEnvironment: React.FC<StudioEnvironmentProps> = ({ scrollPct }) => {
  const isAboutSection = scrollPct >= 40 && scrollPct <= 61;
  // Contact shadow is strongest on Screen 1 (HERO 0-20%) & Screen 3 (ABOUT 41-60%)
  const shadowOpacity = scrollPct <= 21 ? 0.76 : isAboutSection ? 0.62 : 0.35;
  // Keep About section lighting slightly balanced so expandable gun-part cards remain high-contrast
  const rimMultiplier = isAboutSection ? 0.88 : 1.0;

  return (
    <>
      {/* Elevated ambient fill for +20% shadow detail visibility */}
      <ambientLight intensity={0.92} color="#e4ecfa" />

      {/* Main Key Light (Top-Front Studio Softbox — crisp receiver & barrel definition) */}
      <directionalLight
        position={[2.6, 5.6, 4.8]}
        intensity={3.45 * rimMultiplier}
        color="#ffffff"
        castShadow
      />

      {/* Secondary Neutral Front-Bottom Fill (Reveals magazine, trigger guard & grip details) */}
      <directionalLight
        position={[0.5, -2.4, 3.8]}
        intensity={1.35}
        color="#dce6f7"
      />

      {/* Strong Neutral Edge Highlight Rim Light (Back-Top Silhouette Separation) */}
      <spotLight
        position={[-3.6, 4.5, -3.4]}
        angle={0.68}
        penumbra={0.75}
        intensity={5.2 * rimMultiplier}
        color="#f1f5f9"
      />

      {/* Restrained Red Rim Lighting (Back-Bottom Left Edge Illumination) */}
      <spotLight
        position={[-3.2, -2.1, -2.2]}
        angle={0.72}
        penumbra={0.85}
        intensity={3.4 * rimMultiplier}
        color="#FF1E27"
      />

      {/* Tactical Hound Crimson Under/Side Accent Glow */}
      <pointLight
        position={[-2.0, -1.25, 2.2]}
        intensity={2.35 * rimMultiplier}
        color="#FF1E27"
        distance={8.5}
      />

      {/* Subtle Red Rim Counter-Light near Stock / Rear Receiver */}
      <pointLight
        position={[3.0, -0.8, -1.8]}
        intensity={1.75 * rimMultiplier}
        color="#FF1E27"
        distance={7.5}
      />

      {/* Cool Neutral Right Edge Highlight Fill */}
      <pointLight
        position={[3.4, 1.5, 2.6]}
        intensity={2.15}
        color="#cbdcf7"
        distance={9.5}
      />

      {/* Procedural Self-Contained Studio Environment Reflections */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, -0.3, 0]}>
          {/* Overhead high-intensity studio strip for sharp top-rail speculars */}
          <Lightformer
            form="rect"
            intensity={5.4}
            rotation-x={Math.PI / 2}
            position={[0, 5, -1]}
            scale={[10, 2.6, 1]}
            color="#ffffff"
          />
          {/* Left cool metallic edge strip */}
          <Lightformer
            form="rect"
            intensity={3.5}
            rotation-y={Math.PI / 2}
            position={[-6, 2, 0]}
            scale={[8, 2.2, 1]}
            color="#e2ecff"
          />
          {/* Right restrained crimson rim strip for signature AimHound edge accent */}
          <Lightformer
            form="rect"
            intensity={2.85 * rimMultiplier}
            rotation-y={-Math.PI / 2}
            position={[6, 1, 1]}
            scale={[8, 2.0, 1]}
            color="#ff9ea3"
          />
          {/* Bottom subtle neutral bounce strip so lower receiver & grip never crush to black */}
          <Lightformer
            form="rect"
            intensity={1.65}
            rotation-x={-Math.PI / 2}
            position={[0, -4.5, 1]}
            scale={[9, 3, 1]}
            color="#cdd9ed"
          />
          {/* Front specular fill ring */}
          <Lightformer
            form="ring"
            intensity={2.25}
            position={[0, 1, 5]}
            scale={[4.2, 4.2, 1]}
            color="#ffffff"
          />
        </group>
      </Environment>

      {/* Studio Floor Contact Shadows */}
      <ContactShadows
        position={[0, -0.78, 0]}
        opacity={shadowOpacity}
        scale={10.5}
        blur={2.2}
        far={3.5}
        color="#000000"
      />
    </>
  );
};
