export const TIME_OF_DAY = {
  DAY: 'day',
  NIGHT: 'night',
} as const;

export const LOCALES = {
  VI: 'vi',
  EN: 'en',
} as const;

export const HOTSPOT_IDS = {
  ABOUT: 'about',
  PROJECTS: 'projects',
  SKILLS: 'skills',
  EXPERIENCE: 'experience',
  CONTACT: 'contact',
} as const;

export const PROJECT_SOURCE = {
  GITHUB: 'github',
  COMPANY: 'company',
} as const;

export const PROJECT_FILTER = {
  ALL: 'all',
  GITHUB: PROJECT_SOURCE.GITHUB,
  COMPANY: PROJECT_SOURCE.COMPANY,
} as const;

export const DEMO_TYPE = {
  LIVE: 'live',
  VIDEO: 'video',
  APP: 'app',
} as const;
