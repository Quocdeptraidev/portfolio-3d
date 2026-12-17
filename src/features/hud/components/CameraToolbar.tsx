import { Compass, Pause, Play, RotateCcw, RotateCw } from 'lucide-react';
import { useCameraController, useSceneStore } from '@/features/scene';
import { getTranslations, type Locale } from '@/i18n';

interface CameraToolbarProps {
  locale: Locale;
}

export function CameraToolbar({ locale }: CameraToolbarProps) {
  const isPaused = useSceneStore((state) => state.isPaused);
  const { rotateLeft, rotateRight, resetView, togglePause } = useCameraController();
  const t = getTranslations(locale);

  const buttonClass =
    'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-card-border bg-card text-ink shadow-soft transition-colors hover:bg-pill';

  return (
    <div className="pointer-events-auto flex items-center gap-2">
      <button
        type="button"
        className={buttonClass}
        onClick={rotateLeft}
        title={t.controls.rotateLeft}
        aria-label={t.controls.rotateLeft}
      >
        <RotateCcw className="h-4 w-4" />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={resetView}
        title={t.controls.resetView}
        aria-label={t.controls.resetView}
      >
        <Compass className="h-4 w-4" />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={rotateRight}
        title={t.controls.rotateRight}
        aria-label={t.controls.rotateRight}
      >
        <RotateCw className="h-4 w-4" />
      </button>

      <button
        type="button"
        className={buttonClass}
        onClick={togglePause}
        title={isPaused ? t.controls.play : t.controls.pause}
        aria-label={isPaused ? t.controls.play : t.controls.pause}
      >
        {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
      </button>
    </div>
  );
}
