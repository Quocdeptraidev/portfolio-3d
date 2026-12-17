import type { ExperienceItem, SkillGroup } from '@/shared/types/portfolio';

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    category: '3D & Graphics',
    items: ['Three.js', 'React Three Fiber', 'Canvas 2D', 'GLSL cơ bản'],
  },
  {
    category: 'Công cụ & Quy trình',
    items: ['Git', 'ESLint', 'Prettier', 'Responsive UI'],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    period: '2025 — Hiện tại',
    role: 'Frontend Developer',
    organization: 'Freelance / Studio cá nhân',
    highlight: 'Thiết kế và phát triển các ứng dụng web tương tác, tối ưu trải nghiệm người dùng.',
  },
  {
    period: '2023 — 2025',
    role: 'Web Developer',
    organization: 'Công ty công nghệ',
    highlight: 'Xây dựng hệ thống giao diện React/TypeScript cho các sản phẩm SaaS.',
  },
];
