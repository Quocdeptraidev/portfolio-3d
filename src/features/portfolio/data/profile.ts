import { LOCALES } from '@/shared/constants';
import { CAPABILITY_IDS, CONTACT_EMAIL_PARTS, EXTERNAL_LINKS } from '../constants';
import type { ProfileData } from '../types';

export const PROFILE_DATA: ProfileData = {
  fullName: 'Nguyen Viet Quoc',
  handle: 'Quocdeptraidev',
  role: {
    [LOCALES.VI]: 'Frontend Engineer · Full-stack với NestJS',
    [LOCALES.EN]: 'Frontend Engineer · Full-stack with NestJS',
  },
  location: {
    [LOCALES.VI]: 'TP. Hồ Chí Minh',
    [LOCALES.EN]: 'Ho Chi Minh City',
  },
  summary: {
    [LOCALES.VI]:
      'Kỹ sư Frontend tư duy sản phẩm, chuyên xây dựng các hệ thống web doanh nghiệp đa module (40+ modules) với React.js, Next.js và TypeScript. Ngoài thế mạnh giao diện và tối ưu hiệu năng CSR/SSR, mình còn chủ động đảm nhiệm phát triển Backend với NestJS và RESTful APIs — kết nối liền mạch từ thiết kế API, phân quyền (RBAC) đến trải nghiệm người dùng cuối.',
    [LOCALES.EN]:
      'Product-minded Frontend Engineer specializing in complex, multi-module enterprise web applications (40+ modules) with React.js, Next.js, and TypeScript. Beyond crafting polished UIs and CSR/SSR performance, I also build Backend services with NestJS and RESTful APIs — owning features end-to-end from API design and RBAC to smooth user experiences.',
  },
  capabilities: [
    {
      id: CAPABILITY_IDS.FRONTEND,
      label: {
        [LOCALES.VI]: 'Frontend Core',
        [LOCALES.EN]: 'Frontend Core',
      },
      stack: 'React · Next.js · TypeScript',
      detail: {
        [LOCALES.VI]: 'Hệ thống đa module, tối ưu CSR/SSR, UI component tái sử dụng.',
        [LOCALES.EN]: 'Multi-module apps, CSR/SSR optimization, reusable UI systems.',
      },
    },
    {
      id: CAPABILITY_IDS.BACKEND,
      label: {
        [LOCALES.VI]: 'Backend & API',
        [LOCALES.EN]: 'Backend & API',
      },
      stack: 'NestJS · RESTful APIs · RBAC',
      detail: {
        [LOCALES.VI]: 'Chủ động xây dựng API, xử lý nghiệp vụ và luồng dữ liệu end-to-end.',
        [LOCALES.EN]: 'Hands-on API development, business logic, and end-to-end data flows.',
      },
    },
  ],
  highlights: [
    {
      value: '40+',
      label: {
        [LOCALES.VI]: 'Modules CRM & HR thực chiến',
        [LOCALES.EN]: 'Production CRM & HR Modules',
      },
    },
    {
      value: 'FE + BE',
      label: {
        [LOCALES.VI]: 'React, Next.js & NestJS',
        [LOCALES.EN]: 'React, Next.js & NestJS',
      },
    },
    {
      value: 'API → UI',
      label: {
        [LOCALES.VI]: 'Tự chủ luồng dữ liệu trọn vẹn',
        [LOCALES.EN]: 'End-to-end Feature Delivery',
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
