import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type * as THREE from 'three';
import { InteractiveMesh } from '@/features/scene/components';
import { isBackgroundSceneOccluded, useSceneStore } from '@/features/scene/store/useSceneStore';
import { HOTSPOT_IDS } from '@/shared/constants';

const FLOOR_Y = 0.17;

export function AvatarCharacter() {
  const isPaused = useSceneStore((state) => state.isPaused);
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const bodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);

  useFrame((_, rawDelta) => {
    if (isPaused || isBackgroundSceneOccluded(activeHotspot)) return;
    elapsedRef.current += Math.min(rawDelta, 0.1);
    const t = elapsedRef.current;

    if (bodyRef.current) {
      bodyRef.current.position.y = Math.sin(t * 2.1) * 0.018;
    }
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 0.9) * 0.14;
      headRef.current.rotation.z = Math.sin(t * 1.3) * 0.04;
    }
  });

  return (
    <InteractiveMesh
      hotspotId={HOTSPOT_IDS.ABOUT}
      position={[0.05, FLOOR_Y, -0.15]}
      rotation={[0, 0.32, 0]}
      ringRadius={0.68}
    >
      <group ref={bodyRef}>
        {/* Đôi chân & giày nâu ấm */}
        <mesh position={[-0.1, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.05, 0.28, 10]} />
          <meshStandardMaterial color="#3c4650" roughness={0.9} />
        </mesh>
        <mesh position={[0.1, 0.14, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.05, 0.28, 10]} />
          <meshStandardMaterial color="#3c4650" roughness={0.9} />
        </mesh>
        <mesh position={[-0.1, 0.035, 0.03]} castShadow>
          <boxGeometry args={[0.11, 0.07, 0.17]} />
          <meshStandardMaterial color="#6e4e35" roughness={0.85} />
        </mesh>
        <mesh position={[0.1, 0.035, 0.03]} castShadow>
          <boxGeometry args={[0.11, 0.07, 0.17]} />
          <meshStandardMaterial color="#6e4e35" roughness={0.85} />
        </mesh>

        {/* Thân áo len xanh thông Đà Lạt */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <capsuleGeometry args={[0.19, 0.26, 8, 14]} />
          <meshStandardMaterial color="#657b56" roughness={0.88} />
        </mesh>

        {/* Khăn choàng cổ cam đất ấm áp */}
        <mesh position={[0, 0.72, 0]} castShadow>
          <torusGeometry args={[0.15, 0.048, 8, 18]} />
          <meshStandardMaterial color="#d78a60" roughness={0.9} />
        </mesh>
        <mesh position={[0.09, 0.62, 0.14]} rotation={[0.15, 0, -0.12]} castShadow>
          <boxGeometry args={[0.08, 0.22, 0.04]} />
          <meshStandardMaterial color="#d78a60" roughness={0.9} />
        </mesh>

        {/* Hai tay */}
        <mesh position={[-0.24, 0.52, 0.04]} rotation={[0.25, 0, 0.28]} castShadow>
          <capsuleGeometry args={[0.055, 0.22, 6, 10]} />
          <meshStandardMaterial color="#657b56" roughness={0.88} />
        </mesh>
        <mesh position={[0.24, 0.54, 0.12]} rotation={[-0.65, 0, -0.22]} castShadow>
          <capsuleGeometry args={[0.055, 0.22, 6, 10]} />
          <meshStandardMaterial color="#657b56" roughness={0.88} />
        </mesh>

        {/* Tách trà nhỏ trên tay phải */}
        <mesh position={[0.26, 0.56, 0.28]} castShadow>
          <cylinderGeometry args={[0.05, 0.042, 0.09, 10]} />
          <meshStandardMaterial color="#fbf6e9" roughness={0.45} />
        </mesh>

        {/* Đầu nhân vật stylized */}
        <group ref={headRef} position={[0, 0.96, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.22, 18, 16]} />
            <meshStandardMaterial color="#f5d3b3" roughness={0.78} />
          </mesh>

          {/* Mái tóc nâu bồng bềnh */}
          <mesh position={[0, 0.06, -0.03]} castShadow>
            <sphereGeometry args={[0.23, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#4c382a" roughness={0.92} />
          </mesh>
          <mesh position={[-0.08, 0.15, 0.13]} castShadow>
            <sphereGeometry args={[0.095, 12, 10]} />
            <meshStandardMaterial color="#4c382a" roughness={0.92} />
          </mesh>
          <mesh position={[0.07, 0.16, 0.12]} castShadow>
            <sphereGeometry args={[0.085, 12, 10]} />
            <meshStandardMaterial color="#4c382a" roughness={0.92} />
          </mesh>

          {/* Đôi mắt nhỏ thân thiện */}
          <mesh position={[-0.07, 0.01, 0.2]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshStandardMaterial color="#2c241d" roughness={0.3} />
          </mesh>
          <mesh position={[0.07, 0.01, 0.2]}>
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshStandardMaterial color="#2c241d" roughness={0.3} />
          </mesh>

          {/* Má hồng dịu nhẹ */}
          <mesh position={[-0.12, -0.035, 0.18]}>
            <sphereGeometry args={[0.028, 8, 8]} />
            <meshStandardMaterial color="#e89c8a" roughness={0.9} />
          </mesh>
          <mesh position={[0.12, -0.035, 0.18]}>
            <sphereGeometry args={[0.028, 8, 8]} />
            <meshStandardMaterial color="#e89c8a" roughness={0.9} />
          </mesh>
        </group>
      </group>
    </InteractiveMesh>
  );
}
