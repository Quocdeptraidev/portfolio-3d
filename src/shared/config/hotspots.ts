import { HOTSPOT_IDS } from '@/shared/constants';
import type { HotspotConfig, HotspotId } from '@/shared/types/portfolio';

export const HOTSPOTS: HotspotConfig[] = [
  {
    id: HOTSPOT_IDS.ABOUT,
    objectName: 'Góc chào buổi sáng',
    shortDescription: 'Chạm để xem đôi nét về bản thân và câu chuyện làm nghề.',
    camera: { position: [7, 5.5, 7], target: [0, 1.2, 0] },
  },
  {
    id: HOTSPOT_IDS.PROJECTS,
    objectName: 'Bàn làm việc',
    shortDescription: 'Nơi những sản phẩm web và trải nghiệm 3D thành hình.',
    camera: { position: [5.5, 4.8, 5.5], target: [-1.2, 1.4, -1.2] },
  },
  {
    id: HOTSPOT_IDS.SKILLS,
    objectName: 'Kệ sách & Bảng ghim',
    shortDescription: 'Công nghệ, thư viện và công cụ tôi sử dụng hằng ngày.',
    camera: { position: [6.5, 5, 4.5], target: [-2, 2, 0.8] },
  },
  {
    id: HOTSPOT_IDS.EXPERIENCE,
    objectName: 'Hiên vườn thông',
    shortDescription: 'Các cột mốc công việc và quá trình trưởng thành.',
    camera: { position: [9, 6, 8], target: [2.2, 0.8, 2.2] },
  },
  {
    id: HOTSPOT_IDS.CONTACT,
    objectName: 'Bàn trà gỗ nhỏ',
    shortDescription: 'Một tách trà ấm và vài lời nhắn để cùng hợp tác.',
    camera: { position: [6.5, 4.5, 8], target: [1.8, 1, -0.5] },
  },
];

export function getHotspotById(id: HotspotId): HotspotConfig | undefined {
  return HOTSPOTS.find((hotspot) => hotspot.id === id);
}
