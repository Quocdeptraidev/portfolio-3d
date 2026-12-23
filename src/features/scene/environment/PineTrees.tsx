import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { isBackgroundSceneOccluded, useSceneStore } from '@/features/scene/store/useSceneStore';

interface TreeSpec {
  x: number;
  y: number;
  z: number;
  scale: number;
  phase: number;
}

/**
 * Bố trí 24 cây thông Đà Lạt tạo vành đai xanh phía sau và hai bên,
 * chừa thoáng góc nhìn mặt tiền isometric hướng vào khu vực Studio.
 */
const PINE_TREES: TreeSpec[] = [
  // Vành đai sau
  { x: -6.2, y: 0.1, z: -5.2, scale: 1.25, phase: 0.2 },
  { x: -4.4, y: 0.35, z: -6.4, scale: 1.4, phase: 1.1 },
  { x: -2.5, y: 0.25, z: -7.1, scale: 1.15, phase: 2.0 },
  { x: -0.6, y: 0.4, z: -7.4, scale: 1.45, phase: 2.8 },
  { x: 1.5, y: 0.3, z: -7.2, scale: 1.2, phase: 3.6 },
  { x: 3.4, y: 0.25, z: -6.5, scale: 1.38, phase: 4.4 },
  { x: 5.4, y: 0.2, z: -5.4, scale: 1.22, phase: 5.1 },
  { x: 6.9, y: 0.05, z: -3.8, scale: 1.1, phase: 0.9 },

  // Hàng thông lớp trung phía sau
  { x: -5.3, y: 0.2, z: -3.5, scale: 0.98, phase: 1.7 },
  { x: -3.6, y: 0.15, z: -4.4, scale: 1.08, phase: 2.4 },
  { x: 3.9, y: 0.15, z: -4.1, scale: 1.05, phase: 3.3 },
  { x: 5.7, y: 0.1, z: -2.4, scale: 0.95, phase: 4.1 },

  // Cánh trái
  { x: -7.4, y: 0, z: -2.6, scale: 1.18, phase: 0.5 },
  { x: -7.8, y: 0, z: -0.4, scale: 1.05, phase: 1.4 },
  { x: -6.5, y: 0, z: 0.9, scale: 0.92, phase: 2.2 },
  { x: -7.2, y: 0, z: 2.5, scale: 1.12, phase: 3.0 },
  { x: -5.8, y: 0, z: 4.2, scale: 0.88, phase: 3.9 },
  { x: -4.2, y: 0, z: 5.8, scale: 0.82, phase: 4.8 },

  // Cánh phải
  { x: 7.5, y: 0, z: -1.1, scale: 1.2, phase: 0.7 },
  { x: 6.8, y: 0, z: 0.9, scale: 0.96, phase: 1.9 },
  { x: 7.4, y: 0, z: 2.6, scale: 1.08, phase: 2.6 },
  { x: 6.1, y: 0, z: 4.4, scale: 0.9, phase: 3.5 },
  { x: 4.6, y: 0, z: 5.9, scale: 0.84, phase: 4.5 },
  { x: -1.9, y: 0.15, z: -5.6, scale: 0.94, phase: 5.6 },
];

const dummy = new THREE.Object3D();
const WIND_UPDATE_INTERVAL = 1 / 30;

export function PineTrees() {
  const isPaused = useSceneStore((state) => state.isPaused);
  const isLowPerfMode = useSceneStore((state) => state.isLowPerfMode);
  const activeHotspot = useSceneStore((state) => state.activeHotspot);

  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const tier1Ref = useRef<THREE.InstancedMesh>(null);
  const tier2Ref = useRef<THREE.InstancedMesh>(null);
  const tier3Ref = useRef<THREE.InstancedMesh>(null);
  const windTimeRef = useRef(0);
  const frameAccumulatorRef = useRef(0);

  const geometries = useMemo(() => {
    return {
      trunk: new THREE.CylinderGeometry(0.11, 0.16, 0.9, 7),
      tier1: new THREE.ConeGeometry(0.95, 1.45, 7),
      tier2: new THREE.ConeGeometry(0.74, 1.3, 7),
      tier3: new THREE.ConeGeometry(0.5, 1.05, 7),
    };
  }, []);

  const materials = useMemo(() => {
    return {
      trunk: new THREE.MeshStandardMaterial({ color: '#785a43', roughness: 0.95 }),
      tier1: new THREE.MeshStandardMaterial({ color: '#4d6a48', roughness: 0.9 }),
      tier2: new THREE.MeshStandardMaterial({ color: '#5c7a53', roughness: 0.88 }),
      tier3: new THREE.MeshStandardMaterial({ color: '#6e8c61', roughness: 0.86 }),
    };
  }, []);

  useEffect(() => {
    return () => {
      geometries.trunk.dispose();
      geometries.tier1.dispose();
      geometries.tier2.dispose();
      geometries.tier3.dispose();
      materials.trunk.dispose();
      materials.tier1.dispose();
      materials.tier2.dispose();
      materials.tier3.dispose();
    };
  }, [geometries, materials]);

  // Đặt ma trận ban đầu cho toàn bộ rừng thông
  useEffect(() => {
    const trunk = trunkRef.current;
    const t1 = tier1Ref.current;
    const t2 = tier2Ref.current;
    const t3 = tier3Ref.current;
    if (!trunk || !t1 || !t2 || !t3) return;

    PINE_TREES.forEach((tree, i) => {
      const s = tree.scale;

      dummy.position.set(tree.x, tree.y + 0.45 * s, tree.z);
      dummy.rotation.set(0, tree.phase, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      trunk.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tree.x, tree.y + 1.3 * s, tree.z);
      dummy.updateMatrix();
      t1.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tree.x, tree.y + 2.15 * s, tree.z);
      dummy.updateMatrix();
      t2.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tree.x, tree.y + 2.9 * s, tree.z);
      dummy.updateMatrix();
      t3.setMatrixAt(i, dummy.matrix);
    });

    trunk.instanceMatrix.needsUpdate = true;
    t1.instanceMatrix.needsUpdate = true;
    t2.instanceMatrix.needsUpdate = true;
    t3.instanceMatrix.needsUpdate = true;
  }, []);

  // Hiệu ứng gió Đà Lạt (giới hạn ~30Hz và tự dừng khi máy yếu hoặc đang mở bảng toàn màn hình)
  useFrame((_, rawDelta) => {
    if (isPaused || isLowPerfMode || isBackgroundSceneOccluded(activeHotspot)) return;

    const delta = Math.min(rawDelta, 0.1);
    frameAccumulatorRef.current += delta;
    if (frameAccumulatorRef.current < WIND_UPDATE_INTERVAL) return;

    windTimeRef.current += frameAccumulatorRef.current;
    frameAccumulatorRef.current = 0;

    const t1 = tier1Ref.current;
    const t2 = tier2Ref.current;
    const t3 = tier3Ref.current;
    if (!t1 || !t2 || !t3) return;

    const time = windTimeRef.current;

    for (let i = 0; i < PINE_TREES.length; i++) {
      const tree = PINE_TREES[i];
      const s = tree.scale;
      const swayZ = Math.sin(time * 1.15 + tree.phase) * 0.025;
      const swayX = Math.cos(time * 0.85 + tree.phase * 1.3) * 0.018;

      dummy.scale.setScalar(s);

      dummy.position.set(tree.x, tree.y + 1.3 * s, tree.z);
      dummy.rotation.set(swayX * 0.6, tree.phase, swayZ * 0.6);
      dummy.updateMatrix();
      t1.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tree.x + swayZ * 0.15, tree.y + 2.15 * s, tree.z);
      dummy.rotation.set(swayX, tree.phase, swayZ);
      dummy.updateMatrix();
      t2.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tree.x + swayZ * 0.3, tree.y + 2.9 * s, tree.z);
      dummy.rotation.set(swayX * 1.35, tree.phase, swayZ * 1.35);
      dummy.updateMatrix();
      t3.setMatrixAt(i, dummy.matrix);
    }

    t1.instanceMatrix.needsUpdate = true;
    t2.instanceMatrix.needsUpdate = true;
    t3.instanceMatrix.needsUpdate = true;
  });

  const count = PINE_TREES.length;

  return (
    <group name="pine-trees">
      <instancedMesh ref={trunkRef} args={[geometries.trunk, materials.trunk, count]} castShadow />
      <instancedMesh ref={tier1Ref} args={[geometries.tier1, materials.tier1, count]} castShadow />
      <instancedMesh ref={tier2Ref} args={[geometries.tier2, materials.tier2, count]} />
      <instancedMesh ref={tier3Ref} args={[geometries.tier3, materials.tier3, count]} />
    </group>
  );
}
