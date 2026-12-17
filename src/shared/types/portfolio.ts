import type {
  DEMO_TYPE,
  HOTSPOT_IDS,
  LOCALES,
  PROJECT_FILTER,
  PROJECT_SOURCE,
  TIME_OF_DAY,
} from '@/shared/constants/app';
import type { HttpsUrl } from '@/shared/constants/links';

export type TimeOfDay = (typeof TIME_OF_DAY)[keyof typeof TIME_OF_DAY];

export type Locale = (typeof LOCALES)[keyof typeof LOCALES];

export type HotspotId = (typeof HOTSPOT_IDS)[keyof typeof HOTSPOT_IDS];

export type ProjectSource = (typeof PROJECT_SOURCE)[keyof typeof PROJECT_SOURCE];

export type ProjectFilter = (typeof PROJECT_FILTER)[keyof typeof PROJECT_FILTER];

export type DemoType = (typeof DEMO_TYPE)[keyof typeof DEMO_TYPE];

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

export interface ProfileHighlight {
  value: string;
  label: LocalizedText;
}

export interface ProfileData {
  fullName: string;
  handle: string;
  role: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  highlights: ProfileHighlight[];
  emailUser: string;
  emailDomain: string;
  githubUrl: HttpsUrl;
  githubHandle: string;
  linkedinUrl: HttpsUrl;
  linkedinHandle: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  source: ProjectSource;
  role: LocalizedText;
  summary: LocalizedText;
  highlights?: LocalizedText[];
  tags: string[];
  year: string;
  demoUrl?: HttpsUrl;
  demoType?: DemoType;
  repoUrl?: HttpsUrl;
  certificateUrl?: HttpsUrl;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialUrl: HttpsUrl;
}

export interface SkillGroup {
  category: LocalizedText;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: LocalizedText;
  organization: string;
  highlight: LocalizedText;
}
