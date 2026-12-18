import { HOTSPOT_IDS, LOCALES } from '@/shared/constants';
import type { HotspotConfig, HotspotId } from '@/shared/types/common';

export const HOTSPOTS: HotspotConfig[] = [
  {
    id: HOTSPOT_IDS.ABOUT,
    objectName: {
      [LOCALES.VI]: 'Góc chào buổi sáng',
      [LOCALES.EN]: 'Morning Corner',
    },
    shortDescription: {
      [LOCALES.VI]: 'Chạm để xem giới thiệu bản thân và thế mạnh chuyên môn.',
      [LOCALES.EN]: 'Click to read my summary, role, and engineering strengths.',
    },
    camera: { position: [4.6, 3.4, 4.8], target: [0.05, 0.95, -0.15] },
  },
  {
    id: HOTSPOT_IDS.PROJECTS,
    objectName: {
      [LOCALES.VI]: 'Bàn làm việc',
      [LOCALES.EN]: 'Workstation Desk',
    },
    shortDescription: {
      [LOCALES.VI]: 'Nơi các dự án cá nhân trên GitHub và sản phẩm công ty thành hình.',
      [LOCALES.EN]: 'Where personal GitHub apps and production platforms are built.',
    },
    camera: { position: [-1.28, 1.46, -0.05], target: [-1.28, 1.35, -1.74] },
  },
  {
    id: HOTSPOT_IDS.SKILLS,
    objectName: {
      [LOCALES.VI]: 'Kệ sách & Bảng ghim',
      [LOCALES.EN]: 'Bookshelf & Pinboard',
    },
    shortDescription: {
      [LOCALES.VI]: 'Công nghệ, kiến trúc Frontend và công cụ sử dụng hằng ngày.',
      [LOCALES.EN]: 'Core technologies, architecture stack, and daily engineering tools.',
    },
    camera: { position: [-0.25, 1.72, 0.55], target: [-2.3, 1.62, 0.55] },
  },
  {
    id: HOTSPOT_IDS.EXPERIENCE,
    objectName: {
      [LOCALES.VI]: 'Hành trình của Quốc',
      [LOCALES.EN]: "Quoc's Journey",
    },
    shortDescription: {
      [LOCALES.VI]: 'Các cột mốc thực tập, làm việc và hành trình phát triển.',
      [LOCALES.EN]: 'Internship milestones, roles, and career progression.',
    },
    camera: { position: [1.55, 1.52, 2.35], target: [0.82, 0.92, -0.15] },
  },
  {
    id: HOTSPOT_IDS.CONTACT,
    objectName: {
      [LOCALES.VI]: 'Bàn trà gỗ & Hộp thư',
      [LOCALES.EN]: 'Tea Table & Mailbox',
    },
    shortDescription: {
      [LOCALES.VI]: 'Một tách trà ấm và kênh kết nối trực tiếp qua Email, GitHub, LinkedIn.',
      [LOCALES.EN]: 'A warm cup of tea and direct ways to connect via Email, GitHub, LinkedIn.',
    },
    camera: { position: [6.2, 3.8, 5.2], target: [1.75, 0.75, 0.1] },
  },
];

export function getHotspotById(id: HotspotId): HotspotConfig | undefined {
  return HOTSPOTS.find((hotspot) => hotspot.id === id);
}
