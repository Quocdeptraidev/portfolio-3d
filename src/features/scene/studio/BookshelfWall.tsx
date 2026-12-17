import { useEffect, useMemo } from 'react';
import { InteractiveMesh } from '@/features/scene/components';
import { HOTSPOT_IDS } from '@/shared/constants';
import { createPinboardTexture } from '@/shared/utils/proceduralTextures';

const FLOOR_Y = 0.17;

const BOOK_ROWS: Array<{
  y: number;
  books: Array<{ z: number; h: number; w: number; color: string; tilt?: number }>;
}> = [
  {
    y: 0.34,
    books: [
      { z: -0.45, h: 0.26, w: 0.08, color: '#657b56' },
      { z: -0.35, h: 0.29, w: 0.07, color: '#d78a60' },
      { z: -0.26, h: 0.24, w: 0.08, color: '#c99a55' },
      { z: -0.16, h: 0.28, w: 0.09, color: '#4f5b45' },
      { z: 0.05, h: 0.25, w: 0.08, color: '#8ba49a' },
      { z: 0.15, h: 0.27, w: 0.07, color: '#e6c78b' },
      { z: 0.28, h: 0.26, w: 0.08, color: '#b56e52', tilt: -0.18 },
    ],
  },
  {
    y: 0.74,
    books: [
      { z: -0.42, h: 0.27, w: 0.08, color: '#c99a55' },
      { z: -0.32, h: 0.24, w: 0.07, color: '#5d7354' },
      { z: -0.22, h: 0.29, w: 0.08, color: '#f4ecda' },
      { z: -0.11, h: 0.26, w: 0.09, color: '#7a8f72' },
      { z: 0.14, h: 0.25, w: 0.08, color: '#d78a60' },
      { z: 0.24, h: 0.28, w: 0.08, color: '#6e8394' },
    ],
  },
];

export function BookshelfWall() {
  const pinboardTexture = useMemo(() => createPinboardTexture(), []);

  useEffect(() => {
    return () => {
      pinboardTexture.dispose();
    };
  }, [pinboardTexture]);

  return (
    <InteractiveMesh
      hotspotId={HOTSPOT_IDS.SKILLS}
      position={[-2.14, FLOOR_Y, 0.55]}
      ringRadius={1.0}
    >
      {/* Thân kệ gỗ 3 tầng đặt sát tường trái */}
      <group>
        {/* 2 thành bên */}
        <mesh position={[0, 0.58, -0.62]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 1.16, 0.06]} />
          <meshStandardMaterial color="#8f6848" roughness={0.84} />
        </mesh>
        <mesh position={[0, 0.58, 0.62]} castShadow receiveShadow>
          <boxGeometry args={[0.42, 1.16, 0.06]} />
          <meshStandardMaterial color="#8f6848" roughness={0.84} />
        </mesh>
        {/* Tấm hậu */}
        <mesh position={[-0.19, 0.58, 0]} receiveShadow>
          <boxGeometry args={[0.04, 1.14, 1.24]} />
          <meshStandardMaterial color="#7b583b" roughness={0.88} />
        </mesh>
        {/* 3 đợt kệ */}
        {[0.18, 0.58, 1.14].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.44, 0.055, 1.28]} />
            <meshStandardMaterial color="#b3885e" roughness={0.82} />
          </mesh>
        ))}

        {/* Các hàng sách màu pastel */}
        {BOOK_ROWS.map((row, rowIdx) =>
          row.books.map((book, bIdx) => (
            <mesh
              key={`${rowIdx}-${bIdx}`}
              position={[0.02, row.y, book.z]}
              rotation={[book.tilt ?? 0, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.28, book.h, book.w]} />
              <meshStandardMaterial color={book.color} roughness={0.82} />
            </mesh>
          )),
        )}

        {/* Chậu sen đá nhỏ trên nóc kệ */}
        <group position={[0.02, 1.24, -0.35]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.1, 0.08, 0.14, 10]} />
            <meshStandardMaterial color="#d78a60" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.12, 0]} castShadow>
            <dodecahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial color="#6a875a" roughness={0.9} />
          </mesh>
        </group>

        {/* Mô hình khối lập phương nhỏ trang trí trên nóc kệ */}
        <mesh position={[0.04, 1.26, 0.3]} rotation={[0.3, 0.5, 0.2]} castShadow>
          <octahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#c99a55" roughness={0.45} metalness={0.2} />
        </mesh>
      </group>

      {/* Bảng ghim gỗ bần treo phía trên kệ sát tường trái */}
      <group position={[-0.24, 1.88, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.28, 0.82, 0.05]} />
          <meshStandardMaterial color="#755336" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, 0.028]}>
          <planeGeometry args={[1.16, 0.7]} />
          <meshStandardMaterial map={pinboardTexture} roughness={0.9} />
        </mesh>
      </group>
    </InteractiveMesh>
  );
}
