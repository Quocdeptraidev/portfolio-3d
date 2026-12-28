import { Moon, Sparkles, Sun } from 'lucide-react';
import { InspectorPanel } from '@/features/portfolio';
import { useCameraController, useSceneStore } from '@/features/scene';
import { getTranslations, type Locale } from '@/i18n';
import { HOTSPOTS } from '@/shared/config/hotspots';
import { HOTSPOT_IDS, TIME_OF_DAY } from '@/shared/constants';
import type { HotspotId } from '@/shared/types/common';
import { cn } from '@/shared/utils/cn';
import { CameraToolbar } from './CameraToolbar';

const CENTERED_HOTSPOTS = new Set<HotspotId>([HOTSPOT_IDS.PROJECTS, HOTSPOT_IDS.SKILLS]);

interface HudOverlayProps {
  locale: Locale;
  onToggleLocale: () => void;
}

export function HudOverlay({ locale, onToggleLocale }: HudOverlayProps) {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const hoveredProp = useSceneStore((state) => state.hoveredProp);
  const { toggleTimeOfDay, selectHotspot } = useCameraController();

  const t = getTranslations(locale);
  const isDay = timeOfDay === TIME_OF_DAY.DAY;
  const timeLabel = isDay ? t.time.day : t.time.night;
  const localeCode = locale.toUpperCase();

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between gap-3 p-4 sm:px-8 sm:py-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="m-0 font-display text-2xl leading-none font-extrabold tracking-tight text-ink sm:text-3xl">
            {t.brand.name}
          </h1>
          <p className="m-0 text-xs text-ink-muted">{t.brand.subtitle}</p>
        </div>

        <div className="pointer-events-auto flex items-center gap-2.5">
          <button
            type="button"
            className="inline-flex items-center rounded-card border border-card-border bg-card px-3.5 py-2.5 text-xs font-semibold text-ink shadow-soft"
            onClick={onToggleLocale}
            aria-label={`${localeCode} — ${t.time.switchLanguage}`}
            title={t.time.switchLanguage}
          >
            {localeCode}
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-card border border-card-border bg-card px-4 py-2.5 text-xs font-medium text-ink shadow-soft"
            onClick={toggleTimeOfDay}
            aria-label={`${timeLabel} — ${t.time.toggleLabel}`}
          >
            {isDay ? <Sun className="h-4 w-4 text-sun" /> : <Moon className="h-4 w-4 text-sun" />}
            <span>{timeLabel}</span>
          </button>
        </div>
      </header>

      <div
        className={cn(
          'flex flex-1 items-center justify-center',
          activeHotspot && CENTERED_HOTSPOTS.has(activeHotspot)
            ? 'sm:justify-center'
            : 'sm:justify-end',
        )}
      >
        <InspectorPanel locale={locale} />
      </div>

      <div className="flex flex-col gap-2">
        {hoveredProp && !activeHotspot && (
          <div className="pointer-events-none flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-card-border bg-card px-3.5 py-1.5 text-xs font-semibold text-ink shadow-soft">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" />
              <span>{t.scene.props[hoveredProp]}</span>
            </span>
          </div>
        )}

        <footer className="flex flex-col items-center gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="hidden sm:block sm:w-44" />

          <nav
            className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-card border border-card-border bg-card p-2 shadow-soft"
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
    </div>
  );
}
