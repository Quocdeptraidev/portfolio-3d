import awsPhoto from '@/assets/images/aws.png';
import mebiPhoto from '@/assets/images/mebi.webp';
import { LOCALES } from '@/shared/constants';
import { EXTERNAL_LINKS, PIN_ACCENT, TECH_ICON_IDS } from '../constants';
import type { CertificationItem, ExperienceItem, SkillGroup } from '../types';

export const SKILLS_DATA: SkillGroup[] = [
  {
    id: 'core',
    category: {
      [LOCALES.VI]: 'Core Frontend',
      [LOCALES.EN]: 'Core',
    },
    pinAccent: PIN_ACCENT.PINE,
    items: [
      { name: 'React.js', icon: TECH_ICON_IDS.REACT },
      { name: 'Next.js', detail: 'App/Pages Router · CSR/SSR', icon: TECH_ICON_IDS.NEXTJS },
      { name: 'TypeScript', icon: TECH_ICON_IDS.TYPESCRIPT },
      { name: 'JavaScript (ES6+)', icon: TECH_ICON_IDS.JAVASCRIPT },
      { name: 'HTML5', icon: TECH_ICON_IDS.HTML5 },
      { name: 'CSS3 / SCSS', icon: TECH_ICON_IDS.CSS3 },
    ],
  },
  {
    id: 'ui-styling',
    category: {
      [LOCALES.VI]: 'UI & Styling',
      [LOCALES.EN]: 'UI & Styling',
    },
    pinAccent: PIN_ACCENT.TERRACOTTA,
    items: [
      { name: 'Tailwind CSS', icon: TECH_ICON_IDS.TAILWIND },
      { name: 'Ant Design', icon: TECH_ICON_IDS.ANTD },
      { name: 'Shadcn / MUI', icon: TECH_ICON_IDS.SHADCN },
      { name: 'Figma-to-Code', icon: TECH_ICON_IDS.FIGMA },
      { name: 'Responsive Web Design', icon: TECH_ICON_IDS.RESPONSIVE },
    ],
  },
  {
    id: 'state-data',
    category: {
      [LOCALES.VI]: 'State & Data',
      [LOCALES.EN]: 'State & Data',
    },
    pinAccent: PIN_ACCENT.SUN,
    items: [
      { name: 'React Hook Form', icon: TECH_ICON_IDS.RHF },
      { name: 'TanStack Query', icon: TECH_ICON_IDS.TANSTACK },
      { name: 'Redux Toolkit', icon: TECH_ICON_IDS.REDUX },
      { name: 'Zustand', icon: TECH_ICON_IDS.ZUSTAND },
      { name: 'RESTful APIs', icon: TECH_ICON_IDS.API },
      { name: 'NestJS', detail: 'Backend', icon: TECH_ICON_IDS.NESTJS },
    ],
  },
  {
    id: 'ai-coding',
    category: {
      [LOCALES.VI]: 'AI-Assisted Coding',
      [LOCALES.EN]: 'AI-Assisted Coding',
    },
    pinAccent: PIN_ACCENT.TERRACOTTA,
    items: [
      { name: 'Cursor', icon: TECH_ICON_IDS.CURSOR },
      { name: 'ChatGPT', icon: TECH_ICON_IDS.CHATGPT },
      { name: 'Claude', icon: TECH_ICON_IDS.CLAUDE },
    ],
  },
  {
    id: 'tools-workflow',
    category: {
      [LOCALES.VI]: 'Tools & Workflow',
      [LOCALES.EN]: 'Tools & Workflow',
    },
    pinAccent: PIN_ACCENT.PINE,
    items: [
      { name: 'Git', icon: TECH_ICON_IDS.GIT },
      { name: 'GitHub', icon: TECH_ICON_IDS.GITHUB },
      { name: 'GitLab', icon: TECH_ICON_IDS.GITLAB },
      { name: 'Figma', icon: TECH_ICON_IDS.FIGMA },
      { name: 'Vite', icon: TECH_ICON_IDS.VITE },
      { name: 'ESLint / Prettier', icon: TECH_ICON_IDS.ESLINT },
      { name: 'AI Workflows', detail: 'Cursor · Claude', icon: TECH_ICON_IDS.CLAUDE },
    ],
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'aws-well-architected-proficient',
    title: 'AWS Well-Architected Proficient',
    issuer: 'Amazon Web Services Training and Certification',
    issuedDate: '05/2025',
    credentialUrl: EXTERNAL_LINKS.CERTIFICATIONS.AWS_WELL_ARCHITECTED_CREDLY,
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'mebisoft',
    period: {
      [LOCALES.VI]: '11/2025 → Hiện tại',
      [LOCALES.EN]: '11/2025 → Present',
    },
    role: {
      [LOCALES.VI]: 'Frontend Engineer',
      [LOCALES.EN]: 'Frontend Engineer',
    },
    organization: 'Mebisoft',
    imageUrl: mebiPhoto,
  },
  {
    id: 'wisdomrobotics',
    period: {
      [LOCALES.VI]: '10/2025 → 12/2025',
      [LOCALES.EN]: '10/2025 → 12/2025',
    },
    role: {
      [LOCALES.VI]: 'Freelance Full-Stack Developer (Remote)',
      [LOCALES.EN]: 'Freelance Full-Stack Developer (Remote)',
    },
    organization: 'WISDOMROBOTICS COMPANY LIMITED',
  },
  {
    id: 'aws-study-group',
    period: {
      [LOCALES.VI]: '12/05/2025 → 12/08/2025',
      [LOCALES.EN]: '12/05/2025 → 12/08/2025',
    },
    role: {
      [LOCALES.VI]: 'First Cloud Journey Trainee',
      [LOCALES.EN]: 'First Cloud Journey Trainee',
    },
    organization: 'AWS Study Group Vietnam',
    imageUrl: awsPhoto,
  },
];
