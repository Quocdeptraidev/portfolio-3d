import { lazy, Suspense, useEffect, useState } from 'react';
import type { Locale } from '@/i18n';
import { detectWebGLProfile, WEBGL_PROFILES } from './utils/webgl';

const PortfolioCanvasImpl = lazy(() =>
  import('./PortfolioCanvas').then((mod) => ({ default: mod.PortfolioCanvas })),
);

const STANDARD_MOUNT_DELAY_MS = 120;
const LOW_PERF_MOUNT_DELAY_MS = 1200;

interface LazyPortfolioCanvasProps {
  locale: Locale;
}

export function PortfolioCanvas({ locale }: LazyPortfolioCanvasProps) {
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const profile = detectWebGLProfile();
    const delayMs =
      profile === WEBGL_PROFILES.LOW ? LOW_PERF_MOUNT_DELAY_MS : STANDARD_MOUNT_DELAY_MS;

    let cancelled = false;
    let timeoutId: number | null = null;
    let rafId = 0;

    const mountNow = () => {
      if (cancelled) return;
      setShouldMount(true);
    };

    const handleUserIntent = () => {
      mountNow();
    };

    rafId = window.requestAnimationFrame(() => {
      timeoutId = window.setTimeout(mountNow, delayMs);
    });

    window.addEventListener('pointerdown', handleUserIntent, { once: true, passive: true });
    window.addEventListener('keydown', handleUserIntent, { once: true });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      window.removeEventListener('pointerdown', handleUserIntent);
      window.removeEventListener('keydown', handleUserIntent);
    };
  }, []);

  if (!shouldMount) {
    return <div className="absolute inset-0 z-0 bg-canvas" aria-hidden="true" />;
  }

  return (
    <Suspense fallback={<div className="absolute inset-0 z-0 bg-canvas" aria-hidden="true" />}>
      <PortfolioCanvasImpl locale={locale} />
    </Suspense>
  );
}
