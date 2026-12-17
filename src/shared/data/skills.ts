import { EXTERNAL_LINKS, LOCALES } from '@/shared/constants';
import type { CertificationItem, ExperienceItem, SkillGroup } from '@/shared/types/portfolio';

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: {
      [LOCALES.VI]: 'Frontend Cốt Lõi',
      [LOCALES.EN]: 'Core Frontend',
    },
    items: [
      'React.js',
      'Next.js',
      'React Native (Expo)',
      'TypeScript',
      'JavaScript (ES2022+)',
      'Tailwind CSS',
      'Ant Design',
      'TanStack Query',
    ],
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
      'Redux Toolkit',
      'Zustand',
      'Recharts',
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
    period: '11/2025 — Present',
    role: {
      [LOCALES.VI]: 'Frontend Engineer',
      [LOCALES.EN]: 'Frontend Engineer',
    },
    organization: 'Mebisoft',
    highlight: {
      [LOCALES.VI]:
        'Phát triển các nền tảng doanh nghiệp quy mô lớn gồm DAT Enterprise CRM & Omnichannel (40+ module, 150+ nhân sự) và Hệ thống vận hành nhân sự nội bộ (~30 module, 100+ nhân sự). Xây dựng thư viện Common Component dùng chung trên Ant Design v6, phát triển các module Nhân viên, Khách hàng, Tiềm năng, Cơ hội, Dashboard dữ liệu lớn, bộ lọc đồng bộ URL kèm AbortController và phân quyền RBAC.',
      [LOCALES.EN]:
        'Engineered enterprise-scale platforms including DAT Enterprise CRM & Omnichannel (40+ modules, 150+ staff) and the Internal HR Operations System (~30 modules, 100+ staff). Built reusable Ant Design v6 common component libraries, delivered Employees, Customers, Leads, Opportunities, and analytics dashboard modules, URL-synced filters with AbortController, and RBAC workflows.',
    },
  },
  {
    period: '10/2025 — 12/2025',
    role: {
      [LOCALES.VI]: 'Freelance Full-Stack Developer (Remote)',
      [LOCALES.EN]: 'Freelance Full-Stack Developer (Remote)',
    },
    organization: 'WISDOMROBOTICS COMPANY LIMITED · Trạm Điện Xanh',
    highlight: {
      [LOCALES.VI]:
        'Làm việc Full-Stack từ xa xây dựng ứng dụng Khách hàng & Admin bằng React Native (Expo), NativeWind cùng Backend Java Spring Boot (quản lý trạm sạc, điều khiển nguồn điện), kiểm thử Postman, tối ưu UX và tham gia quy trình build/release APK lên Google Play.',
      [LOCALES.EN]:
        'Remote Full-Stack development of Customer & Admin mobile apps with React Native (Expo) and NativeWind alongside Java Spring Boot REST APIs (charging station management and power control), validated endpoints via Postman, refined UX flows, and supported APK build and Google Play release.',
    },
  },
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
];
