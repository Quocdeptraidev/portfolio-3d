import { type ThreeEvent, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { EXTERNAL_LINK_PROPS, RESUME_PDF_PATH, SCENE_PROP_IDS } from '@/shared/constants';
import { damp } from '@/shared/utils/math';
import { createResumeSheetTexture } from '@/shared/utils/proceduralTextures';

const FLOOR_Y = 0.17;
// Mảng tường gỗ sau bên phải ô cửa sổ Đà Lạt (nằm gọn giữa khung cửa sổ và cột góc phải)
const WALL_RESUME_POS: [number, number, number] = [2.04, FLOOR_Y + 1.66, -2.24];

export function WallResume() {
  const setHoveredProp = useSceneStore((state) => state.setHoveredProp);
  const [isHovered, setIsHovered] = useState(false);
  const boardGroupRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);

  const resumeTexture = useMemo(() => createResumeSheetTexture(), []);

  const materials = useMemo(
    () => ({
      board: new THREE.MeshStandardMaterial({ color: '#8f6848', roughness: 0.84 }),
      clip: new THREE.MeshStandardMaterial({
        color: '#d8b46c',
        roughness: 0.32,
        metalness: 0.65,
      }),
      pin: new THREE.MeshStandardMaterial({ color: '#c4744b', roughness: 0.55 }),
      cord: new THREE.MeshStandardMaterial({ color: '#59402c', roughness: 0.92 }),
      sheet: new THREE.MeshStandardMaterial({
        map: resumeTexture,
        emissive: new THREE.Color('#fff4dc'),
        emissiveIntensity: 0.08,
        roughness: 0.72,
      }),
      hitbox: new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
    }),
    [resumeTexture],
  );

  useEffect(() => {
    return () => {
      resumeTexture.dispose();
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [materials, resumeTexture]);

  useEffect(() => {
    if (!isHovered) return;
    document.body.style.cursor = 'pointer';
    setHoveredProp(SCENE_PROP_IDS.WALL_RESUME);
    return () => {
      document.body.style.cursor = 'auto';
      setHoveredProp(null);
    };
  }, [isHovered, setHoveredProp]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1);
    elapsedRef.current += delta;

    const targetEmissive = isHovered ? 0.34 : 0.08;
    materials.sheet.emissiveIntensity = damp(
      materials.sheet.emissiveIntensity,
      targetEmissive,
      7,
      delta,
    );

    const board = boardGroupRef.current;
    if (!board) return;

    const targetScale = isHovered ? 1.07 : 1;
    const nextScale = damp(board.scale.x, targetScale, 8, delta);
    board.scale.setScalar(nextScale);

    const targetTiltZ = isHovered ? Math.sin(elapsedRef.current * 4.5) * 0.045 : -0.02;
    board.rotation.z = damp(board.rotation.z, targetTiltZ, 7, delta);
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    window.open(RESUME_PDF_PATH, EXTERNAL_LINK_PROPS.target, EXTERNAL_LINK_PROPS.rel);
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
      name="wall-resume"
      position={WALL_RESUME_POS}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Đinh ghim đồng gắn trên tường */}
      <mesh position={[0, 0.44, 0.015]} rotation={[Math.PI / 2, 0, 0]} material={materials.pin}>
        <cylinderGeometry args={[0.022, 0.022, 0.025, 10]} />
      </mesh>

      {/* Dây treo chữ V nối từ đinh xuống bảng kẹp gỗ */}
      <mesh position={[-0.08, 0.38, 0.008]} rotation={[0, 0, -0.78]} material={materials.cord}>
        <cylinderGeometry args={[0.0045, 0.0045, 0.22, 6]} />
      </mesh>
      <mesh position={[0.08, 0.38, 0.008]} rotation={[0, 0, 0.78]} material={materials.cord}>
        <cylinderGeometry args={[0.0045, 0.0045, 0.22, 6]} />
      </mesh>

      {/* Cụm bảng kẹp gỗ + tờ giấy CV lắc nhẹ quanh điểm treo */}
      <group ref={boardGroupRef} position={[0, 0.34, 0]}>
        {/* Bảng kẹp gỗ thông */}
        <mesh position={[0, -0.34, 0]} castShadow receiveShadow material={materials.board}>
          <boxGeometry args={[0.56, 0.72, 0.026]} />
        </mesh>

        {/* Thanh kẹp đồng phía trên bảng */}
        <mesh position={[0, -0.02, 0.024]} castShadow material={materials.clip}>
          <boxGeometry args={[0.2, 0.055, 0.024]} />
        </mesh>

        {/* Tờ giấy CV A4 sắc nét */}
        <mesh position={[0, -0.36, 0.016]} material={materials.sheet}>
          <planeGeometry args={[0.48, 0.63]} />
        </mesh>

        {/* Hitbox rộng hơn nhẹ để click dễ trên cả màn hình nhỏ */}
        <mesh position={[0, -0.34, 0.03]} material={materials.hitbox}>
          <boxGeometry args={[0.66, 0.82, 0.08]} />
        </mesh>
      </group>
    </group>
  );
}
