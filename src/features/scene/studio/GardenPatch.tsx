import { InteractiveMesh } from '@/features/scene/components';
import { HOTSPOT_IDS } from '@/shared/constants';

const HYDRANGEA_BLOOMS: Array<{ pos: [number, number, number]; color: string; r: number }> = [
  { pos: [-0.45, 0.34, -0.12], color: '#8eb6d9', r: 0.16 },
  { pos: [-0.22, 0.38, 0.14], color: '#b49fd6', r: 0.14 },
  { pos: [0.05, 0.32, -0.15], color: '#9cc2e3', r: 0.15 },
  { pos: [0.34, 0.36, 0.1], color: '#c4b0e0', r: 0.16 },
  { pos: [0.52, 0.31, -0.12], color: '#86acd1', r: 0.13 },
];

export function GardenPatch() {
  return (
    <InteractiveMesh
      hotspotId={HOTSPOT_IDS.EXPERIENCE}
      position={[3.15, 0.01, 2.35]}
      rotation={[0, -0.28, 0]}
      ringRadius={1.2}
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

      {/* Cụm lá xanh & hoa cẩm tú cầu Đà Lạt */}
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

      {/* Bình tưới cây màu vàng mật */}
      <group position={[-0.95, 0.15, 0.28]} rotation={[0, 0.5, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.11, 0.13, 0.24, 12]} />
          <meshStandardMaterial color="#c99a55" roughness={0.55} metalness={0.18} />
        </mesh>
        <mesh position={[0.16, 0.05, 0]} rotation={[0, 0, -0.75]} castShadow>
          <cylinderGeometry args={[0.025, 0.04, 0.24, 8]} />
          <meshStandardMaterial color="#c99a55" roughness={0.55} metalness={0.18} />
        </mesh>
      </group>

      {/* Biển gỗ chỉ đường / Cột mốc hành trình */}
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
    </InteractiveMesh>
  );
}
