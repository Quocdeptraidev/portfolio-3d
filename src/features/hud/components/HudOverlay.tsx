import { Moon, Sun } from 'lucide-react';
import { useSceneStore } from '@/features/scene';
import { getTranslations, type Locale } from '@/i18n';
import { getHotspotById, HOTSPOTS } from '@/shared/config/hotspots';
import { TIME_OF_DAY } from '@/shared/constants';
import { cn } from '@/shared/utils/cn';
import { CameraToolbar } from './CameraToolbar';

interface HudOverlayProps {
  locale: Locale;
  onToggleLocale: () => void;
}

export function HudOverlay({ locale, onToggleLocale }: HudOverlayProps) {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const toggleTimeOfDay = useSceneStore((state) => state.toggleTimeOfDay);
  const selectHotspot = useSceneStore((state) => state.selectHotspot);

  const t = getTranslations(locale);
  const isDay = timeOfDay === TIME_OF_DAY.DAY;
  const currentHotspot = activeHotspot ? getHotspotById(activeHotspot) : null;

  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4 sm:px-8 sm:py-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-3">
            <h1 className="m-0 font-display text-2xl font-extrabold leading-none tracking-tight text-ink sm:text-3xl">
              {t.brand.name}
            </h1>
            <span className="text-[10px] font-semibold tracking-[2.5px] text-pine uppercase">
              {t.brand.tag}
            </span>
          </div>
          <p className="m-0 text-xs text-ink-muted">{t.brand.subtitle}</p>
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            className="inline-flex items-center rounded-card border border-card-border bg-card px-3.5 py-2.5 text-xs font-semibold text-ink shadow-soft"
            onClick={onToggleLocale}
            aria-label="Switch language"
          >
            {locale.toUpperCase()}
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-card border border-card-border bg-card px-4 py-2.5 text-xs font-medium text-ink shadow-soft"
            onClick={toggleTimeOfDay}
            aria-label={t.time.toggleLabel}
          >
            {isDay ? (
              <Sun className="h-4 w-4 text-sun" />
            ) : (
              <Moon className="h-4 w-4 text-sun" />
            )}
            <span>{isDay ? t.time.day : t.time.night}</span>
          </button>
        </div>
      </header>

      <footer className="flex flex-col items-center gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="hidden w-44 sm:block">
          {currentHotspot && (
            <aside className="pointer-events-auto rounded-card border border-card-border bg-card px-4 py-3 shadow-soft backdrop-blur-sm">
              <p className="m-0 font-display text-sm font-bold text-ink">
                {currentHotspot.objectName}
              </p>
              <p className="mt-1 mb-0 text-[11px] leading-relaxed text-ink-muted">
                {currentHotspot.shortDescription}
              </p>
            </aside>
          )}
        </div>

        <nav
          className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-card border border-card-border bg-card p-2 shadow-soft backdrop-blur-sm"
          aria-label={t.nav.ariaLabel}
        >
          {HOTSPOTS.map((spot) => {
            const isActive = activeHotspot === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                className={cn(
                  'rounded-xl px-4 py-2 text-xs font-medium transition-colors',
                  isActive ? 'bg-pill-active text-on-accent' : 'text-ink hover:bg-pill',
                )}
                onClick={() => selectHotspot(spot.id)}
              >
                {t.nav[spot.id]}
              </button>
            );
          })}
        </nav>

        <div className="flex justify-end sm:w-44">
          <CameraToolbar locale={locale} />
        </div>
      </footer>
    </div>
  );
}
