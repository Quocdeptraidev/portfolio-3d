import type { ProjectItem } from '@/shared/types/portfolio';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'cozy-portfolio-3d',
    title: '3D Cozy Portfolio',
    summary:
      'Không gian portfolio 3D phong cách diorama Đà Lạt dựng hoàn toàn bằng React Three Fiber và hình khối procedural.',
    tags: ['React', 'TypeScript', 'Three.js', 'R3F'],
    year: '2026',
    demoUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'interactive-web-app',
    title: 'Interactive Dashboard',
    summary:
      'Ứng dụng trực quan hóa dữ liệu thời gian thực với kiến trúc component tối ưu hiệu năng.',
    tags: ['React', 'TypeScript', 'Vite'],
    year: '2025',
    demoUrl: '#',
    repoUrl: '#',
  },
];
