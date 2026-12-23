import { type ThreeEvent, useFrame } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { SCENE_PROP_IDS } from '@/shared/constants';
import { damp } from '@/shared/utils/math';

const HYDRANGEA_BLOOMS: Array<{ pos: [number, number, number]; color: string; r: number }> = [
  { pos: [-0.45, 0.34, -0.12], color: '#8eb6d9', r: 0.16 },
  { pos: [-0.22, 0.38, 0.14], color: '#b49fd6', r: 0.14 },
  { pos: [0.05, 0.32, -0.15], color: '#9cc2e3', r: 0.15 },
  { pos: [0.34, 0.36, 0.1], color: '#c4b0e0', r: 0.16 },
  { pos: [0.52, 0.31, -0.12], color: '#86acd1', r: 0.13 },
];

const WATER_DROPLET_OFFSETS: Array<[number, number, number]> = [
  [-0.42, 0.42, 0.08],
  [-0.36, 0.36, 0.14],
  [-0.3, 0.4, 0.04],
  [-0.24, 0.34, 0.1],
];

const WATERING_DURATION_SECONDS = 1.9;
const CAN_REST_POS: [number, number, number] = [-0.95, 0.15, 0.28];
const CAN_POUR_POS: [number, number, number] = [-0.62, 0.62, 0.12];

function getBloomTargetScale(isWatering: boolean, isHovered: boolean, pulse: number): number {
  if (isWatering) return 1.14 + pulse;
  if (isHovered) return 1.05;
  return 1;
}

export function GardenPatch() {
  const setHoveredProp = useSceneStore((state) => state.setHoveredProp);
  const [isHovered, setIsHovered] = useState(false);
  const wateringRemainingRef = useRef(0);
  const elapsedRef = useRef(0);

  const wateringCanRef = useRef<THREE.Group>(null);
  const dropletsRef = useRef<THREE.Group>(null);
  const bloomGroupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (!isHovered) return;
    document.body.style.cursor = 'pointer';
    setHoveredProp(SCENE_PROP_IDS.GARDEN_PATCH);
    return () => {
      document.body.style.cursor = 'auto';
      setHoveredProp(null);
    };
  }, [isHovered, setHoveredProp]);

  useFrame((_, rawDelta) => {
    const isWatering = wateringRemainingRef.current > 0;
    const can = wateringCanRef.current;
    const blooms = bloomGroupRef.current;

    const canAtRest =
      !can ||
      (Math.abs(can.position.x - CAN_REST_POS[0]) < 0.002 &&
        Math.abs(can.position.y - CAN_REST_POS[1]) < 0.002 &&
        Math.abs(can.rotation.z) < 0.002);
    const bloomsAtRest = !blooms || Math.abs(blooms.scale.y - 1) < 0.002;
    if (!isWatering && !isHovered && canAtRest && bloomsAtRest) return;

    const delta = Math.min(rawDelta, 0.1);
    elapsedRef.current += delta;

    if (isWatering) {
      wateringRemainingRef.current = Math.max(0, wateringRemainingRef.current - delta);
    }

    if (can) {
      const targetPos = isWatering ? CAN_POUR_POS : CAN_REST_POS;
      const targetRotZ = isWatering ? -0.52 : 0;
      const targetRotY = isWatering ? 0.15 : 0.5;

      can.position.x = damp(can.position.x, targetPos[0], 6.5, delta);
      can.position.y = damp(can.position.y, targetPos[1], 6.5, delta);
      can.position.z = damp(can.position.z, targetPos[2], 6.5, delta);
      can.rotation.z = damp(can.rotation.z, targetRotZ, 7, delta);
      can.rotation.y = damp(can.rotation.y, targetRotY, 7, delta);
    }

    const droplets = dropletsRef.current;
    if (droplets) {
      droplets.visible = isWatering;
    }
    if (droplets && isWatering) {
      const fallCycle = (elapsedRef.current * 4.2) % 1;
      droplets.position.y = -fallCycle * 0.28;
    }

    if (blooms) {
      const pulse = isWatering ? Math.sin(elapsedRef.current * 10) * 0.04 : 0;
      const targetScale = getBloomTargetScale(isWatering, isHovered, pulse);
      const nextScale = damp(blooms.scale.y, targetScale, 8, delta);
      blooms.scale.set(nextScale, nextScale, nextScale);
    }
  });

  const handleWaterGarden = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    wateringRemainingRef.current = WATERING_DURATION_SECONDS;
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
      position={[3.15, 0.01, 2.35]}
      rotation={[0, -0.28, 0]}
      onClick={handleWaterGarden}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Khung luống gỗ trồng hoa & rau Đà Lạt */}
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.24, 0.95]} />
        <meshStandardMaterial color="#8f6848" roughness={0.88} />
      </mesh>
      {/* Lớp đất mùn bên trong luống */}
      <mesh position={[0, 0.22, 0]} receiveShadow>
        <boxGeometry args={[1.5, 0.08, 0.8]} />
        <meshStandardMaterial color="#5c4635" roughness={0.98} />
      </mesh>

      {/* Cụm lá xanh & hoa cẩm tú cầu Đà Lạt (nở nhẹ khi được tưới nước) */}
      <group ref={bloomGroupRef}>
        {HYDRANGEA_BLOOMS.map((bloom, idx) => (
          <group key={idx}>
            <mesh position={[bloom.pos[0], 0.26, bloom.pos[2]]} castShadow>
              <dodecahedronGeometry args={[bloom.r * 1.15, 0]} />
              <meshStandardMaterial color="#587a4e" roughness={0.92} />
            </mesh>
            <mesh position={bloom.pos} castShadow>
              <dodecahedronGeometry args={[bloom.r, 1]} />
              <meshStandardMaterial color={bloom.color} roughness={0.82} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Những giọt nước rơi xuống luống hoa khi đang tưới */}
      <group ref={dropletsRef} visible={false}>
        {WATER_DROPLET_OFFSETS.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.022, 6, 6]} />
            <meshStandardMaterial
              color="#bfe6ff"
              emissive="#8eb6d9"
              emissiveIntensity={0.35}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Bình tưới cây màu vàng mật (tự nghiêng tưới hoa khi click) */}
      <group ref={wateringCanRef} position={CAN_REST_POS} rotation={[0, 0.5, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.11, 0.13, 0.24, 12]} />
          <meshStandardMaterial color="#c99a55" roughness={0.55} metalness={0.18} />
        </mesh>
        <mesh position={[0.16, 0.05, 0]} rotation={[0, 0, -0.75]} castShadow>
          <cylinderGeometry args={[0.025, 0.04, 0.24, 8]} />
          <meshStandardMaterial color="#c99a55" roughness={0.55} metalness={0.18} />
        </mesh>
      </group>

      {/* Biển gỗ chỉ đường trang trí góc vườn */}
      <group position={[0.92, 0, -0.32]}>
        <mesh position={[0, 0.52, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.055, 1.04, 8]} />
          <meshStandardMaterial color="#6e4e35" roughness={0.88} />
        </mesh>
        <mesh position={[0.04, 0.86, 0]} rotation={[0, 0.18, 0.04]} castShadow>
          <boxGeometry args={[0.56, 0.16, 0.05]} />
          <meshStandardMaterial color="#d4b087" roughness={0.84} />
        </mesh>
        <mesh position={[-0.04, 0.64, 0]} rotation={[0, -0.22, -0.05]} castShadow>
          <boxGeometry args={[0.48, 0.15, 0.05]} />
          <meshStandardMaterial color="#c9a277" roughness={0.84} />
        </mesh>
      </group>
    </group>
  );
}
