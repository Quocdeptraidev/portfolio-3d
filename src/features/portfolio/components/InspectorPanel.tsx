import { X } from 'lucide-react';
import type { ComponentType } from 'react';
import { useCameraController, useSceneStore } from '@/features/scene';
import { getTranslations, type Locale } from '@/i18n';
import { getHotspotById } from '@/shared/config/hotspots';
import { HOTSPOT_IDS } from '@/shared/constants';
import type { HotspotId } from '@/shared/types/portfolio';
import { AboutView } from './AboutView';
import { ContactView } from './ContactView';
import { ExperienceView } from './ExperienceView';
import { ProjectsView } from './ProjectsView';
import { SkillsView } from './SkillsView';

interface InspectorPanelProps {
  locale: Locale;
}

const PANEL_VIEW_MAP: Record<HotspotId, ComponentType<{ locale: Locale }>> = {
  [HOTSPOT_IDS.ABOUT]: AboutView,
  [HOTSPOT_IDS.PROJECTS]: ProjectsView,
  [HOTSPOT_IDS.SKILLS]: SkillsView,
  [HOTSPOT_IDS.EXPERIENCE]: ExperienceView,
  [HOTSPOT_IDS.CONTACT]: ContactView,
};

export function InspectorPanel({ locale }: InspectorPanelProps) {
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const { clearHotspot } = useCameraController();
  const t = getTranslations(locale);

  if (!activeHotspot) return null;

  const hotspot = getHotspotById(activeHotspot);
  if (!hotspot) return null;

  const ActiveView = PANEL_VIEW_MAP[activeHotspot];

  return (
    <aside
      className="pointer-events-auto flex max-h-[62dvh] w-full max-w-md transform-gpu flex-col overflow-hidden rounded-card border border-card-border bg-card shadow-soft"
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
        className="overflow-y-auto overscroll-contain px-5 py-4 will-change-scroll"
        onWheel={(event) => event.stopPropagation()}
      >
        <ActiveView locale={locale} />
      </div>
    </aside>
  );
}
