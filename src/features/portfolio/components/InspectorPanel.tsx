import { X } from 'lucide-react';
import { Suspense } from 'react';
import { useCameraController, useSceneStore } from '@/features/scene';
import { getTranslations, type Locale } from '@/i18n';
import { getHotspotById } from '@/shared/config/hotspots';
import { HOTSPOT_IDS } from '@/shared/constants';
import { AvatarTimelineView, SIDE_PANEL_VIEW_MAP, STANDALONE_VIEW_MAP } from '../views';

interface InspectorPanelProps {
  locale: Locale;
}

export function InspectorPanel({ locale }: InspectorPanelProps) {
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const { clearHotspot } = useCameraController();
  const t = getTranslations(locale);

  if (!activeHotspot) return null;

  const StandaloneView = STANDALONE_VIEW_MAP[activeHotspot];
  if (StandaloneView) {
    return (
      <Suspense fallback={null}>
        <StandaloneView locale={locale} onClose={clearHotspot} />
      </Suspense>
    );
  }

  if (activeHotspot === HOTSPOT_IDS.EXPERIENCE) {
    const experienceHotspot = getHotspotById(HOTSPOT_IDS.EXPERIENCE);
    return (
      <Suspense fallback={null}>
        <AvatarTimelineView
          locale={locale}
          title={experienceHotspot ? experienceHotspot.objectName[locale] : t.nav.experience}
          onClose={clearHotspot}
        />
      </Suspense>
    );
  }

  const hotspot = getHotspotById(activeHotspot);
  const ActiveView = SIDE_PANEL_VIEW_MAP[activeHotspot];
  if (!hotspot || !ActiveView) return null;

  return (
    <aside
      className="pointer-events-auto flex max-h-[72dvh] w-full max-w-lg transform-gpu flex-col overflow-hidden rounded-card border border-card-border bg-card shadow-soft"
      aria-label={hotspot.objectName[locale]}
    >
      <div className="flex items-center justify-between gap-3 border-b border-card-border px-5 py-3.5">
        <h2 className="m-0 font-display text-lg font-extrabold text-ink">
          {hotspot.objectName[locale]}
        </h2>

        <button
          type="button"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pill text-ink transition-colors hover:bg-pill-active hover:text-on-accent"
          onClick={clearHotspot}
          title={t.panel.close}
          aria-label={t.panel.close}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div
        data-panel-scroll="true"
        className="overflow-y-auto overscroll-contain px-5 py-4 will-change-scroll"
        onWheel={(event) => event.stopPropagation()}
      >
        <Suspense fallback={null}>
          <ActiveView locale={locale} />
        </Suspense>
      </div>
    </aside>
  );
}
