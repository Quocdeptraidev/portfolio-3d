import { CONTACT_EMAIL_PARTS, EXTERNAL_LINKS, LOCALES } from '@/shared/constants';
import type { ProfileData } from '@/shared/types/portfolio';

export const PROFILE_DATA: ProfileData = {
  fullName: 'Nguyen Viet Quoc',
  handle: 'Quocdeptraidev',
  role: {
    [LOCALES.VI]: 'Frontend Engineer tư duy sản phẩm',
    [LOCALES.EN]: 'Product-minded Frontend Engineer',
  },
  location: {
    [LOCALES.VI]: 'TP. Hồ Chí Minh, Việt Nam',
    [LOCALES.EN]: 'Ho Chi Minh City, Vietnam',
  },
  summary: {
    [LOCALES.VI]:
      'Frontend Engineer tư duy sản phẩm, chuyên xây dựng các ứng dụng web quy mô lớn, lưu lượng truy cập cao với React.js, Next.js và TypeScript. Có kinh nghiệm triển khai các nền tảng phức tạp đa module (40+ modules) với tích hợp API chuyên sâu, quy trình đa bước (multi-step workflows) và quản lý trạng thái realtime. Chú trọng clean code, tối ưu CSR/SSR và phối hợp mượt mà cùng đội ngũ Designer, Backend và DevOps.',
    [LOCALES.EN]:
      'Product-minded Frontend Engineer specializing in building scalable, high-traffic web applications with React.js, Next.js, and TypeScript. Proven track record delivering complex, multi-module platforms (40+ modules) with heavy API integrations, multi-step workflows, and realtime state management. Strong focus on clean code, CSR/SSR optimization, and seamless cross-team collaboration with Designers, Backend, and DevOps.',
  },
  highlights: [
    {
      value: '40+',
      label: {
        [LOCALES.VI]: 'Modules nền tảng thực chiến',
        [LOCALES.EN]: 'Production Platform Modules',
      },
    },
    {
      value: 'CSR / SSR',
      label: {
        [LOCALES.VI]: 'Tối ưu hiệu năng & Clean Code',
        [LOCALES.EN]: 'Optimization & Clean Code',
      },
    },
    {
      value: 'Realtime',
      label: {
        [LOCALES.VI]: 'API chuyên sâu & Workflows',
        [LOCALES.EN]: 'Heavy APIs & Workflows',
      },
    },
  ],
  emailUser: CONTACT_EMAIL_PARTS.user,
  emailDomain: CONTACT_EMAIL_PARTS.domain,
  githubUrl: EXTERNAL_LINKS.SOCIAL.GITHUB,
  githubHandle: 'Quocdeptraidev',
  linkedinUrl: EXTERNAL_LINKS.SOCIAL.LINKEDIN,
  linkedinHandle: 'in/nvquoc03',
};
