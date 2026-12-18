import { useEffect } from 'react';
import { useGLTF } from '@react-three/drei';
import { WEAPON_MODEL_PATHS } from '../config/constants';

export function useWeaponPreloader() {
  useEffect(() => {
    Object.values(WEAPON_MODEL_PATHS).forEach((path) => {
      try {
        useGLTF.preload(path);
      } catch {
        // Preload will fallback to lazy load on mount
      }
    });
  }, []);
}
