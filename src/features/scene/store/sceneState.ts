import type { HotspotId, TimeOfDay } from '@/shared/types/portfolio';

export interface SceneState {
  timeOfDay: TimeOfDay;
  isPaused: boolean;
  activeHotspot: HotspotId | null;
  hasDismissedWelcome: boolean;
}

export const INITIAL_SCENE_STATE: SceneState = {
  timeOfDay: 'day',
  isPaused: false,
  activeHotspot: null,
  hasDismissedWelcome: false,
};
