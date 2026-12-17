import { create } from 'zustand';
import { CAMERA_COMMANDS, type CameraCommandType } from '@/shared/config/controls';
import { TIME_OF_DAY } from '@/shared/constants';
import type { HotspotId, TimeOfDay } from '@/shared/types/portfolio';

export interface CameraCommand {
  type: CameraCommandType;
  seq: number;
}

export interface SceneStoreState {
  timeOfDay: TimeOfDay;
  isPaused: boolean;
  activeHotspot: HotspotId | null;
  hasDismissedWelcome: boolean;
  cameraCommand: CameraCommand | null;

  toggleTimeOfDay: () => void;
  setTimeOfDay: (mode: TimeOfDay) => void;
  togglePause: () => void;
  selectHotspot: (id: HotspotId | null) => void;
  clearHotspot: () => void;
  dismissWelcome: () => void;
  triggerCameraCommand: (type: CameraCommandType) => void;
}

export const useSceneStore = create<SceneStoreState>((set) => ({
  timeOfDay: TIME_OF_DAY.DAY,
  isPaused: false,
  activeHotspot: null,
  hasDismissedWelcome: false,
  cameraCommand: null,

  toggleTimeOfDay: () =>
    set((state) => ({
      timeOfDay: state.timeOfDay === TIME_OF_DAY.DAY ? TIME_OF_DAY.NIGHT : TIME_OF_DAY.DAY,
    })),

  setTimeOfDay: (mode) => set({ timeOfDay: mode }),

  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),

  selectHotspot: (id) =>
    set((state) => ({
      activeHotspot: state.activeHotspot === id ? null : id,
    })),

  clearHotspot: () => set({ activeHotspot: null }),

  dismissWelcome: () => set({ hasDismissedWelcome: true }),

  triggerCameraCommand: (type) =>
    set((state) => ({
      activeHotspot: type === CAMERA_COMMANDS.RESET ? null : state.activeHotspot,
      cameraCommand: {
        type,
        seq: (state.cameraCommand?.seq ?? 0) + 1,
      },
    })),
}));
