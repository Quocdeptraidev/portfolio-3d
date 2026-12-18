import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import * as THREE from 'three';
import { CameraRig, LightingAndSky } from '@/features/scene/components';
import { Atmosphere, PineTrees, TerrainBase } from '@/features/scene/environment';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { DalatStudio } from '@/features/scene/studio';
import { getTranslations, type Locale } from '@/i18n';
import { DEFAULT_CAMERA_PRESET } from '@/shared/constants/scene';

interface PortfolioCanvasProps {
  locale: Locale;
  onOpenResume: () => void;
}

export function PortfolioCanvas({ locale, onOpenResume }: PortfolioCanvasProps) {
  const selectHotspot = useSceneStore((state) => state.selectHotspot);
  const t = getTranslations(locale);

  return (
    <div className="absolute inset-0" role="region" aria-label={t.scene.ariaLabel}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{
          position: DEFAULT_CAMERA_PRESET.position,
          fov: 35,
          near: 0.1,
          far: 120,
        }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onPointerMissed={() => selectHotspot(null)}
      >
        <Suspense fallback={null}>
          <LightingAndSky />
          <CameraRig />
          <TerrainBase />
          <DalatStudio onOpenResume={onOpenResume} />
          <PineTrees />
          <Atmosphere />
        </Suspense>
      </Canvas>
    </div>
  );
}
