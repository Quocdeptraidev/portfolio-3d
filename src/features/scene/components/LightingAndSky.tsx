import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { TIME_OF_DAY } from '@/shared/constants';
import { damp } from '@/shared/utils/math';

const DAY_BG = new THREE.Color('#d9dfd0');
const NIGHT_BG = new THREE.Color('#1d2630');

const DAY_SUN_COLOR = new THREE.Color('#fff1d6');
const NIGHT_MOON_COLOR = new THREE.Color('#9ec2ff');

const DAY_AMBIENT_COLOR = new THREE.Color('#fff8eb');
const NIGHT_AMBIENT_COLOR = new THREE.Color('#6e89a8');

const DAY_HEMI_SKY = new THREE.Color('#eef5e6');
const NIGHT_HEMI_SKY = new THREE.Color('#3b5578');
const DAY_HEMI_GROUND = new THREE.Color('#8d9b77');
const NIGHT_HEMI_GROUND = new THREE.Color('#1c2620');

const DAY_SUN_POS = new THREE.Vector3(12, 16, 10);
const NIGHT_MOON_POS = new THREE.Vector3(-10, 14, -8);
const CONVERGE_EPSILON = 0.002;

export function LightingAndSky() {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const isLowPerfMode = useSceneStore((state) => state.isLowPerfMode);
  const { scene, invalidate } = useThree();

  const initialIsDayRef = useRef(timeOfDay === TIME_OF_DAY.DAY);
  const initialIsDay = initialIsDayRef.current;
  const bgColorRef = useRef(new THREE.Color(initialIsDay ? DAY_BG : NIGHT_BG));
  const fogRef = useRef<THREE.Fog | null>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const warmLampRef = useRef<THREE.PointLight>(null);
  const prevTimeOfDayRef = useRef(timeOfDay);
  const isSettledRef = useRef(true);

  useEffect(() => {
    if (prevTimeOfDayRef.current === timeOfDay) return;
    prevTimeOfDayRef.current = timeOfDay;
    isSettledRef.current = false;
    invalidate();
  }, [invalidate, timeOfDay]);

  useEffect(() => {
    const bg = bgColorRef.current;
    const isMountDay = initialIsDayRef.current;
    const fog = new THREE.Fog(bg.getHex(), isMountDay ? 20 : 15, isMountDay ? 48 : 38);
    fogRef.current = fog;
    scene.background = bg;
    scene.fog = fog;

    return () => {
      scene.background = null;
      scene.fog = null;
      fogRef.current = null;
    };
  }, [scene]);

  useFrame((_, rawDelta) => {
    if (isSettledRef.current) return;

    const delta = Math.min(rawDelta, 0.1);
    const isDay = timeOfDay === TIME_OF_DAY.DAY;
    const speed = 3.2;
    const lerpFactor = 1 - Math.exp(-speed * delta);

    const targetDirIntensity = isDay ? 1.75 : 0.55;
    const targetLampIntensity = isDay ? 0.15 : 2.8;

    // Chuyển mượt màu nền và sương mù Đà Lạt
    const targetBg = isDay ? DAY_BG : NIGHT_BG;
    bgColorRef.current.lerp(targetBg, lerpFactor);
    if (fogRef.current) {
      fogRef.current.color.copy(bgColorRef.current);
      fogRef.current.near = damp(fogRef.current.near, isDay ? 20 : 15, speed, delta);
      fogRef.current.far = damp(fogRef.current.far, isDay ? 48 : 38, speed, delta);
    }

    // Ánh sáng môi trường tổng thể
    if (ambientRef.current) {
      ambientRef.current.intensity = damp(
        ambientRef.current.intensity,
        isDay ? 0.55 : 0.22,
        speed,
        delta,
      );
      ambientRef.current.color.lerp(isDay ? DAY_AMBIENT_COLOR : NIGHT_AMBIENT_COLOR, lerpFactor);
    }

    // Ánh sáng bán cầu trời / đất
    if (hemiRef.current) {
      hemiRef.current.intensity = damp(
        hemiRef.current.intensity,
        isDay ? 0.65 : 0.35,
        speed,
        delta,
      );
      hemiRef.current.color.lerp(isDay ? DAY_HEMI_SKY : NIGHT_HEMI_SKY, lerpFactor);
      hemiRef.current.groundColor.lerp(isDay ? DAY_HEMI_GROUND : NIGHT_HEMI_GROUND, lerpFactor);
    }

    // Mặt trời ban ngày ↔ Ánh trăng ban đêm (tối ưu shadow-mapSize 1024x1024 nhẹ GPU hơn 75%)
    if (dirLightRef.current) {
      dirLightRef.current.intensity = damp(
        dirLightRef.current.intensity,
        targetDirIntensity,
        speed,
        delta,
      );
      dirLightRef.current.color.lerp(isDay ? DAY_SUN_COLOR : NIGHT_MOON_COLOR, lerpFactor);
      dirLightRef.current.position.lerp(isDay ? DAY_SUN_POS : NIGHT_MOON_POS, lerpFactor);
    }

    // Đèn vàng ấm trong khu vực studio (sáng dần khi trời tối)
    if (warmLampRef.current) {
      warmLampRef.current.intensity = damp(
        warmLampRef.current.intensity,
        targetLampIntensity,
        speed,
        delta,
      );
    }

    const dirDone =
      !dirLightRef.current ||
      Math.abs(dirLightRef.current.intensity - targetDirIntensity) < CONVERGE_EPSILON;
    const lampDone =
      !warmLampRef.current ||
      Math.abs(warmLampRef.current.intensity - targetLampIntensity) < CONVERGE_EPSILON;
    if (dirDone && lampDone) {
      isSettledRef.current = true;
      return;
    }

    invalidate();
  });

  return (
    <>
      <ambientLight
        ref={ambientRef}
        intensity={initialIsDay ? 0.55 : 0.22}
        color={initialIsDay ? '#fff8eb' : '#6e89a8'}
      />
      <hemisphereLight
        ref={hemiRef}
        args={[
          initialIsDay ? '#eef5e6' : '#3b5578',
          initialIsDay ? '#8d9b77' : '#1c2620',
          initialIsDay ? 0.65 : 0.35,
        ]}
      />
      <directionalLight
        ref={dirLightRef}
        position={initialIsDay ? [12, 16, 10] : [-10, 14, -8]}
        intensity={initialIsDay ? 1.75 : 0.55}
        color={initialIsDay ? '#fff1d6' : '#9ec2ff'}
        castShadow={!isLowPerfMode}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-near={1}
        shadow-camera-far={45}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
      />
      <pointLight
        ref={warmLampRef}
        position={[0, 3.2, 0]}
        intensity={initialIsDay ? 0.15 : 2.8}
        color="#ffca7a"
        distance={14}
        decay={1.6}
      />
    </>
  );
}
