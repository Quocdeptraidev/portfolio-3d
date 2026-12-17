import { DEMO_TYPE, EXTERNAL_LINKS, LOCALES, PROJECT_SOURCE } from '@/shared/constants';
import type { ProjectItem } from '@/shared/types/portfolio';

export const PROJECTS_DATA: ProjectItem[] = [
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
    year: '07/2025',
    demoUrl: EXTERNAL_LINKS.PROJECTS.AWS_WORKSHOP_DEMO,
    repoUrl: EXTERNAL_LINKS.PROJECTS.AWS_WORKSHOP_REPO,
    certificateUrl: EXTERNAL_LINKS.CERTIFICATIONS.AWS_WELL_ARCHITECTED_CREDLY,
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
    repoUrl: EXTERNAL_LINKS.PROJECTS.DALAT_PORTFOLIO_REPO,
  },
  {
    id: 'enterprise-multi-module-platform',
    title: 'Enterprise Multi-Module Platform (40+ Modules)',
    source: PROJECT_SOURCE.COMPANY,
    role: {
      [LOCALES.VI]: 'Frontend Engineer',
      [LOCALES.EN]: 'Frontend Engineer',
    },
    summary: {
      [LOCALES.VI]:
        'Nền tảng web doanh nghiệp lưu lượng truy cập cao gồm hơn 40 module nghiệp vụ, tích hợp API chuyên sâu, quy trình đa bước (multi-step workflows) và đồng bộ trạng thái realtime.',
      [LOCALES.EN]:
        'High-traffic enterprise web platform spanning 40+ business modules with heavy API integrations, complex multi-step workflows, realtime state management, and CSR/SSR performance optimization.',
    },
    tags: ['React.js', 'Next.js', 'TypeScript', 'Realtime', 'SSR'],
    year: '2024 — 2026',
  },
];
