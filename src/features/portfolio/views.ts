import { type ComponentType, lazy } from 'react';
import type { Locale } from '@/i18n';
import { HOTSPOT_IDS } from '@/shared/constants';
import type { HotspotId } from '@/shared/types/common';

export interface SidePanelViewProps {
  locale: Locale;
}

export interface StandaloneViewProps {
  locale: Locale;
  onClose: () => void;
}

const AboutView = lazy(() =>
  import('./components/AboutView').then((mod) => ({ default: mod.AboutView })),
);
const ContactView = lazy(() =>
  import('./components/ContactView').then((mod) => ({ default: mod.ContactView })),
);
const SkillsPinboardView = lazy(() =>
  import('./components/SkillsPinboardView').then((mod) => ({ default: mod.SkillsPinboardView })),
);
const WorkstationMonitorView = lazy(() =>
  import('./components/WorkstationMonitorView').then((mod) => ({
    default: mod.WorkstationMonitorView,
  })),
);

export const AvatarTimelineView = lazy(() =>
  import('./components/AvatarTimelineView').then((mod) => ({ default: mod.AvatarTimelineView })),
);

export const STANDALONE_VIEW_MAP: Partial<Record<HotspotId, ComponentType<StandaloneViewProps>>> = {
  [HOTSPOT_IDS.PROJECTS]: WorkstationMonitorView,
  [HOTSPOT_IDS.SKILLS]: SkillsPinboardView,
};

export const SIDE_PANEL_VIEW_MAP: Partial<Record<HotspotId, ComponentType<SidePanelViewProps>>> = {
  [HOTSPOT_IDS.ABOUT]: AboutView,
  [HOTSPOT_IDS.CONTACT]: ContactView,
};
