import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { InteractiveMesh } from '@/features/scene/components';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { HOTSPOT_IDS, TIME_OF_DAY } from '@/shared/constants';
import { damp } from '@/shared/utils/math';
import { createMonitorScreenTexture } from '@/shared/utils/proceduralTextures';

const FLOOR_Y = 0.17;

function getScreenTargetEmissive(isDay: boolean, isMonitorFocused: boolean): number {
  if (isMonitorFocused) return 1.5;
  if (isDay) return 0.35;
  return 1.15;
}

export function WorkDesk() {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const activeHotspot = useSceneStore((state) => state.activeHotspot);

  const screenTexture = useMemo(() => createMonitorScreenTexture(), []);
  const screenMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: screenTexture,
        emissive: new THREE.Color('#ffffff'),
        emissiveMap: screenTexture,
        emissiveIntensity: 0.45,
        roughness: 0.3,
      }),
    [screenTexture],
  );

  const lampBulbMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#fff4d6',
        emissive: new THREE.Color('#ffbe5c'),
        emissiveIntensity: 0.2,
        roughness: 0.3,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      screenTexture.dispose();
      screenMaterial.dispose();
      lampBulbMaterial.dispose();
    };
  }, [lampBulbMaterial, screenMaterial, screenTexture]);

  useFrame((_, rawDelta) => {
    const isDay = timeOfDay === TIME_OF_DAY.DAY;
    const isMonitorFocused = activeHotspot === HOTSPOT_IDS.PROJECTS;
    const targetScreen = getScreenTargetEmissive(isDay, isMonitorFocused);
    const targetLamp = isDay ? 0.2 : 2.2;
    const screenSettled = Math.abs(screenMaterial.emissiveIntensity - targetScreen) < 0.002;
    const lampSettled = Math.abs(lampBulbMaterial.emissiveIntensity - targetLamp) < 0.002;
    if (screenSettled && lampSettled) return;

    const delta = Math.min(rawDelta, 0.1);
    screenMaterial.emissiveIntensity = damp(
      screenMaterial.emissiveIntensity,
      targetScreen,
      3.5,
      delta,
    );
    lampBulbMaterial.emissiveIntensity = damp(
      lampBulbMaterial.emissiveIntensity,
      targetLamp,
      3.5,
      delta,
    );
  });

  return (
    <InteractiveMesh
      hotspotId={HOTSPOT_IDS.PROJECTS}
      position={[-1.2, FLOOR_Y, -1.62]}
      ringRadius={1.15}
    >
      {/* Mặt bàn gỗ thông */}
      <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.72, 0.08, 0.82]} />
        <meshStandardMaterial color="#b98a5e" roughness={0.8} />
      </mesh>

      {/* 4 chân bàn */}
      {[
        [-0.76, -0.32],
        [0.76, -0.32],
        [-0.76, 0.32],
        [0.76, 0.32],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 0.35, z]} castShadow>
          <boxGeometry args={[0.07, 0.7, 0.07]} />
          <meshStandardMaterial color="#7d5a3b" roughness={0.85} />
        </mesh>
      ))}

      {/* Màn hình máy tính & chân đế */}
      <group position={[-0.08, 0.76, -0.15]}>
        <mesh position={[0, 0.02, 0]} castShadow>
          <boxGeometry args={[0.3, 0.03, 0.22]} />
          <meshStandardMaterial color="#3c464f" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.16, -0.04]} castShadow>
          <boxGeometry args={[0.06, 0.28, 0.05]} />
          <meshStandardMaterial color="#3c464f" roughness={0.5} />
        </mesh>
        {/* Viền màn hình */}
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[0.88, 0.54, 0.05]} />
          <meshStandardMaterial color="#2a333b" roughness={0.45} />
        </mesh>
        {/* Tấm hiển thị code */}
        <mesh position={[0, 0.42, 0.028]} material={screenMaterial}>
          <planeGeometry args={[0.8, 0.46]} />
        </mesh>
      </group>

      {/* Bàn phím cơ & chuột */}
      <mesh position={[-0.08, 0.78, 0.16]} castShadow>
        <boxGeometry args={[0.52, 0.03, 0.18]} />
        <meshStandardMaterial color="#e8decb" roughness={0.7} />
      </mesh>
      <mesh position={[0.3, 0.775, 0.18]} castShadow>
        <boxGeometry args={[0.09, 0.028, 0.13]} />
        <meshStandardMaterial color="#e8decb" roughness={0.7} />
      </mesh>

      {/* Đèn bàn kiến trúc sư góc phải */}
      <group position={[0.62, 0.76, -0.16]}>
        <mesh position={[0, 0.02, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.11, 0.04, 12]} />
          <meshStandardMaterial color="#d78a60" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.22, -0.02]} rotation={[0.12, 0, 0.1]} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.42, 8]} />
          <meshStandardMaterial color="#55493f" roughness={0.7} />
        </mesh>
        <mesh position={[-0.06, 0.42, 0.06]} rotation={[0.45, 0, 0.35]} castShadow>
          <coneGeometry args={[0.12, 0.16, 12]} />
          <meshStandardMaterial color="#d78a60" roughness={0.6} />
        </mesh>
        <mesh position={[-0.08, 0.37, 0.08]} material={lampBulbMaterial}>
          <sphereGeometry args={[0.045, 10, 10]} />
        </mesh>
      </group>

      {/* Cốc cà phê trên bàn */}
      <mesh position={[0.58, 0.82, 0.18]} castShadow>
        <cylinderGeometry args={[0.055, 0.048, 0.11, 10]} />
        <meshStandardMaterial color="#fbf6e9" roughness={0.45} />
      </mesh>

      {/* Ghế gỗ tựa lưng đặt trước bàn */}
      <group position={[-0.05, 0, 0.65]}>
        <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.48, 0.06, 0.46]} />
          <meshStandardMaterial color="#c9a277" roughness={0.82} />
        </mesh>
        {/* Đệm ngồi xanh thông */}
        <mesh position={[0, 0.465, 0]} castShadow>
          <boxGeometry args={[0.42, 0.04, 0.4]} />
          <meshStandardMaterial color="#657b56" roughness={0.9} />
        </mesh>
        {/* Tựa lưng */}
        <mesh position={[0, 0.72, 0.2]} castShadow>
          <boxGeometry args={[0.46, 0.52, 0.05]} />
          <meshStandardMaterial color="#a67c52" roughness={0.84} />
        </mesh>
        {[
          [-0.19, -0.18],
          [0.19, -0.18],
          [-0.19, 0.18],
          [0.19, 0.18],
        ].map(([x, z], idx) => (
          <mesh key={idx} position={[x, 0.21, z]} castShadow>
            <boxGeometry args={[0.05, 0.42, 0.05]} />
            <meshStandardMaterial color="#7d5a3b" roughness={0.85} />
          </mesh>
        ))}
      </group>
    </InteractiveMesh>
  );
}
