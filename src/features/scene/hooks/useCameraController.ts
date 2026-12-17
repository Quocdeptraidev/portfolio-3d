import { useCallback } from 'react';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { CAMERA_COMMANDS } from '@/shared/config/controls';

/**
 * Bộ điều khiển tập trung cho Camera & trạng thái Scene 3D.
 * Dùng chung cho cả HUD (CameraToolbar, BottomNav) và bộ lắng nghe phím tắt.
 */
export function useCameraController() {
  const triggerCameraCommand = useSceneStore((state) => state.triggerCameraCommand);
  const togglePause = useSceneStore((state) => state.togglePause);
  const toggleTimeOfDay = useSceneStore((state) => state.toggleTimeOfDay);
  const selectHotspot = useSceneStore((state) => state.selectHotspot);
  const clearHotspot = useSceneStore((state) => state.clearHotspot);

  const rotateLeft = useCallback(() => {
    triggerCameraCommand(CAMERA_COMMANDS.ROTATE_LEFT);
  }, [triggerCameraCommand]);

  const rotateRight = useCallback(() => {
    triggerCameraCommand(CAMERA_COMMANDS.ROTATE_RIGHT);
  }, [triggerCameraCommand]);

  const resetView = useCallback(() => {
    triggerCameraCommand(CAMERA_COMMANDS.RESET);
  }, [triggerCameraCommand]);

  return {
    rotateLeft,
    rotateRight,
    resetView,
    togglePause,
    toggleTimeOfDay,
    selectHotspot,
    clearHotspot,
  };
}
