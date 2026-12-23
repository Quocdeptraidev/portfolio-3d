import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type * as THREE from 'three';
import { InteractiveMesh } from '@/features/scene/components';
import { isBackgroundSceneOccluded, useSceneStore } from '@/features/scene/store/useSceneStore';
import { HOTSPOT_IDS } from '@/shared/constants';

const FLOOR_Y = 0.17;
const STEAM_OFFSETS = [0, 2.1, 4.2];

export function TeaCorner() {
  const isPaused = useSceneStore((state) => state.isPaused);
  const isLowPerfMode = useSceneStore((state) => state.isLowPerfMode);
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const steamRefs = useRef<Array<THREE.Mesh | null>>([]);
  const elapsedRef = useRef(0);

  useFrame((_, rawDelta) => {
    if (isPaused || isLowPerfMode || isBackgroundSceneOccluded(activeHotspot)) return;
    elapsedRef.current += Math.min(rawDelta, 0.1);
    const t = elapsedRef.current;

    for (let i = 0; i < STEAM_OFFSETS.length; i++) {
      const puff = steamRefs.current[i];
      if (!puff) continue;
      const cycle = (((t * 0.45 + STEAM_OFFSETS[i] * 0.25) % 1) + 1) % 1;
      puff.position.y = 0.68 + cycle * 0.45;
      puff.position.x = -0.08 + Math.sin(t * 1.8 + i) * 0.04;
      const scale = 0.6 + cycle * 0.9;
      puff.scale.setScalar(scale);
      const mat = puff.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.sin(cycle * Math.PI) * 0.35;
    }
  });

  return (
    <InteractiveMesh
      hotspotId={HOTSPOT_IDS.CONTACT}
      position={[1.55, FLOOR_Y, -0.25]}
      ringRadius={1.08}
    >
      {/* Bàn trà gỗ tròn nhỏ */}
      <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.52, 0.5, 0.06, 20]} />
        <meshStandardMaterial color="#b98d62" roughness={0.82} />
      </mesh>
      <mesh position={[0, 0.24, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.11, 0.46, 12]} />
        <meshStandardMaterial color="#7d5a3b" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <cylinderGeometry args={[0.26, 0.28, 0.05, 16]} />
        <meshStandardMaterial color="#7d5a3b" roughness={0.85} />
      </mesh>

      {/* Ấm trà gốm & 2 tách trà */}
      <group position={[-0.08, 0.56, -0.04]}>
        <mesh castShadow>
          <sphereGeometry args={[0.1, 14, 12]} />
          <meshStandardMaterial color="#d78a60" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.09, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.05, 0.035, 10]} />
          <meshStandardMaterial color="#c4744b" roughness={0.55} />
        </mesh>
      </group>
      <mesh position={[0.16, 0.55, 0.12]} castShadow>
        <cylinderGeometry args={[0.045, 0.038, 0.07, 10]} />
        <meshStandardMaterial color="#fbf6e9" roughness={0.45} />
      </mesh>
      <mesh position={[-0.18, 0.55, 0.2]} castShadow>
        <cylinderGeometry args={[0.045, 0.038, 0.07, 10]} />
        <meshStandardMaterial color="#fbf6e9" roughness={0.45} />
      </mesh>

      {/* Khói trà bay nhẹ */}
      {STEAM_OFFSETS.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            steamRefs.current[idx] = el;
          }}
          position={[-0.08, 0.72 + idx * 0.12, -0.04]}
        >
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshBasicMaterial color="#fff9ee" transparent opacity={0.25} depthWrite={false} />
        </mesh>
      ))}

      {/* 2 đôn ngồi bọc đệm ấm cúng */}
      {[
        [-0.3, 0.72, '#e6c78b'],
        [0.45, -0.58, '#8ca87a'],
      ].map(([x, z, color], idx) => (
        <group key={idx} position={[x as number, 0, z as number]}>
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.18, 0.2, 0.32, 14]} />
            <meshStandardMaterial color="#8f6848" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.34, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.2, 0.07, 14]} />
            <meshStandardMaterial color={color as string} roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Hộp thư gỗ cổ điển góc hiên phải (biểu tượng Contact) */}
      <group position={[0.78, 0, 1.32]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.08, 0.9, 0.08]} />
          <meshStandardMaterial color="#6e4e35" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.95, 0]} castShadow>
          <boxGeometry args={[0.26, 0.22, 0.38]} />
          <meshStandardMaterial color="#d78a60" roughness={0.72} />
        </mesh>
        {/* Lá thư trắng nhỏ hé ra */}
        <mesh position={[0, 0.95, 0.18]} rotation={[0.15, 0.1, 0]}>
          <boxGeometry args={[0.16, 0.02, 0.14]} />
          <meshStandardMaterial color="#fbf6e9" roughness={0.6} />
        </mesh>
      </group>
    </InteractiveMesh>
  );
}
