import type { CameraPreset } from '@/shared/types/common';

export const DEFAULT_CAMERA_PRESET: CameraPreset = {
  position: [12, 10, 12],
  target: [0, 1, 0],
};

export const CAMERA_LIMITS = {
  minDistance: 6,
  monitorMinDistance: 1.5,
  maxDistance: 28,
  portraitMaxScale: 1.42,
  portraitCloseupScale: 1.12,
  minPolarAngle: Math.PI / 6,
  maxPolarAngle: Math.PI / 2.25,
  rotateStepRadians: Math.PI / 4,
} as const;
