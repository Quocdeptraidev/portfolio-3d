export type HttpsUrl = `https://${string}`;

export const EXTERNAL_LINK_PROPS = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

export const CONTACT_EMAIL_PARTS = {
  user: 'nguyenvietq306',
  domain: 'gmail.com',
} as const;

export function buildEmailAddress(user: string, domain: string): string {
  return `${user}@${domain}`;
}

export function buildMailtoHref(user: string, domain: string): string {
  return `mailto:${buildEmailAddress(user, domain)}`;
}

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
    DALAT_PORTFOLIO_REPO: 'https://github.com/Quocdeptraidev',
    TRAM_DIEN_XANH_PLAY_STORE:
      'https://play.google.com/store/apps/details?id=com.tramdienxanh.customer',
  },
  CERTIFICATIONS: {
    AWS_WELL_ARCHITECTED_CREDLY:
      'https://www.credly.com/badges/52b1a8c0-ab2d-4f16-bd07-9146025373d3/linked_in_profile',
  },
} as const satisfies Record<string, Record<string, HttpsUrl>>;
