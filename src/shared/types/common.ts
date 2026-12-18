import type { HOTSPOT_IDS, LOCALES, TIME_OF_DAY } from '@/shared/constants/app';

export type TimeOfDay = (typeof TIME_OF_DAY)[keyof typeof TIME_OF_DAY];

export type Locale = (typeof LOCALES)[keyof typeof LOCALES];

export type HotspotId = (typeof HOTSPOT_IDS)[keyof typeof HOTSPOT_IDS];

export type LocalizedText = Record<Locale, string>;

export type Vec3 = [number, number, number];

export interface CameraPreset {
  position: Vec3;
  target: Vec3;
}

export interface HotspotConfig {
  id: HotspotId;
  objectName: LocalizedText;
  shortDescription: LocalizedText;
  camera: CameraPreset;
}
