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

export const CAPABILITY_IDS = {
  FRONTEND: 'frontend',
  BACKEND: 'backend',
} as const;

export const PIN_ACCENT = {
  PINE: 'pine',
  TERRACOTTA: 'terracotta',
  SUN: 'sun',
} as const;

export const TECH_ICON_IDS = {
  REACT: 'react',
  NEXTJS: 'nextjs',
  TYPESCRIPT: 'typescript',
  JAVASCRIPT: 'javascript',
  HTML5: 'html5',
  CSS3: 'css3',
  TAILWIND: 'tailwind',
  ANTD: 'antd',
  SHADCN: 'shadcn',
  FIGMA: 'figma',
  RESPONSIVE: 'responsive',
  RHF: 'rhf',
  TANSTACK: 'tanstack',
  REDUX: 'redux',
  ZUSTAND: 'zustand',
  API: 'api',
  NESTJS: 'nestjs',
  CURSOR: 'cursor',
  CHATGPT: 'chatgpt',
  CLAUDE: 'claude',
  GIT: 'git',
  GITHUB: 'github',
  GITLAB: 'gitlab',
  VITE: 'vite',
  ESLINT: 'eslint',
  AWS: 'aws',
} as const;
