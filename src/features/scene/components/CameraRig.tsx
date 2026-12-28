import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { type ComponentRef, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSceneKeyboardControls } from '@/features/scene/hooks';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { CAMERA_COMMANDS } from '@/shared/config/controls';
import { getHotspotById } from '@/shared/config/hotspots';
import { HOTSPOT_IDS } from '@/shared/constants';
import { CAMERA_LIMITS, DEFAULT_CAMERA_PRESET } from '@/shared/constants/scene';
import type { CameraPreset, HotspotId } from '@/shared/types/common';
import { clamp } from '@/shared/utils/math';

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const tempOffset = new THREE.Vector3();
const CLOSEUP_HOTSPOTS = new Set<HotspotId>([
  HOTSPOT_IDS.PROJECTS,
  HOTSPOT_IDS.SKILLS,
  HOTSPOT_IDS.EXPERIENCE,
]);

function resolveCameraPreset(activeHotspot: HotspotId | null): CameraPreset {
  if (!activeHotspot) return DEFAULT_CAMERA_PRESET;
  return getHotspotById(activeHotspot)?.camera ?? DEFAULT_CAMERA_PRESET;
}

function getPortraitDistanceScale(aspect: number, isCloseup: boolean): number {
  if (aspect >= 1) return 1;
  const maxScale = isCloseup ? CAMERA_LIMITS.portraitCloseupScale : CAMERA_LIMITS.portraitMaxScale;
  return clamp(1 / Math.sqrt(Math.max(aspect, 0.35)), 1, maxScale);
}

function applyPresetWithResponsiveScale(
  preset: CameraPreset,
  aspect: number,
  isCloseup: boolean,
  outPosition: THREE.Vector3,
  outTarget: THREE.Vector3,
): void {
  outTarget.set(...preset.target);
  outPosition.set(...preset.position);

  const scale = getPortraitDistanceScale(aspect, isCloseup);
  if (scale === 1) return;

  tempOffset.subVectors(outPosition, outTarget).multiplyScalar(scale);
  outPosition.copy(outTarget).add(tempOffset);
}

export function CameraRig() {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera, size, invalidate } = useThree();

  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const cameraCommand = useSceneStore((state) => state.cameraCommand);

  const desiredPositionRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA_PRESET.position));
  const desiredTargetRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA_PRESET.target));
  const isTransitioningRef = useRef(false);
  const lastCommandSeqRef = useRef(0);

  const aspect = size.height > 0 ? size.width / size.height : 1;
  const isCloseupFocus = activeHotspot !== null && CLOSEUP_HOTSPOTS.has(activeHotspot);

  // Kích hoạt bộ điều khiển phím tắt toàn cục (Q/E/R/T/Space/Esc/1-5)
  useSceneKeyboardControls();

  // Focus mượt khi chọn/bỏ chọn hotspot hoặc đổi tỉ lệ khung hình (mobile dọc <-> ngang)
  useEffect(() => {
    const preset = resolveCameraPreset(activeHotspot);
    applyPresetWithResponsiveScale(
      preset,
      aspect,
      isCloseupFocus,
      desiredPositionRef.current,
      desiredTargetRef.current,
    );
    isTransitioningRef.current = true;
  }, [activeHotspot, aspect, isCloseupFocus]);

  // Thực thi lệnh xoay / đặt lại từ useCameraController
  useEffect(() => {
    if (!cameraCommand || cameraCommand.seq === lastCommandSeqRef.current) {
      return;
    }
    lastCommandSeqRef.current = cameraCommand.seq;

    if (cameraCommand.type === CAMERA_COMMANDS.RESET) {
      applyPresetWithResponsiveScale(
        DEFAULT_CAMERA_PRESET,
        aspect,
        false,
        desiredPositionRef.current,
        desiredTargetRef.current,
      );
      isTransitioningRef.current = true;
      return;
    }

    const angle =
      cameraCommand.type === CAMERA_COMMANDS.ROTATE_LEFT
        ? -CAMERA_LIMITS.rotateStepRadians
        : CAMERA_LIMITS.rotateStepRadians;

    const currentTarget = isTransitioningRef.current
      ? desiredTargetRef.current
      : (controlsRef.current?.target ?? desiredTargetRef.current);
    const currentPos = isTransitioningRef.current ? desiredPositionRef.current : camera.position;

    tempOffset.subVectors(currentPos, currentTarget).applyAxisAngle(Y_AXIS, angle);
    desiredTargetRef.current.copy(currentTarget);
    desiredPositionRef.current.copy(currentTarget).add(tempOffset);
    isTransitioningRef.current = true;
  }, [aspect, camera, cameraCommand]);

  useFrame((_, rawDelta) => {
    const controls = controlsRef.current;
    if (!controls || !isTransitioningRef.current) return;

    const delta = Math.min(rawDelta, 0.1);
    const alpha = 1 - Math.exp(-5.5 * delta);

    camera.position.lerp(desiredPositionRef.current, alpha);
    controls.target.lerp(desiredTargetRef.current, alpha);
    controls.update();

    const posDone = camera.position.distanceTo(desiredPositionRef.current) < 0.03;
    const targetDone = controls.target.distanceTo(desiredTargetRef.current) < 0.02;
    if (posDone && targetDone) {
      isTransitioningRef.current = false;
      return;
    }

    invalidate();
  });

  const activeMinDistance = isCloseupFocus
    ? CAMERA_LIMITS.monitorMinDistance
    : CAMERA_LIMITS.minDistance;

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={DEFAULT_CAMERA_PRESET.target}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={activeMinDistance}
      maxDistance={CAMERA_LIMITS.maxDistance}
      minPolarAngle={CAMERA_LIMITS.minPolarAngle}
      maxPolarAngle={CAMERA_LIMITS.maxPolarAngle}
      onStart={() => {
        isTransitioningRef.current = false;
      }}
    />
  );
}
