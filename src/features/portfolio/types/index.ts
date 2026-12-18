import type { HttpsUrl } from '@/shared/constants';
import type { LocalizedText } from '@/shared/types/common';
import type {
  CAPABILITY_IDS,
  DEMO_TYPE,
  PIN_ACCENT,
  PROJECT_FILTER,
  PROJECT_SOURCE,
  TECH_ICON_IDS,
} from '../constants';

export type ProjectSource = (typeof PROJECT_SOURCE)[keyof typeof PROJECT_SOURCE];

export type ProjectFilter = (typeof PROJECT_FILTER)[keyof typeof PROJECT_FILTER];

export type DemoType = (typeof DEMO_TYPE)[keyof typeof DEMO_TYPE];

export type PinAccent = (typeof PIN_ACCENT)[keyof typeof PIN_ACCENT];

export type TechIconId = (typeof TECH_ICON_IDS)[keyof typeof TECH_ICON_IDS];

export type CapabilityId = (typeof CAPABILITY_IDS)[keyof typeof CAPABILITY_IDS];

export interface ProfileCapability {
  id: CapabilityId;
  label: LocalizedText;
  stack: string;
  detail: LocalizedText;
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
  capabilities: ProfileCapability[];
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

export interface SkillItem {
  name: string;
  detail?: string;
  icon: TechIconId;
}

export interface SkillGroup {
  id: string;
  category: LocalizedText;
  pinAccent: PinAccent;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  imageUrl?: string;
}
