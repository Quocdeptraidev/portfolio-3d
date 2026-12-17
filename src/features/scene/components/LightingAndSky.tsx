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

export function LightingAndSky() {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const { scene } = useThree();

  const bgColorRef = useRef(new THREE.Color(DAY_BG));
  const fogRef = useRef<THREE.Fog | null>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const warmLampRef = useRef<THREE.PointLight>(null);

  useEffect(() => {
    const bg = bgColorRef.current;
    const fog = new THREE.Fog(bg.getHex(), 18, 46);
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
    const delta = Math.min(rawDelta, 0.1);
    const isDay = timeOfDay === TIME_OF_DAY.DAY;
    const speed = 3.2;
    const lerpFactor = 1 - Math.exp(-speed * delta);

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

    // Mặt trời ban ngày ↔ Ánh trăng ban đêm (có đổ bóng mềm)
    if (dirLightRef.current) {
      dirLightRef.current.intensity = damp(
        dirLightRef.current.intensity,
        isDay ? 1.75 : 0.55,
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
        isDay ? 0.15 : 2.8,
        speed,
        delta,
      );
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.55} color="#fff8eb" />
      <hemisphereLight ref={hemiRef} args={['#eef5e6', '#8d9b77', 0.65]} />
      <directionalLight
        ref={dirLightRef}
        position={[12, 16, 10]}
        intensity={1.75}
        color="#fff1d6"
        castShadow
        shadow-mapSize={[2048, 2048]}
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
        intensity={0.15}
        color="#ffca7a"
        distance={14}
        decay={1.6}
      />
    </>
  );
}
