import { LOCALES } from '@/shared/constants';
import { DEMO_TYPE, EXTERNAL_LINKS, PROJECT_SOURCE } from '../constants';
import type { ProjectItem } from '../types';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'ruou-catalog',
    title: 'Ruou Catalog · Storefront & Admin CMS',
    source: PROJECT_SOURCE.GITHUB,
    role: {
      [LOCALES.VI]: 'Full-Stack Architect · Dự án gia đình (Đang phát triển)',
      [LOCALES.EN]: 'Full-Stack Architect · Family Business (In Progress)',
    },
    summary: {
      [LOCALES.VI]:
        'Website danh mục sản phẩm và hệ thống quản trị nội dung (CMS) xây dựng cho cửa hàng gia đình theo mô hình Full-Stack Monorepo (Next.js 16 App Router + NestJS 12 ESM + PostgreSQL 17 + Prisma 7). Đã hoàn thiện kiến trúc nền tảng, health/readiness probes, OpenAPI và schema Product; đang phát triển giao diện danh mục SSR, trang quản trị bảo mật session cookie, quản lý ảnh Cloudinary và thống kê liên hệ Zalo.',
      [LOCALES.EN]:
        'Full-stack product catalog and CMS platform built for a family store as an npm-workspaces monorepo (Next.js 16 App Router + NestJS 12 ESM + PostgreSQL 17 + Prisma 7). Architecture foundation, health/readiness probes, OpenAPI contract, and initial Product schema are complete; SSR storefront, opaque-session admin CMS, Cloudinary media pipeline, and Zalo CTA analytics are in active development.',
    },
    tags: ['Next.js 16', 'NestJS 12', 'TypeScript', 'Prisma 7', 'PostgreSQL', 'Tailwind v4'],
    year: '11/2026 — Present',
  },
  {
    id: 'da-lat-3d-portfolio',
    title: '3D Cozy Portfolio · Một góc Đà Lạt',
    source: PROJECT_SOURCE.GITHUB,
    role: {
      [LOCALES.VI]: 'Tác giả & Kiến trúc Frontend 3D',
      [LOCALES.EN]: 'Creator & 3D Frontend Architect',
    },
    summary: {
      [LOCALES.VI]:
        'Portfolio 3D mã nguồn mở theo phong cách diorama Đà Lạt, dựng hoàn toàn bằng procedural geometry, InstancedMesh, chuyển đổi ánh sáng Ngày/Đêm và kiến trúc Feature-based.',
      [LOCALES.EN]:
        'Open-source interactive 3D portfolio inspired by Da Lat wooden dioramas, built with procedural geometry, InstancedMesh optimization, smooth Day/Night lighting, and Feature-based architecture.',
    },
    tags: ['React 19', 'TypeScript', 'Three.js', 'R3F', 'Tailwind v4'],
    year: '2026',
    demoUrl: EXTERNAL_LINKS.PROJECTS.DALAT_PORTFOLIO_DEMO,
    repoUrl: EXTERNAL_LINKS.PROJECTS.DALAT_PORTFOLIO_REPO,
  },
  {
    id: 'may-homestay-support-bot',
    title: 'Mây Homestay Support Bot (AI Messenger MVP)',
    source: PROJECT_SOURCE.GITHUB,
    role: {
      [LOCALES.VI]: 'Tác giả & Kiến trúc hệ thống · Startup MVP',
      [LOCALES.EN]: 'Creator & System Architect · Startup MVP',
    },
    summary: {
      [LOCALES.VI]:
        'Dự án khởi nghiệp tự phát triển (giai đoạn MVP Foundation) xây dựng backend bot CSKH cho homestay trên Facebook Messenger. Thiết kế theo Clean Architecture (Ports & Adapters) với FastAPI, PostgreSQL async, Redis idempotency và tách biệt OpenAI khỏi deterministic business rules để trích xuất nhu cầu đặt phòng, kèm cơ chế fallback và cảnh báo Telegram cho chủ nhà.',
      [LOCALES.EN]:
        'Self-initiated startup MVP foundation for an AI-powered homestay customer support backend on Facebook Messenger. Designed with Clean Architecture (Ports & Adapters) using FastAPI, async PostgreSQL, Redis idempotency, and deterministic business rules decoupled from OpenAI to extract booking intent with safe fallbacks and Telegram human-handoff alerts.',
    },
    tags: ['Python', 'FastAPI', 'Clean Architecture', 'PostgreSQL', 'Redis', 'OpenAI'],
    year: '06/2026',
    demoUrl: EXTERNAL_LINKS.PROJECTS.SUPPORT_HOME_BOT_VIDEO,
    demoType: DEMO_TYPE.VIDEO,
    repoUrl: EXTERNAL_LINKS.PROJECTS.SUPPORT_HOME_BOT_REPO,
  },
  {
    id: 'aws-vpc-transit-gateway-workshop',
    title: 'Advanced VPC Network Architecture with Transit Gateway Workshop',
    source: PROJECT_SOURCE.GITHUB,
    role: {
      [LOCALES.VI]: 'First Cloud Journey Trainee · AWS Study Group Vietnam',
      [LOCALES.EN]: 'First Cloud Journey Trainee · AWS Study Group Vietnam',
    },
    summary: {
      [LOCALES.VI]:
        'Workshop cuối kỳ thực tập tại AWS Study Group Việt Nam (7 chương song ngữ Việt–Anh dựng bằng Hugo), hướng dẫn thiết kế và triển khai kiến trúc mạng multi-VPC theo mô hình hub-and-spoke (Hub VPC + Prod/Dev Spoke VPCs) dùng AWS Transit Gateway, tích hợp NAT Gateway, VPC Endpoints, bảo mật đa lớp (Security Groups, NACLs, Flow Logs) và giám sát CloudWatch.',
      [LOCALES.EN]:
        'Capstone internship workshop at AWS Study Group Vietnam (7 bilingual EN/VI chapters built with Hugo) guiding the design and deployment of a hub-and-spoke multi-VPC architecture (Hub VPC + Prod/Dev Spoke VPCs) with AWS Transit Gateway, NAT Gateway, VPC Endpoints, multi-layer security (Security Groups, NACLs, Flow Logs), and CloudWatch monitoring.',
    },
    tags: ['AWS VPC', 'Transit Gateway', 'EC2', 'Security Groups', 'Hub-and-Spoke'],
    year: '05/2025 — 08/2025',
    demoUrl: EXTERNAL_LINKS.PROJECTS.AWS_WORKSHOP_DEMO,
    repoUrl: EXTERNAL_LINKS.PROJECTS.AWS_WORKSHOP_REPO,
    certificateUrl: EXTERNAL_LINKS.CERTIFICATIONS.AWS_WELL_ARCHITECTED_CREDLY,
  },
  {
    id: 'dat-enterprise-crm-platform',
    title: 'DAT Enterprise CRM & Omnichannel Platform',
    source: PROJECT_SOURCE.COMPANY,
    role: {
      [LOCALES.VI]: 'Frontend Engineer · Mebisoft (dự án cho DAT · Team 15 · 150+ nhân sự)',
      [LOCALES.EN]: 'Frontend Engineer · Mebisoft (for DAT · Team of 15 · 150+ staff)',
    },
    summary: {
      [LOCALES.VI]:
        'Nền tảng CRM & chăm sóc khách hàng đa kênh (Omnichannel) quy mô doanh nghiệp gồm hơn 40 module nghiệp vụ do Mebisoft phát triển cho DAT (150+ nhân sự sử dụng), xây dựng bằng React 19, Vite, TypeScript, Ant Design v6, Tailwind CSS, Redux Toolkit và Zustand.',
      [LOCALES.EN]:
        'Enterprise CRM and omnichannel platform spanning 40+ business modules developed at Mebisoft for DAT (150+ staff), engineered with React 19, Vite, TypeScript, Ant Design v6, Tailwind CSS, Redux Toolkit, and Zustand.',
    },
    highlights: [
      {
        [LOCALES.VI]:
          'Xây dựng thư viện Common Component dùng chung trên nền Ant Design v6 & Tailwind CSS bám sát Figma, đồng bộ giao diện toàn hệ thống và tăng tốc bàn giao tính năng.',
        [LOCALES.EN]:
          'Built a reusable common UI component library on Ant Design v6 & Tailwind CSS aligned with Figma, ensuring cross-module consistency and accelerating feature delivery.',
      },
      {
        [LOCALES.VI]:
          'Phát triển các module nghiệp vụ cốt lõi (Nhân viên, Khách hàng, Tiềm năng/Leads, Cơ hội/Opportunities) và tối ưu Dashboard phân tích dữ liệu mật độ cao (Recharts).',
        [LOCALES.EN]:
          'Developed core CRM modules (Employees, Customers, Leads, Opportunities) and optimized high-density analytics dashboards (Recharts).',
      },
      {
        [LOCALES.VI]:
          'Triển khai tìm kiếm/bộ lọc đồng bộ URL (query-string) kèm tự động hủy request (AbortController) xử lý mượt tập dữ liệu giao dịch lớn và tích hợp API đa kênh bên thứ ba.',
        [LOCALES.EN]:
          'Implemented URL-synced search/filter states (query-string) with automatic request cancellation (AbortController) for large transactional datasets alongside third-party omnichannel API integrations.',
      },
    ],
    tags: ['React 19', 'TypeScript', 'Ant Design', 'Tailwind CSS', 'Redux Toolkit', 'Zustand'],
    year: '04/2026 — Present',
  },
  {
    id: 'mebisoft-internal-hr-system',
    title: 'Internal HR & Employee Operations System',
    source: PROJECT_SOURCE.COMPANY,
    role: {
      [LOCALES.VI]: 'Frontend Engineer · Mebisoft (Team 6–8 · 100+ nhân sự)',
      [LOCALES.EN]: 'Frontend Engineer · Mebisoft (Team 6–8 · 100+ staff)',
    },
    summary: {
      [LOCALES.VI]:
        'Hệ thống vận hành nhân sự và nội bộ doanh nghiệp (~30 module theo kiến trúc Feature-Based) xây dựng bằng Next.js 16, React 19, TypeScript, Ant Design và Tailwind CSS, phục vụ 100+ nhân sự Mebisoft.',
      [LOCALES.EN]:
        'Enterprise internal HR and employee operations platform (~30 feature-based modules) built with Next.js 16, React 19, TypeScript, Ant Design, and Tailwind CSS, serving 100+ Mebisoft staff.',
    },
    highlights: [
      {
        [LOCALES.VI]:
          'Phối hợp trực tiếp cùng HR xây dựng sơ đồ tổ chức đa cấp, luồng phê duyệt (approval workflows) và phân quyền RBAC.',
        [LOCALES.EN]:
          'Collaborated with HR stakeholders to build multi-level org charts, approval workflows, and role-based access control (RBAC).',
      },
      {
        [LOCALES.VI]:
          'Phát triển bộ form hồ sơ nhân sự động đa phần với validation tùy biến, modal, bộ lọc responsive và xuất báo cáo Excel/PDF.',
        [LOCALES.EN]:
          'Engineered dynamic multi-section employee forms with custom validation, modals, responsive filters, and Excel/PDF exports.',
      },
      {
        [LOCALES.VI]:
          'Xây dựng module quản lý công việc kèm đính kèm tệp, nhắc lịch, quy trình onboarding/offboarding và tối ưu hiệu năng hiển thị.',
        [LOCALES.EN]:
          'Built task management modules with file attachments and reminders, onboarding/offboarding flows, and UI performance optimizations.',
      },
    ],
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Ant Design', 'Tailwind CSS', 'TanStack Query'],
    year: '11/2025 — 04/2026',
  },
  {
    id: 'tram-dien-xanh-mobile-app',
    title: 'Trạm Điện Xanh · EV Charging Mobile Ecosystem',
    source: PROJECT_SOURCE.COMPANY,
    role: {
      [LOCALES.VI]: 'Freelance Full-Stack Developer (Remote) · WISDOMROBOTICS COMPANY LIMITED',
      [LOCALES.EN]: 'Freelance Full-Stack Developer (Remote) · WISDOMROBOTICS COMPANY LIMITED',
    },
    summary: {
      [LOCALES.VI]:
        'Phát triển Full-Stack (Remote) cho nền tảng kết nối trạm sạc xe điện Trạm Điện Xanh: xây dựng ứng dụng Khách hàng và Quản trị (Admin) bằng React Native (Expo) & NativeWind, đồng thời phát triển và tích hợp RESTful API với Backend Java Spring Boot (quản lý trạm/trụ sạc, điều khiển nguồn điện, quét QR, bản đồ tìm trạm), kiểm thử Postman, tối ưu UX và tham gia build/release APK lên Google Play.',
      [LOCALES.EN]:
        'Worked as a remote Full-Stack Freelancer on the Tram Dien Xanh EV charging platform: built the Customer and Admin mobile apps with React Native (Expo) & NativeWind, developed and integrated Java Spring Boot RESTful APIs (station/charger management, power control, QR scanning, and station maps), validated endpoints via Postman, optimized UX flows, and supported APK build and Google Play release.',
    },
    tags: ['React Native', 'Expo', 'TypeScript', 'NativeWind', 'Java Spring Boot', 'REST API'],
    year: '10/2025 — 12/2025',
    demoUrl: EXTERNAL_LINKS.PROJECTS.TRAM_DIEN_XANH_PLAY_STORE,
    demoType: DEMO_TYPE.APP,
  },
];
