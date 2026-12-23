import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { TIME_OF_DAY } from '@/shared/constants';
import { damp } from '@/shared/utils/math';
import { createRugTexture, createWoodTexture } from '@/shared/utils/proceduralTextures';

const FLOOR_Y = 0.17;
const LANTERN_X_POSITIONS = [-1.6, 0.0, 1.6];

export function WoodenCabin() {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);

  const wallWoodTexture = useMemo(() => createWoodTexture('#efe6d3', '#dfd2b8'), []);
  const trimWoodTexture = useMemo(() => createWoodTexture('#8f6848', '#755336'), []);
  const rugTexture = useMemo(() => createRugTexture(), []);
  const lanternMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#fff0cc',
        emissive: new THREE.Color('#ffbe5c'),
        emissiveIntensity: 0.25,
        roughness: 0.35,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      wallWoodTexture.dispose();
      trimWoodTexture.dispose();
      rugTexture.dispose();
      lanternMaterial.dispose();
    };
  }, [lanternMaterial, rugTexture, trimWoodTexture, wallWoodTexture]);

  useFrame((_, rawDelta) => {
    const targetEmissive = timeOfDay === TIME_OF_DAY.DAY ? 0.25 : 2.1;
    if (Math.abs(lanternMaterial.emissiveIntensity - targetEmissive) < 0.002) return;
    const delta = Math.min(rawDelta, 0.1);
    lanternMaterial.emissiveIntensity = damp(
      lanternMaterial.emissiveIntensity,
      targetEmissive,
      3.5,
      delta,
    );
  });

  return (
    <group name="wooden-cabin" position={[0, FLOOR_Y, 0]}>
      {/* === TƯỜNG SAU (z = -2.35) có ô cửa sổ lớn nhìn ra đồi thông === */}
      {/* Mảng tường trái sau bàn làm việc */}
      <mesh position={[-1.35, 1.42, -2.35]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 2.85, 0.16]} />
        <meshStandardMaterial map={wallWoodTexture} roughness={0.86} />
      </mesh>
      {/* Mảng tường phải cạnh cửa sổ */}
      <mesh position={[2.08, 1.42, -2.35]} castShadow receiveShadow>
        <boxGeometry args={[1.04, 2.85, 0.16]} />
        <meshStandardMaterial map={wallWoodTexture} roughness={0.86} />
      </mesh>
      {/* Mảng tường dưới cửa sổ */}
      <mesh position={[0.73, 0.5, -2.35]} castShadow receiveShadow>
        <boxGeometry args={[1.66, 1.0, 0.16]} />
        <meshStandardMaterial map={wallWoodTexture} roughness={0.86} />
      </mesh>
      {/* Mảng tường trên cửa sổ */}
      <mesh position={[0.73, 2.57, -2.35]} castShadow receiveShadow>
        <boxGeometry args={[1.66, 0.55, 0.16]} />
        <meshStandardMaterial map={wallWoodTexture} roughness={0.86} />
      </mesh>

      {/* Ốp lam gỗ nâu chân tường sau */}
      <mesh position={[0, 0.42, -2.25]} receiveShadow>
        <boxGeometry args={[5.1, 0.84, 0.05]} />
        <meshStandardMaterial map={trimWoodTexture} roughness={0.84} />
      </mesh>

      {/* === KHUNG CỬA SỔ ĐÀ LẠT (x = 0.73, y = 1.65) === */}
      <group position={[0.73, 1.65, -2.35]}>
        {/* Kính trong suốt nhẹ */}
        <mesh>
          <planeGeometry args={[1.56, 1.24]} />
          <meshStandardMaterial
            color="#d8ebe8"
            transparent
            opacity={0.22}
            roughness={0.15}
            metalness={0.1}
          />
        </mesh>
        {/* 4 thanh khung viền */}
        <mesh position={[0, 0.64, 0]} castShadow>
          <boxGeometry args={[1.72, 0.08, 0.22]} />
          <meshStandardMaterial color="#755336" roughness={0.82} />
        </mesh>
        <mesh position={[0, -0.64, 0.05]} castShadow receiveShadow>
          <boxGeometry args={[1.78, 0.09, 0.3]} />
          <meshStandardMaterial color="#755336" roughness={0.82} />
        </mesh>
        <mesh position={[-0.82, 0, 0]} castShadow>
          <boxGeometry args={[0.08, 1.28, 0.22]} />
          <meshStandardMaterial color="#755336" roughness={0.82} />
        </mesh>
        <mesh position={[0.82, 0, 0]} castShadow>
          <boxGeometry args={[0.08, 1.28, 0.22]} />
          <meshStandardMaterial color="#755336" roughness={0.82} />
        </mesh>
        {/* Song cửa chữ thập */}
        <mesh>
          <boxGeometry args={[0.045, 1.24, 0.06]} />
          <meshStandardMaterial color="#876142" roughness={0.84} />
        </mesh>
        <mesh>
          <boxGeometry args={[1.58, 0.045, 0.06]} />
          <meshStandardMaterial color="#876142" roughness={0.84} />
        </mesh>

        {/* Chậu cây nhỏ trên bậu cửa sổ */}
        <group position={[-0.45, -0.52, 0.08]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.09, 0.07, 0.14, 10]} />
            <meshStandardMaterial color="#d78a60" roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.11, 0]} castShadow>
            <dodecahedronGeometry args={[0.1, 0]} />
            <meshStandardMaterial color="#688457" roughness={0.9} />
          </mesh>
        </group>
      </group>

      {/* === TƯỜNG TRÁI (x = -2.55) === */}
      <mesh position={[-2.55, 1.42, -0.18]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 2.85, 4.46]} />
        <meshStandardMaterial map={wallWoodTexture} roughness={0.86} />
      </mesh>
      {/* Ốp lam gỗ nâu chân tường trái */}
      <mesh position={[-2.45, 0.42, -0.18]} receiveShadow>
        <boxGeometry args={[0.05, 0.84, 4.35]} />
        <meshStandardMaterial map={trimWoodTexture} roughness={0.84} />
      </mesh>

      {/* === CỘT GỖ GÓC & KHUNG MÁI VÁT MỞ KIỂU DIORAMA === */}
      {[
        [-2.55, -2.35],
        [2.56, -2.35],
        [-2.55, 1.98],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 1.45, z]} castShadow receiveShadow>
          <boxGeometry args={[0.22, 2.92, 0.22]} />
          <meshStandardMaterial color="#6e4e35" roughness={0.84} />
        </mesh>
      ))}

      {/* Xà ngang mái dọc tường sau & tường trái */}
      <mesh position={[0, 2.9, -2.35]} castShadow>
        <boxGeometry args={[5.42, 0.16, 0.24]} />
        <meshStandardMaterial color="#6e4e35" roughness={0.84} />
      </mesh>
      <mesh position={[-2.55, 2.9, -0.18]} castShadow>
        <boxGeometry args={[0.24, 0.16, 4.65]} />
        <meshStandardMaterial color="#6e4e35" roughness={0.84} />
      </mesh>

      {/* Mái hiên ngói nâu đất phủ phần sau tạo dáng nhà gỗ Đà Lạt */}
      <mesh position={[0, 3.12, -1.92]} rotation={[0.26, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.75, 0.14, 1.55]} />
        <meshStandardMaterial color="#9c664e" roughness={0.88} />
      </mesh>
      <mesh position={[-2.15, 3.08, -0.18]} rotation={[0, 0, -0.24]} castShadow receiveShadow>
        <boxGeometry args={[1.25, 0.13, 4.88]} />
        <meshStandardMaterial color="#9c664e" roughness={0.88} />
      </mesh>

      {/* === DÂY ĐÈN LỒNG VÀNG ẤM TREO DƯỚI MÁI === */}
      {LANTERN_X_POSITIONS.map((x, idx) => (
        <group key={idx} position={[x, 2.68, -1.55]}>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.28, 6]} />
            <meshStandardMaterial color="#59402c" roughness={0.9} />
          </mesh>
          <mesh material={lanternMaterial}>
            <sphereGeometry args={[0.1, 12, 12]} />
          </mesh>
        </group>
      ))}

      {/* === TẤM THẢM DỆT TRẢI GIỮA PHÒNG === */}
      <mesh position={[0.25, 0.01, 0.15]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[2.6, 1.9]} />
        <meshStandardMaterial map={rugTexture} roughness={0.95} />
      </mesh>
    </group>
  );
}
