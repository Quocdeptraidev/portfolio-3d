import { getTranslations, type Locale } from '@/i18n';
import { getHotspotById } from '@/shared/config/hotspots';
import type { HotspotId, TimeOfDay } from '@/shared/types/portfolio';

interface PortfolioCanvasProps {
  timeOfDay: TimeOfDay;
  activeHotspot: HotspotId | null;
  locale: Locale;
}

/**
 * Khung chờ cho <Canvas> của React Three Fiber.
 * Sau khi cài `three` + `@react-three/fiber`, component này sẽ render cảnh Diorama 3D.
 */
export function PortfolioCanvas({ timeOfDay, activeHotspot, locale }: PortfolioCanvasProps) {
  const t = getTranslations(locale);
  const currentHotspot = activeHotspot ? getHotspotById(activeHotspot) : null;

  return (
    <div
      className="absolute inset-0 grid place-items-center bg-canvas transition-colors duration-500"
      aria-label={t.scene.ariaLabel}
    >
      <div className="max-w-md rounded-card border border-card-border bg-card px-8 py-6 text-center shadow-soft backdrop-blur-sm">
        <h2 className="mb-2 font-display text-xl font-bold text-ink">
          {currentHotspot ? currentHotspot.objectName : t.scene.readyTitle}
        </h2>
        <p className="m-0 text-xs leading-relaxed text-ink-muted">
          {currentHotspot
            ? currentHotspot.shortDescription
            : timeOfDay === 'day'
              ? t.scene.readyDescriptionDay
              : t.scene.readyDescriptionNight}
        </p>
      </div>
    </div>
  );
}
