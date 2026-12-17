import { EXTERNAL_LINKS, LOCALES } from '@/shared/constants';
import type { CertificationItem, ExperienceItem, SkillGroup } from '@/shared/types/portfolio';

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: {
      [LOCALES.VI]: 'Frontend Cốt Lõi',
      [LOCALES.EN]: 'Core Frontend',
    },
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES2022+)', 'Tailwind CSS'],
  },
  {
    category: {
      [LOCALES.VI]: 'Kiến Trúc & Hiệu Năng',
      [LOCALES.EN]: 'Architecture & Performance',
    },
    items: [
      'CSR / SSR Optimization',
      'Feature-Based Architecture',
      'Realtime State Management',
      'Multi-step Workflows',
      'Heavy API Integration',
    ],
  },
  {
    category: {
      [LOCALES.VI]: 'Cloud & Networking (AWS)',
      [LOCALES.EN]: 'Cloud & Networking (AWS)',
    },
    items: ['AWS VPC', 'Transit Gateway', 'EC2', 'Security Groups', 'Hub-and-Spoke Architecture'],
  },
  {
    category: {
      [LOCALES.VI]: '3D Web & Công Cụ',
      [LOCALES.EN]: '3D Web & Tooling',
    },
    items: [
      'Three.js',
      'React Three Fiber',
      'Zustand',
      'Vite',
      'Git / GitHub / GitLab',
      'ESLint & Prettier',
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
    period: '01/07/2025 — 26/07/2025',
    role: {
      [LOCALES.VI]: 'First Cloud Journey Trainee (Thực tập sinh)',
      [LOCALES.EN]: 'First Cloud Journey Trainee',
    },
    organization: 'AWS Study Group Vietnam',
    highlight: {
      [LOCALES.VI]:
        'Tham gia chương trình thực tập First Cloud Journey và hoàn thành workshop cuối kỳ thiết kế, triển khai kiến trúc mạng multi-VPC theo mô hình hub-and-spoke với AWS Transit Gateway, VPC, EC2 và Security Groups.',
      [LOCALES.EN]:
        'Completed the First Cloud Journey internship and delivered the capstone workshop designing and deploying a hub-and-spoke multi-VPC network architecture using AWS Transit Gateway, VPC, EC2, and Security Groups.',
    },
  },
  {
    period: '2024 — Present',
    role: {
      [LOCALES.VI]: 'Frontend Engineer',
      [LOCALES.EN]: 'Frontend Engineer',
    },
    organization: 'Production Platform (40+ Modules)',
    highlight: {
      [LOCALES.VI]:
        'Xây dựng và tối ưu các ứng dụng web quy mô lớn bằng React.js, Next.js và TypeScript; làm việc chặt chẽ cùng Designer, Backend và DevOps để bàn giao các luồng nghiệp vụ đa bước và realtime ổn định.',
      [LOCALES.EN]:
        'Engineered and scaled complex React.js / Next.js / TypeScript platforms with 40+ modules; collaborated closely with Designers, Backend, and DevOps to deliver reliable multi-step workflows and realtime features.',
    },
  },
];
