import { HOTSPOT_IDS, INTERACTIVE_TAGS, TYPING_TAGS } from '@/shared/constants';
import type { HotspotId } from '@/shared/types/portfolio';

export const CAMERA_COMMANDS = {
  ROTATE_LEFT: 'rotate-left',
  ROTATE_RIGHT: 'rotate-right',
  RESET: 'reset',
} as const;

export type CameraCommandType = (typeof CAMERA_COMMANDS)[keyof typeof CAMERA_COMMANDS];

export const KEYBOARD_SHORTCUTS = {
  rotateLeft: 'q',
  rotateRight: 'e',
  resetView: 'r',
  toggleTimeOfDay: 't',
  togglePause: ' ',
  clearHotspot: 'escape',
  hotspots: {
    '1': HOTSPOT_IDS.ABOUT,
    '2': HOTSPOT_IDS.PROJECTS,
    '3': HOTSPOT_IDS.SKILLS,
    '4': HOTSPOT_IDS.EXPERIENCE,
    '5': HOTSPOT_IDS.CONTACT,
  } as Record<string, HotspotId>,
} as const;

/**
 * Kiểm tra người dùng có đang nhập liệu trong form/editor hay không
 * để tránh phím tắt kích hoạt nhầm.
 */
export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return TYPING_TAGS.has(target.tagName) || target.isContentEditable;
}

/**
 * Kiểm tra phần tử đang focus có phải nút bấm hoặc liên kết tương tác hay không.
 */
export function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return INTERACTIVE_TAGS.has(target.tagName);
}
