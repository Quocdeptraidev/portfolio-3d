import { type ThreeEvent, useFrame } from '@react-three/fiber';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import type * as THREE from 'three';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import type { HotspotId, Vec3 } from '@/shared/types/portfolio';
import { damp } from '@/shared/utils/math';

interface InteractiveMeshProps {
  hotspotId: HotspotId;
  position?: Vec3;
  rotation?: Vec3;
  hoverLift?: number;
  ringRadius?: number;
  children: ReactNode;
}

function getRingTargetOpacity(isActive: boolean, isHovered: boolean): number {
  if (isActive) return 0.72;
  if (isHovered) return 0.45;
  return 0;
}

/**
 * Wrapper tái sử dụng cho mọi cụm vật thể 3D có thể chạm/click:
 * - Đổi con trỏ pointer khi hover
 * - Nhấc nhẹ mượt mà + hiển thị vòng chỉ báo dịu mắt khi hover hoặc đang được chọn
 * - Gọi `selectHotspot` khi click (chặn nổi bọt để tránh trigger `onPointerMissed`)
 */
export function InteractiveMesh({
  hotspotId,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  hoverLift = 0.05,
  ringRadius = 0.85,
  children,
}: InteractiveMeshProps) {
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const selectHotspot = useSceneStore((state) => state.selectHotspot);

  const [isHovered, setIsHovered] = useState(false);
  const liftGroupRef = useRef<THREE.Group>(null);
  const ringMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const isActive = activeHotspot === hotspotId;

  useEffect(() => {
    if (!isHovered) return;
    document.body.style.cursor = 'pointer';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [isHovered]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1);

    if (liftGroupRef.current) {
      const targetY = isHovered ? hoverLift : 0;
      liftGroupRef.current.position.y = damp(liftGroupRef.current.position.y, targetY, 9, delta);
    }

    if (ringMatRef.current) {
      const targetOpacity = getRingTargetOpacity(isActive, isHovered);
      ringMatRef.current.opacity = damp(ringMatRef.current.opacity, targetOpacity, 9, delta);
    }
  });

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setIsHovered(true);
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setIsHovered(false);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    selectHotspot(hotspotId);
  };

  return (
    <group
      position={position}
      rotation={rotation}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <group ref={liftGroupRef}>{children}</group>

      {/* Vòng sáng chỉ báo nhẹ trên mặt sàn khi hover hoặc đang focus */}
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[ringRadius * 0.84, ringRadius, 36]} />
        <meshBasicMaterial
          ref={ringMatRef}
          color={isActive ? '#d78a60' : '#ffcf86'}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
