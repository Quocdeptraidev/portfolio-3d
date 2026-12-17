import { HOTSPOT_IDS } from '@/shared/constants';
import type { HotspotConfig, HotspotId } from '@/shared/types/portfolio';

export const HOTSPOTS: HotspotConfig[] = [
  {
    id: HOTSPOT_IDS.ABOUT,
    objectName: 'Góc chào buổi sáng',
    shortDescription: 'Chạm để xem đôi nét về bản thân và câu chuyện làm nghề.',
    camera: { position: [4.6, 3.4, 4.8], target: [0.05, 0.95, -0.15] },
  },
  {
    id: HOTSPOT_IDS.PROJECTS,
    objectName: 'Bàn làm việc',
    shortDescription: 'Nơi những sản phẩm web và trải nghiệm 3D thành hình.',
    camera: { position: [2.8, 3.6, 3.2], target: [-1.15, 1.0, -1.5] },
  },
  {
    id: HOTSPOT_IDS.SKILLS,
    objectName: 'Kệ sách & Bảng ghim',
    shortDescription: 'Công nghệ, thư viện và công cụ tôi sử dụng hằng ngày.',
    camera: { position: [3.2, 3.8, 3.6], target: [-2.05, 1.25, 0.55] },
  },
  {
    id: HOTSPOT_IDS.EXPERIENCE,
    objectName: 'Hiên vườn cẩm tú cầu',
    shortDescription: 'Các cột mốc công việc và quá trình trưởng thành.',
    camera: { position: [7.4, 4.2, 7.2], target: [3.1, 0.55, 2.3] },
  },
  {
    id: HOTSPOT_IDS.CONTACT,
    objectName: 'Bàn trà gỗ & Hộp thư',
    shortDescription: 'Một tách trà ấm và vài lời nhắn để cùng hợp tác.',
    camera: { position: [6.2, 3.8, 5.2], target: [1.75, 0.75, 0.1] },
  },
];

export function getHotspotById(id: HotspotId): HotspotConfig | undefined {
  return HOTSPOTS.find((hotspot) => hotspot.id === id);
}
