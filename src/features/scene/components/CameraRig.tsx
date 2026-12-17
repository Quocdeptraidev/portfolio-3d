import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { type ComponentRef, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSceneKeyboardControls } from '@/features/scene/hooks';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { CAMERA_COMMANDS } from '@/shared/config/controls';
import { getHotspotById } from '@/shared/config/hotspots';
import { CAMERA_LIMITS, DEFAULT_CAMERA_PRESET } from '@/shared/constants/scene';

const Y_AXIS = new THREE.Vector3(0, 1, 0);
const tempOffset = new THREE.Vector3();

export function CameraRig() {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();

  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const cameraCommand = useSceneStore((state) => state.cameraCommand);

  const desiredPositionRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA_PRESET.position));
  const desiredTargetRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA_PRESET.target));
  const isTransitioningRef = useRef(false);
  const lastCommandSeqRef = useRef(0);

  // Kích hoạt bộ điều khiển phím tắt toàn cục (Q/E/R/T/Space/Esc/1-5)
  useSceneKeyboardControls();

  // Focus mượt khi chọn hoặc bỏ chọn một hotspot
  useEffect(() => {
    if (activeHotspot) {
      const hotspot = getHotspotById(activeHotspot);
      if (hotspot) {
        desiredPositionRef.current.set(...hotspot.camera.position);
        desiredTargetRef.current.set(...hotspot.camera.target);
        isTransitioningRef.current = true;
      }
    } else {
      desiredPositionRef.current.set(...DEFAULT_CAMERA_PRESET.position);
      desiredTargetRef.current.set(...DEFAULT_CAMERA_PRESET.target);
      isTransitioningRef.current = true;
    }
  }, [activeHotspot]);

  // Thực thi lệnh xoay / đặt lại từ useCameraController
  useEffect(() => {
    if (!cameraCommand || cameraCommand.seq === lastCommandSeqRef.current) {
      return;
    }
    lastCommandSeqRef.current = cameraCommand.seq;

    if (cameraCommand.type === CAMERA_COMMANDS.RESET) {
      desiredPositionRef.current.set(...DEFAULT_CAMERA_PRESET.position);
      desiredTargetRef.current.set(...DEFAULT_CAMERA_PRESET.target);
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
  }, [camera, cameraCommand]);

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
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={DEFAULT_CAMERA_PRESET.target}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={CAMERA_LIMITS.minDistance}
      maxDistance={CAMERA_LIMITS.maxDistance}
      minPolarAngle={CAMERA_LIMITS.minPolarAngle}
      maxPolarAngle={CAMERA_LIMITS.maxPolarAngle}
      onStart={() => {
        isTransitioningRef.current = false;
      }}
    />
  );
}
