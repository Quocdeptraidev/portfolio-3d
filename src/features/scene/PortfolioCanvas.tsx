import { Canvas, useThree } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import {
  CameraRig,
  LightingAndSky,
  SceneFallbackBackdrop,
  WebGLErrorBoundary,
} from '@/features/scene/components';
import { Atmosphere, PineTrees, TerrainBase } from '@/features/scene/environment';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { DalatStudio } from '@/features/scene/studio';
import { getTranslations, type Locale } from '@/i18n';
import { DEFAULT_CAMERA_PRESET } from '@/shared/constants/scene';
import { isWebGLSupported } from './utils/webgl';

interface PortfolioCanvasProps {
  locale: Locale;
}

interface WebGLContextMonitorProps {
  onContextLost: () => void;
}

/**
 * Lắng nghe `webglcontextlost` bên trong cây con của `<Canvas>` để cleanup chạy TRƯỚC khi
 * R3F giải phóng context lúc unmount (tránh false-positive ở React StrictMode / Vite HMR).
 */
function WebGLContextMonitor({ onContextLost }: WebGLContextMonitorProps) {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const canvas = gl.domElement;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onContextLost();
    };

    canvas.addEventListener('webglcontextlost', handleContextLost);
    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLost);
    };
  }, [gl, onContextLost]);

  return null;
}

export function PortfolioCanvas({ locale }: PortfolioCanvasProps) {
  const selectHotspot = useSceneStore((state) => state.selectHotspot);
  const webglAvailable = useMemo(() => isWebGLSupported(), []);
  const [hasContextLost, setHasContextLost] = useState(false);
  const t = getTranslations(locale);

  const handleContextLost = useCallback(() => {
    setHasContextLost(true);
  }, []);

  const fallback = <SceneFallbackBackdrop locale={locale} />;

  if (!webglAvailable || hasContextLost) {
    return (
      <div className="absolute inset-0 z-0" role="region" aria-label={t.scene.ariaLabel}>
        {fallback}
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0" role="region" aria-label={t.scene.ariaLabel}>
      <WebGLErrorBoundary fallback={fallback}>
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
          <WebGLContextMonitor onContextLost={handleContextLost} />
          <Suspense fallback={null}>
            <LightingAndSky />
            <CameraRig />
            <TerrainBase />
            <DalatStudio />
            <PineTrees />
            <Atmosphere />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
