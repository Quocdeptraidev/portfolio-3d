export type TimeOfDay = 'day' | 'night';

export type HotspotId = 'about' | 'projects' | 'skills' | 'experience' | 'contact';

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
