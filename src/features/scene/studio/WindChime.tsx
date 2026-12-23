import { type ThreeEvent, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { isBackgroundSceneOccluded, useSceneStore } from '@/features/scene/store/useSceneStore';
import { SCENE_PROP_IDS } from '@/shared/constants';
import { damp } from '@/shared/utils/math';
import { playWindChimeSound } from '../utils/windChimeAudio';

interface ChimeTubeSpec {
  x: number;
  z: number;
  length: number;
  phase: number;
}

const TUBE_RADIUS = 0.092;
const TUBE_LENGTHS = [0.24, 0.28, 0.32, 0.36, 0.3] as const;

const CHIME_TUBES: ChimeTubeSpec[] = TUBE_LENGTHS.map((length, index) => {
  const angle = (index / TUBE_LENGTHS.length) * Math.PI * 2;
  return {
    x: Math.cos(angle) * TUBE_RADIUS,
    z: Math.sin(angle) * TUBE_RADIUS,
    length,
    phase: index * 1.15,
  };
});

const CHIME_ANCHOR_POS: [number, number, number] = [2.22, 3.05, -1.25];

export function WindChime() {
  const isPaused = useSceneStore((state) => state.isPaused);
  const isLowPerfMode = useSceneStore((state) => state.isLowPerfMode);
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const setHoveredProp = useSceneStore((state) => state.setHoveredProp);
  const [isHovered, setIsHovered] = useState(false);

  const assemblyRef = useRef<THREE.Group>(null);
  const sailRef = useRef<THREE.Group>(null);
  const tubeRefs = useRef<Array<THREE.Group | null>>([]);
  const elapsedRef = useRef(0);
  const gustEnergyRef = useRef(0);

  const materials = useMemo(
    () => ({
      wood: new THREE.MeshStandardMaterial({ color: '#7d5a3b', roughness: 0.82 }),
      cord: new THREE.MeshStandardMaterial({ color: '#4d3726', roughness: 0.92 }),
      brass: new THREE.MeshStandardMaterial({
        color: '#d8b46c',
        roughness: 0.32,
        metalness: 0.68,
      }),
      sail: new THREE.MeshStandardMaterial({ color: '#efe3c8', roughness: 0.85 }),
      sailTrim: new THREE.MeshStandardMaterial({ color: '#c4744b', roughness: 0.78 }),
      hitbox: new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [materials]);

  useEffect(() => {
    if (!isHovered) return;
    document.body.style.cursor = 'pointer';
    setHoveredProp(SCENE_PROP_IDS.WIND_CHIME);
    return () => {
      document.body.style.cursor = 'auto';
      setHoveredProp(null);
    };
  }, [isHovered, setHoveredProp]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1);
    const hasGust = gustEnergyRef.current > 0.004;
    if ((isPaused || isLowPerfMode || isBackgroundSceneOccluded(activeHotspot)) && !hasGust) {
      return;
    }

    elapsedRef.current += delta;
    const t = elapsedRef.current;

    gustEnergyRef.current = damp(gustEnergyRef.current, 0, 1.85, delta);
    const gust = gustEnergyRef.current;
    const hoverBoost = isHovered ? 0.035 : 0;

    const swayZ = Math.sin(t * 1.45) * (0.045 + hoverBoost) + Math.sin(t * 6.4) * gust * 0.24;
    const swayX = Math.cos(t * 1.15) * (0.03 + hoverBoost * 0.7) + Math.cos(t * 5.2) * gust * 0.16;

    const assembly = assemblyRef.current;
    if (assembly) {
      assembly.rotation.z = swayZ;
      assembly.rotation.x = swayX;
    }

    const sail = sailRef.current;
    if (sail) {
      sail.rotation.z = Math.sin(t * 2.1 - 0.6) * 0.08 + Math.sin(t * 7.8) * gust * 0.35;
      sail.rotation.y = Math.sin(t * 0.9) * 0.45 + gust * 1.1;
    }

    for (let i = 0; i < CHIME_TUBES.length; i++) {
      const tube = tubeRefs.current[i];
      if (!tube) continue;
      const phase = CHIME_TUBES[i].phase;
      tube.rotation.z = Math.sin(t * 3.1 + phase) * (0.025 + gust * 0.2);
      tube.rotation.x = Math.cos(t * 2.7 + phase) * (0.02 + gust * 0.15);
    }
  });

  const handleChimeClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    gustEnergyRef.current = Math.min(1.4, gustEnergyRef.current + 0.95);
    playWindChimeSound();
  };

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setIsHovered(true);
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setIsHovered(false);
  };

  return (
    <group
      name="wind-chime"
      position={CHIME_ANCHOR_POS}
      onClick={handleChimeClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Móc gỗ gắn trực tiếp lên mép mái hiên */}
      <mesh position={[0, -0.02, 0]} material={materials.wood}>
        <cylinderGeometry args={[0.022, 0.022, 0.05, 8]} />
      </mesh>

      {/* Cụm chuông gió lắc lư theo điểm treo trên cùng */}
      <group ref={assemblyRef} position={[0, -0.04, 0]}>
        {/* Dây treo chính */}
        <mesh position={[0, -0.09, 0]} material={materials.cord}>
          <cylinderGeometry args={[0.006, 0.006, 0.18, 6]} />
        </mesh>

        {/* Đĩa gỗ tròn giữ 5 ống chuông */}
        <mesh position={[0, -0.18, 0]} castShadow material={materials.wood}>
          <cylinderGeometry args={[0.125, 0.125, 0.032, 16]} />
        </mesh>

        {/* 5 ống chuông đồng dài ngắn khác nhau */}
        {CHIME_TUBES.map((tube, idx) => (
          <group
            key={idx}
            ref={(el) => {
              tubeRefs.current[idx] = el;
            }}
            position={[tube.x, -0.195, tube.z]}
          >
            {/* Dây nhỏ nối từ đĩa gỗ xuống ống */}
            <mesh position={[0, -0.035, 0]} material={materials.cord}>
              <cylinderGeometry args={[0.0035, 0.0035, 0.07, 5]} />
            </mesh>
            {/* Thân ống chuông đồng ánh vàng ấm */}
            <mesh position={[0, -0.07 - tube.length / 2, 0]} castShadow material={materials.brass}>
              <cylinderGeometry args={[0.015, 0.015, tube.length, 10]} />
            </mesh>
          </group>
        ))}

        {/* Dây giữa nối đĩa gỗ xuống quả lắc và thẻ đón gió */}
        <mesh position={[0, -0.44, 0]} material={materials.cord}>
          <cylinderGeometry args={[0.0045, 0.0045, 0.5, 6]} />
        </mesh>

        {/* Quả lắc gỗ tròn ở giữa các ống chuông */}
        <mesh position={[0, -0.46, 0]} castShadow material={materials.wood}>
          <cylinderGeometry args={[0.045, 0.045, 0.024, 12]} />
        </mesh>

        {/* Thẻ đón gió (tanzaku gỗ kem viền nâu đất) xoay nhẹ theo gió */}
        <group ref={sailRef} position={[0, -0.69, 0]}>
          <mesh position={[0, -0.12, 0]} castShadow material={materials.sail}>
            <boxGeometry args={[0.078, 0.24, 0.012]} />
          </mesh>
          <mesh position={[0, -0.21, 0]} material={materials.sailTrim}>
            <boxGeometry args={[0.08, 0.03, 0.014]} />
          </mesh>
        </group>

        {/* Hitbox vô hình giúp click dễ dàng ngay cả khi ở góc nhìn toàn cảnh */}
        <mesh position={[0, -0.48, 0]} material={materials.hitbox}>
          <cylinderGeometry args={[0.22, 0.22, 0.96, 8]} />
        </mesh>
      </group>
    </group>
  );
}
