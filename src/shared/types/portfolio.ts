import type { HOTSPOT_IDS, LOCALES, TIME_OF_DAY } from '@/shared/constants/app';

export type TimeOfDay = (typeof TIME_OF_DAY)[keyof typeof TIME_OF_DAY];

export type Locale = (typeof LOCALES)[keyof typeof LOCALES];

export type HotspotId = (typeof HOTSPOT_IDS)[keyof typeof HOTSPOT_IDS];

export type Vec3 = [number, number, number];

export interface CameraPreset {
  position: Vec3;
  target: Vec3;
}

export interface HotspotConfig {
  id: HotspotId;
  objectName: string;
  shortDescription: string;
  camera: CameraPreset;
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  year: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  highlight: string;
}

export interface ProfileData {
  fullName: string;
  role: string;
  location: string;
  bio: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}
