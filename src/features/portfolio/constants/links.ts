import type { HttpsUrl } from '@/shared/constants';

export const CONTACT_EMAIL_PARTS = {
  user: 'nguyenvietq306',
  domain: 'gmail.com',
} as const;

/**
 * Đường dẫn file PDF CV đặt trong thư mục public/cv/ để hiển thị trực tiếp và tải xuống.
 */
export const RESUME_PDF_PATH = '/cv/cv-nguyenvietquoc.pdf' as const;
export const RESUME_DOWNLOAD_FILENAME = 'CV-Nguyen-Viet-Quoc.pdf' as const;

export const EXTERNAL_LINKS = {
  SOCIAL: {
    GITHUB: 'https://github.com/Quocdeptraidev',
    LINKEDIN: 'https://www.linkedin.com/in/nvquoc03',
  },
  PROJECTS: {
    AWS_WORKSHOP_DEMO: 'https://quocdeptraidev.github.io/',
    AWS_WORKSHOP_REPO: 'https://github.com/Quocdeptraidev/quocdeptraidev.github.io/tree/source',
    SUPPORT_HOME_BOT_VIDEO:
      'https://drive.google.com/drive/folders/1okDP_Osnf0vVKFso-5l1_gyGOm_VAIc9',
    SUPPORT_HOME_BOT_REPO: 'https://github.com/Quocdeptraidev/support-home-bot',
    DALAT_PORTFOLIO_REPO: 'https://github.com/Quocdeptraidev/portfolio-3d',
    TRAM_DIEN_XANH_PLAY_STORE:
      'https://play.google.com/store/apps/details?id=com.tramdienxanh.customer',
  },
  CERTIFICATIONS: {
    AWS_WELL_ARCHITECTED_CREDLY:
      'https://www.credly.com/badges/52b1a8c0-ab2d-4f16-bd07-9146025373d3/linked_in_profile',
  },
} as const satisfies Record<string, Record<string, HttpsUrl>>;
