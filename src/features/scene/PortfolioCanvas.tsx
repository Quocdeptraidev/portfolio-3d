import { PerformanceMonitor } from '@react-three/drei';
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
import { detectWebGLProfile, WEBGL_PROFILES } from './utils/webgl';

interface PortfolioCanvasProps {
  locale: Locale;
}

interface WebGLContextMonitorProps {
  onContextLost: () => void;
}

interface ShadowQualitySyncProps {
  isLowPerfMode: boolean;
}

const FRAMELOOP_MODE = {
  ALWAYS: 'always',
  DEMAND: 'demand',
} as const;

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

/**
 * Đồng bộ bật/tắt shadow map trực tiếp trên WebGLRenderer mà không cần remount `<Canvas>`.
 */
function ShadowQualitySync({ isLowPerfMode }: ShadowQualitySyncProps) {
  const gl = useThree((state) => state.gl);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    gl.shadowMap.enabled = !isLowPerfMode;
    gl.shadowMap.needsUpdate = true;
    invalidate();
  }, [gl, invalidate, isLowPerfMode]);

  return null;
}

/**
 * Kích hoạt render khung hình mới khi trạng thái cảnh thay đổi trong chế độ frameloop="demand".
 */
function SceneInvalidator() {
  const invalidate = useThree((state) => state.invalidate);
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const cameraCommand = useSceneStore((state) => state.cameraCommand);
  const isPaused = useSceneStore((state) => state.isPaused);

  useEffect(() => {
    invalidate();
  }, [activeHotspot, cameraCommand, invalidate, isPaused, timeOfDay]);

  return null;
}

export function PortfolioCanvas({ locale }: PortfolioCanvasProps) {
  const selectHotspot = useSceneStore((state) => state.selectHotspot);
  const isLowPerfMode = useSceneStore((state) => state.isLowPerfMode);
  const isPaused = useSceneStore((state) => state.isPaused);
  const setLowPerfMode = useSceneStore((state) => state.setLowPerfMode);

  const webglProfile = useMemo(() => detectWebGLProfile(), []);
  const [hasContextLost, setHasContextLost] = useState(false);
  const [adaptiveDpr, setAdaptiveDpr] = useState<number>(() =>
    webglProfile === WEBGL_PROFILES.LOW ? 0.85 : 1.5,
  );
  const t = getTranslations(locale);

  const handleContextLost = useCallback(() => {
    setHasContextLost(true);
  }, []);

  const handlePerformanceDecline = useCallback(() => {
    setAdaptiveDpr(1);
    setLowPerfMode(true);
  }, [setLowPerfMode]);

  const fallback = <SceneFallbackBackdrop locale={locale} />;
  const resolvedDpr: number | [number, number] = isLowPerfMode ? 0.85 : [1, adaptiveDpr];
  const resolvedFrameloop =
    isLowPerfMode || isPaused ? FRAMELOOP_MODE.DEMAND : FRAMELOOP_MODE.ALWAYS;

  if (webglProfile === WEBGL_PROFILES.UNSUPPORTED || hasContextLost) {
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
          frameloop={resolvedFrameloop}
          shadows={!isLowPerfMode}
          dpr={resolvedDpr}
          camera={{
            position: DEFAULT_CAMERA_PRESET.position,
            fov: 35,
            near: 0.1,
            far: 120,
          }}
          gl={{
            antialias: !isLowPerfMode,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          onPointerMissed={() => selectHotspot(null)}
        >
          {!isLowPerfMode && (
            <PerformanceMonitor
              ms={400}
              iterations={8}
              bounds={(refreshRate) => (refreshRate > 90 ? [45, 85] : [35, 55])}
              onDecline={handlePerformanceDecline}
            />
          )}
          <WebGLContextMonitor onContextLost={handleContextLost} />
          <ShadowQualitySync isLowPerfMode={isLowPerfMode} />
          <SceneInvalidator />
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
