import { useEffect, useMemo } from 'react';
import { createGrassTexture, createWoodTexture } from '@/shared/utils/proceduralTextures';

const STEPPING_STONES: Array<{ pos: [number, number, number]; scale: [number, number, number]; rotY: number }> = [
  { pos: [0.4, 0.04, 3.1], scale: [1.15, 0.08, 0.55], rotY: 0.08 },
  { pos: [0.65, 0.04, 4.0], scale: [1.05, 0.08, 0.52], rotY: -0.1 },
  { pos: [1.05, 0.04, 4.9], scale: [1.1, 0.08, 0.54], rotY: 0.14 },
  { pos: [1.55, 0.04, 5.75], scale: [0.95, 0.08, 0.48], rotY: -0.05 },
];

const PEBBLES: Array<{ pos: [number, number, number]; scale: [number, number, number]; color: string }> = [
  { pos: [-3.8, 0.12, 3.4], scale: [0.55, 0.28, 0.42], color: '#a5a196' },
  { pos: [-3.2, 0.09, 3.9], scale: [0.32, 0.2, 0.28], color: '#8f8b80' },
  { pos: [4.1, 0.14, 2.7], scale: [0.62, 0.3, 0.48], color: '#9c988d' },
  { pos: [4.7, 0.1, 2.1], scale: [0.36, 0.22, 0.32], color: '#b4afa2' },
  { pos: [-5.1, 0.16, -1.8], scale: [0.7, 0.35, 0.55], color: '#8c887d' },
];

export function TerrainBase() {
  const grassTexture = useMemo(() => createGrassTexture(), []);
  const woodTexture = useMemo(() => createWoodTexture('#cfa87c', '#b3895d'), []);

  useEffect(() => {
    return () => {
      grassTexture.dispose();
      woodTexture.dispose();
    };
  }, [grassTexture, woodTexture]);

  return (
    <group name="terrain-base">
      {/* Tầng mặt cỏ chính của đảo diorama */}
      <mesh position={[0, -0.35, 0]} receiveShadow>
        <cylinderGeometry args={[10.4, 9.9, 0.7, 48]} />
        <meshStandardMaterial map={grassTexture} roughness={0.94} metalness={0.02} />
      </mesh>

      {/* Tầng đất nâu ấm phía dưới */}
      <mesh position={[0, -1.15, 0]} receiveShadow>
        <cylinderGeometry args={[9.9, 8.6, 0.95, 48]} />
        <meshStandardMaterial color="#967f66" roughness={0.96} />
      </mesh>

      {/* Đế đá trầm tạo chiều sâu khối diorama */}
      <mesh position={[0, -1.85, 0]}>
        <cylinderGeometry args={[8.55, 7.1, 0.55, 40]} />
        <meshStandardMaterial color="#6e675d" roughness={0.98} />
      </mesh>

      {/* Các gò đồi mềm phía sau và hai bên đảo */}
      <mesh position={[-4.5, -0.15, -4.6]} scale={[4.4, 0.95, 3.6]} receiveShadow>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#83996d" roughness={0.95} />
      </mesh>
      <mesh position={[4.6, -0.18, -4.2]} scale={[4.0, 0.85, 3.4]} receiveShadow>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#8ca174" roughness={0.95} />
      </mesh>
      <mesh position={[0.2, -0.2, -6.2]} scale={[5.2, 1.05, 2.8]} receiveShadow>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color="#7d9468" roughness={0.95} />
      </mesh>

      {/* Nền sàn gỗ trung tâm — chuẩn bị sẵn cho Góc Studio Đà Lạt (Giai đoạn 3) */}
      <group position={[0, 0.08, -0.2]}>
        <mesh receiveShadow castShadow>
          <boxGeometry args={[5.4, 0.18, 4.6]} />
          <meshStandardMaterial map={woodTexture} roughness={0.82} />
        </mesh>
        {/* Viền nền đá chân nhà */}
        <mesh position={[0, -0.06, 0]} receiveShadow>
          <boxGeometry args={[5.62, 0.14, 4.82]} />
          <meshStandardMaterial color="#8d877c" roughness={0.95} />
        </mesh>
      </group>

      {/* Lối đi lát ván gỗ dẫn ra hiên trước */}
      {STEPPING_STONES.map((step, index) => (
        <mesh
          key={index}
          position={step.pos}
          rotation={[0, step.rotY, 0]}
          receiveShadow
          castShadow
        >
          <boxGeometry args={step.scale} />
          <meshStandardMaterial map={woodTexture} roughness={0.86} />
        </mesh>
      ))}

      {/* Đá cuội bo tròn điểm xuyết tự nhiên */}
      {PEBBLES.map((pebble, index) => (
        <mesh
          key={index}
          position={pebble.pos}
          scale={pebble.scale}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial color={pebble.color} roughness={0.95} />
        </mesh>
      ))}
    </group>
  );
}
