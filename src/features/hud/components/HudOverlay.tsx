import { getTranslations, type Locale } from '@/i18n';
import { HOTSPOTS } from '@/shared/config/hotspots';
import type { HotspotId, TimeOfDay } from '@/shared/types/portfolio';
import { cn } from '@/shared/utils/cn';

interface HudOverlayProps {
  timeOfDay: TimeOfDay;
  activeHotspot: HotspotId | null;
  locale: Locale;
  onToggleTimeOfDay: () => void;
  onToggleLocale: () => void;
  onSelectHotspot: (id: HotspotId) => void;
}

export function HudOverlay({
  timeOfDay,
  activeHotspot,
  locale,
  onToggleTimeOfDay,
  onToggleLocale,
  onSelectHotspot,
}: HudOverlayProps) {
  const t = getTranslations(locale);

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
            className="inline-flex items-center gap-2.5 rounded-card border border-card-border bg-card px-4 py-2.5 text-xs font-medium text-ink shadow-soft"
            onClick={onToggleTimeOfDay}
            aria-label={t.time.toggleLabel}
          >
            <span className="text-base text-sun">{timeOfDay === 'day' ? '☀' : '☾'}</span>
            <span>{timeOfDay === 'day' ? t.time.day : t.time.night}</span>
          </button>
        </div>
      </header>

      <footer className="flex justify-center">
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
                onClick={() => onSelectHotspot(spot.id)}
              >
                {t.nav[spot.id]}
              </button>
            );
          })}
        </nav>
      </footer>
    </div>
  );
}
