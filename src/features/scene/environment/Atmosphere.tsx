import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { isBackgroundSceneOccluded, useSceneStore } from '@/features/scene/store/useSceneStore';
import { TIME_OF_DAY } from '@/shared/constants';

interface ParticleSpec {
  baseX: number;
  baseY: number;
  baseZ: number;
  radius: number;
  speed: number;
  phase: number;
}

const PARTICLE_COUNT = 28;
const DAY_PARTICLE_COLOR = new THREE.Color('#fff7df');
const NIGHT_PARTICLE_COLOR = new THREE.Color('#ffd87a');
const UPDATE_INTERVAL = 1 / 30;
const dummy = new THREE.Object3D();

function createParticles(): ParticleSpec[] {
  const items: ParticleSpec[] = [];
  let seed = 1337;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const angle = nextRand() * Math.PI * 2;
    const dist = 2.2 + nextRand() * 6.8;
    items.push({
      baseX: Math.cos(angle) * dist,
      baseY: 0.7 + nextRand() * 3.8,
      baseZ: Math.sin(angle) * dist,
      radius: 0.25 + nextRand() * 0.45,
      speed: 0.45 + nextRand() * 0.65,
      phase: nextRand() * Math.PI * 2,
    });
  }
  return items;
}

const PARTICLES = createParticles();

export function Atmosphere() {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const isPaused = useSceneStore((state) => state.isPaused);
  const isLowPerfMode = useSceneStore((state) => state.isLowPerfMode);
  const activeHotspot = useSceneStore((state) => state.activeHotspot);

  const meshRef = useRef<THREE.InstancedMesh>(null);
  const elapsedRef = useRef(0);
  const accumulatorRef = useRef(0);

  const geometry = useMemo(() => new THREE.SphereGeometry(0.055, 6, 6), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#fff7df',
        transparent: true,
        opacity: 0.45,
        toneMapped: false,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, rawDelta) => {
    const mesh = meshRef.current;
    if (!mesh || isLowPerfMode || isBackgroundSceneOccluded(activeHotspot)) return;

    const delta = Math.min(rawDelta, 0.1);
    const isDay = timeOfDay === TIME_OF_DAY.DAY;

    // Chuyển màu hạt nắng ban ngày ↔ đom đóm đêm
    const colorAlpha = 1 - Math.exp(-3.5 * delta);
    material.color.lerp(isDay ? DAY_PARTICLE_COLOR : NIGHT_PARTICLE_COLOR, colorAlpha);
    material.opacity += ((isDay ? 0.35 : 0.88) - material.opacity) * colorAlpha;

    if (isPaused) return;

    accumulatorRef.current += delta;
    if (accumulatorRef.current < UPDATE_INTERVAL) return;

    elapsedRef.current += accumulatorRef.current;
    accumulatorRef.current = 0;

    const t = elapsedRef.current;
    const baseScale = isDay ? 0.8 : 1.15;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = PARTICLES[i];
      const x = p.baseX + Math.cos(t * p.speed + p.phase) * p.radius;
      const y = p.baseY + Math.sin(t * p.speed * 1.3 + p.phase) * 0.35;
      const z = p.baseZ + Math.sin(t * p.speed * 0.9 + p.phase) * p.radius;
      const pulse = 0.7 + 0.35 * Math.sin(t * 2.4 + p.phase);

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(baseScale * pulse);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  if (isLowPerfMode) return null;

  return <instancedMesh ref={meshRef} args={[geometry, material, PARTICLE_COUNT]} />;
}
