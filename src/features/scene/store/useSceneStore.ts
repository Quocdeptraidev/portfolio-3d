import { create } from 'zustand';
import { CAMERA_COMMANDS, type CameraCommandType } from '@/shared/config/controls';
import { HOTSPOT_IDS, STORAGE_KEYS, TIME_OF_DAY } from '@/shared/constants';
import type { HotspotId, ScenePropId, TimeOfDay } from '@/shared/types/common';
import { readStorageItem, writeStorageItem } from '@/shared/utils/storage';
import { detectWebGLProfile, WEBGL_PROFILES } from '../utils/webgl';

export interface CameraCommand {
  type: CameraCommandType;
  seq: number;
}

const FULLSCREEN_PANEL_HOTSPOTS = new Set<HotspotId>([HOTSPOT_IDS.PROJECTS, HOTSPOT_IDS.SKILLS]);

/**
 * Trả về true khi bảng thông tin toàn màn hình đang che cảnh 3D (có thể tạm nghỉ animation nền).
 */
export function isBackgroundSceneOccluded(activeHotspot: HotspotId | null): boolean {
  if (!activeHotspot) return false;
  return FULLSCREEN_PANEL_HOTSPOTS.has(activeHotspot);
}

export interface SceneStoreState {
  timeOfDay: TimeOfDay;
  isPaused: boolean;
  isLowPerfMode: boolean;
  activeHotspot: HotspotId | null;
  hoveredProp: ScenePropId | null;
  cameraCommand: CameraCommand | null;

  toggleTimeOfDay: () => void;
  setTimeOfDay: (mode: TimeOfDay) => void;
  togglePause: () => void;
  setLowPerfMode: (enabled: boolean) => void;
  selectHotspot: (id: HotspotId | null) => void;
  clearHotspot: () => void;
  setHoveredProp: (prop: ScenePropId | null) => void;
  triggerCameraCommand: (type: CameraCommandType) => void;
}

function resolveInitialTimeOfDay(): TimeOfDay {
  const saved = readStorageItem(STORAGE_KEYS.TIME_OF_DAY);
  if (saved === TIME_OF_DAY.DAY || saved === TIME_OF_DAY.NIGHT) return saved;
  return TIME_OF_DAY.DAY;
}

export const useSceneStore = create<SceneStoreState>((set) => ({
  timeOfDay: resolveInitialTimeOfDay(),
  isPaused: false,
  isLowPerfMode: detectWebGLProfile() === WEBGL_PROFILES.LOW,
  activeHotspot: HOTSPOT_IDS.ABOUT,
  hoveredProp: null,
  cameraCommand: null,

  toggleTimeOfDay: () =>
    set((state) => {
      const next = state.timeOfDay === TIME_OF_DAY.DAY ? TIME_OF_DAY.NIGHT : TIME_OF_DAY.DAY;
      writeStorageItem(STORAGE_KEYS.TIME_OF_DAY, next);
      return { timeOfDay: next };
    }),

  setTimeOfDay: (mode) => {
    writeStorageItem(STORAGE_KEYS.TIME_OF_DAY, mode);
    set({ timeOfDay: mode });
  },

  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),

  setLowPerfMode: (enabled) => set({ isLowPerfMode: enabled }),

  selectHotspot: (id) =>
    set((state) => ({
      activeHotspot: state.activeHotspot === id ? null : id,
    })),

  clearHotspot: () => set({ activeHotspot: null }),

  setHoveredProp: (prop) => set({ hoveredProp: prop }),

  triggerCameraCommand: (type) =>
    set((state) => ({
      activeHotspot: type === CAMERA_COMMANDS.RESET ? null : state.activeHotspot,
      cameraCommand: {
        type,
        seq: (state.cameraCommand?.seq ?? 0) + 1,
      },
    })),
}));
