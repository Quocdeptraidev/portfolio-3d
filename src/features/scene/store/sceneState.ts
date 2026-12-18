import { HOTSPOT_IDS, TIME_OF_DAY } from '@/shared/constants';
import type { HotspotId, TimeOfDay } from '@/shared/types/common';

export interface SceneState {
  timeOfDay: TimeOfDay;
  isPaused: boolean;
  activeHotspot: HotspotId | null;
}

export const INITIAL_SCENE_STATE: SceneState = {
  timeOfDay: TIME_OF_DAY.DAY,
  isPaused: false,
  activeHotspot: HOTSPOT_IDS.ABOUT,
};
