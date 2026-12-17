import { useEffect } from 'react';
import { isInteractiveTarget, isTypingTarget, KEYBOARD_SHORTCUTS } from '@/shared/config/controls';
import { useCameraController } from './useCameraController';

/**
 * Lắng nghe phím tắt toàn cục cho Scene 3D dựa trên cấu hình `KEYBOARD_SHORTCUTS`.
 * - Q / E: Xoay trái / phải
 * - R: Đặt lại góc nhìn ban đầu
 * - T: Đổi ánh sáng Ngày / Đêm
 * - Space: Tạm dừng / Tiếp tục chuyển động
 * - Esc: Đóng đối tượng đang chọn
 * - 1..5: Focus nhanh tới 5 khu vực Portfolio
 */
export function useSceneKeyboardControls() {
  const {
    rotateLeft,
    rotateRight,
    resetView,
    togglePause,
    toggleTimeOfDay,
    selectHotspot,
    clearHotspot,
  } = useCameraController();

  useEffect(() => {
    const keyActions: Record<string, () => void> = {
      [KEYBOARD_SHORTCUTS.rotateLeft]: rotateLeft,
      [KEYBOARD_SHORTCUTS.rotateRight]: rotateRight,
      [KEYBOARD_SHORTCUTS.resetView]: resetView,
      [KEYBOARD_SHORTCUTS.toggleTimeOfDay]: toggleTimeOfDay,
      [KEYBOARD_SHORTCUTS.clearHotspot]: clearHotspot,
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;

      const key = event.key.toLowerCase();

      const mappedAction = keyActions[key];
      if (mappedAction) {
        mappedAction();
        return;
      }

      if (key === KEYBOARD_SHORTCUTS.togglePause && !isInteractiveTarget(event.target)) {
        event.preventDefault();
        togglePause();
        return;
      }

      const hotspotId = KEYBOARD_SHORTCUTS.hotspots[key];
      if (hotspotId) {
        selectHotspot(hotspotId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    clearHotspot,
    resetView,
    rotateLeft,
    rotateRight,
    selectHotspot,
    togglePause,
    toggleTimeOfDay,
  ]);
}
