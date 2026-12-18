import type { ReactNode } from 'react';
import { TECH_ICON_IDS } from '../constants';
import type { TechIconId } from '../types';

interface TechIconProps {
  id: TechIconId;
  className?: string;
}

const ICON_RENDERERS: Record<TechIconId, () => ReactNode> = {
  [TECH_ICON_IDS.REACT]: () => (
    <>
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" fill="none" stroke="#61DAFB" strokeWidth="1.5" />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        fill="none"
        stroke="#61DAFB"
        strokeWidth="1.5"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9.5"
        ry="3.8"
        fill="none"
        stroke="#61DAFB"
        strokeWidth="1.5"
        transform="rotate(120 12 12)"
      />
    </>
  ),
  [TECH_ICON_IDS.NEXTJS]: () => (
    <>
      <circle cx="12" cy="12" r="10" fill="#18181B" />
      <path
        d="M8.5 16.5V7.8l7.7 9.9M15.5 7.5v5.8"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.TYPESCRIPT]: () => (
    <>
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
      <path
        d="M6.5 10.5h5.2M9.1 10.5v7M17.6 11.4c-.6-.6-1.4-.9-2.2-.9-1.2 0-2 .6-2 1.6 0 1 .7 1.4 2.1 1.8 1.5.4 2.4 1 2.4 2.3 0 1.3-1.1 2.2-2.7 2.2-1.2 0-2.2-.4-2.8-1.1"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.JAVASCRIPT]: () => (
    <>
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
      <path
        d="M10.4 10.2v5.4c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-.9M17.6 11.4c-.5-.6-1.2-.9-2-.9-1.1 0-1.9.6-1.9 1.5 0 1 .7 1.4 2 1.8 1.4.4 2.2 1 2.2 2.2 0 1.2-1 2.1-2.5 2.1-1.1 0-2-.4-2.6-1.1"
        stroke="#1E1E1E"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.HTML5]: () => (
    <>
      <path d="M4 3h16l-1.5 16.5L12 21.5 5.5 19.5 4 3z" fill="#E34F26" />
      <path
        d="M16 7.5H8.5l.4 4.2h6.7l-.5 4.8-3.1.9-3.1-.9-.2-2"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.CSS3]: () => (
    <>
      <path d="M4 3h16l-1.5 16.5L12 21.5 5.5 19.5 4 3z" fill="#1572B6" />
      <path
        d="M8.2 7.5h7.8l-.6 4.2H9.2m6 0-.5 4.7-2.7.8-2.7-.8-.2-1.8"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.TAILWIND]: () => (
    <path
      d="M12 6.5c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3.9 1 2 2.1 4.4 2.1 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3-.9-1-2-2.1-4.4-2.1zM7.1 12.3c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.7.2 1.2.7 1.8 1.3.9 1 2 2.1 4.4 2.1 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.7-.2-1.2-.7-1.8-1.3-.9-1-2-2.1-4.4-2.1z"
      fill="#06B6D4"
    />
  ),
  [TECH_ICON_IDS.ANTD]: () => (
    <>
      <path
        d="M12 2.8 4.4 10.4a2.2 2.2 0 0 0 0 3.2l7.6 7.6 3.2-3.2-5.4-5.4a.8.8 0 0 1 0-1.2L15.2 6 12 2.8z"
        fill="#1677FF"
      />
      <circle cx="15.4" cy="12" r="2.3" fill="#FF4D4F" />
    </>
  ),
  [TECH_ICON_IDS.SHADCN]: () => (
    <>
      <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#18181B" />
      <path
        d="M16.5 9.5 9.5 16.5M14.5 6.5 6.5 14.5"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  [TECH_ICON_IDS.FIGMA]: () => (
    <>
      <path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6z" fill="#F24E1E" />
      <path d="M12 3h3.5a3 3 0 1 1 0 6H12V3z" fill="#FF7262" />
      <path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6z" fill="#A259FF" />
      <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
      <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3z" fill="#0ACF83" />
    </>
  ),
  [TECH_ICON_IDS.RESPONSIVE]: () => (
    <>
      <rect
        x="2.5"
        y="4.5"
        width="13.5"
        height="10.5"
        rx="2"
        fill="none"
        stroke="#657B56"
        strokeWidth="1.8"
      />
      <path d="M6.5 18h5.5" stroke="#657B56" strokeWidth="1.8" strokeLinecap="round" />
      <rect
        x="15.5"
        y="9"
        width="6"
        height="10.5"
        rx="1.5"
        fill="#FBF6E9"
        stroke="#D78A60"
        strokeWidth="1.8"
      />
    </>
  ),
  [TECH_ICON_IDS.RHF]: () => (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#EC5990" />
      <path
        d="M7.5 9h9M7.5 12.5h9M7.5 16h5.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </>
  ),
  [TECH_ICON_IDS.TANSTACK]: () => (
    <>
      <circle cx="12" cy="12" r="9.5" fill="#FF4154" />
      <path
        d="M7.5 10.5c1.5-2 7.5-2 9 0M9 14c1-1.3 5-1.3 6 0M12 14v4"
        stroke="#FFD94C"
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.REDUX]: () => (
    <>
      <circle cx="9" cy="15" r="2" fill="#764ABC" />
      <circle cx="15.5" cy="14.5" r="2" fill="#764ABC" />
      <circle cx="12" cy="8" r="2" fill="#764ABC" />
      <path
        d="M9 15c-3.5-1.2-4-6.5 1-8.5M15.5 14.5c2.8-2.2 1.5-7.5-3.5-6.5M12 8c-3.8 1.5-5.5 7-1 9.5"
        stroke="#764ABC"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.ZUSTAND]: () => (
    <>
      <circle cx="7.5" cy="7.5" r="2.4" fill="#7B583B" />
      <circle cx="16.5" cy="7.5" r="2.4" fill="#7B583B" />
      <circle cx="12" cy="13" r="6.8" fill="#B98A5E" />
      <circle cx="9.8" cy="12" r="1" fill="#2A333B" />
      <circle cx="14.2" cy="12" r="1" fill="#2A333B" />
      <ellipse cx="12" cy="14.6" rx="2.1" ry="1.5" fill="#FBF6E9" />
    </>
  ),
  [TECH_ICON_IDS.API]: () => (
    <>
      <circle cx="6" cy="12" r="2.4" fill="#0EA5E9" />
      <circle cx="18" cy="7" r="2.4" fill="#10B981" />
      <circle cx="18" cy="17" r="2.4" fill="#F59E0B" />
      <path
        d="M8.2 11l7.6-3.2M8.2 13l7.6 3.2"
        stroke="#64748B"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </>
  ),
  [TECH_ICON_IDS.NESTJS]: () => (
    <>
      <circle cx="12" cy="12" r="9.6" fill="#E0234E" />
      <path
        d="M8.4 16.4V7.8l7.2 8.6V7.8"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.CURSOR]: () => (
    <>
      <polygon points="12,2.5 20.5,7.4 20.5,16.6 12,21.5 3.5,16.6 3.5,7.4" fill="#18181B" />
      <polygon points="12,5.8 17.6,9 12,12.2 6.4,9" fill="#FFFFFF" />
      <polygon points="12,12.2 17.6,9 17.6,15.2 12,18.4" fill="#94A3B8" />
    </>
  ),
  [TECH_ICON_IDS.CHATGPT]: () => (
    <>
      <circle cx="12" cy="12" r="9.5" fill="#10A37F" />
      <path
        d="M12 6.5a3.2 3.2 0 0 1 3.2 3.2v4.6a3.2 3.2 0 0 1-6.4 0V9.7A3.2 3.2 0 0 1 12 6.5z"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d="M7.3 9.3a3.2 3.2 0 0 1 4.4-1.2l4 2.3a3.2 3.2 0 0 1-3.2 5.5l-4-2.3a3.2 3.2 0 0 1-1.2-4.3z"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.CLAUDE]: () => (
    <>
      <circle cx="12" cy="12" r="9.5" fill="#D97757" />
      <path
        d="M12 6v12M6 12h12M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4"
        stroke="#FFF7ED"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </>
  ),
  [TECH_ICON_IDS.GIT]: () => (
    <>
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="3"
        transform="rotate(45 12 12)"
        fill="#F05032"
      />
      <circle cx="12" cy="8.5" r="1.4" fill="#FFFFFF" />
      <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
      <circle cx="15.3" cy="12" r="1.4" fill="#FFFFFF" />
      <path d="M12 9.8v4.4M12.9 9.5l1.6 1.6" stroke="#FFFFFF" strokeWidth="1.4" />
    </>
  ),
  [TECH_ICON_IDS.GITHUB]: () => (
    <>
      <circle cx="12" cy="12" r="9.8" fill="#1F2328" />
      <path
        d="M9.5 18.2c-2.8.8-2.8-1.4-3.9-1.7M14.5 18.8v-2.2a2 2 0 0 0-.6-1.6c2-.2 4.1-1 4.1-4.5a3.5 3.5 0 0 0-.9-2.4 3.2 3.2 0 0 0-.1-2.4s-.8-.2-2.5.9a8.6 8.6 0 0 0-4.6 0C8.2 5.5 7.4 5.7 7.4 5.7a3.2 3.2 0 0 0-.1 2.4 3.5 3.5 0 0 0-.9 2.4c0 3.5 2.1 4.3 4.1 4.5a2 2 0 0 0-.6 1.6v2.2"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  [TECH_ICON_IDS.GITLAB]: () => (
    <>
      <polygon points="12,19.8 4.2,13.6 7,5.2 9.8,12 14.2,12 17,5.2 19.8,13.6" fill="#FC6D26" />
      <polygon points="12,19.8 9.8,12 14.2,12" fill="#E24329" />
      <polygon points="4.2,13.6 12,19.8 9.8,12" fill="#FCA326" />
      <polygon points="19.8,13.6 12,19.8 14.2,12" fill="#FCA326" />
    </>
  ),
  [TECH_ICON_IDS.VITE]: () => (
    <>
      <polygon points="3.5,5.5 12,20.5 20.5,5.5 12,7.8" fill="#646CFF" />
      <polygon points="13.2,3.5 8.5,12.2 11.6,11.6 10.6,17.2 16.2,9.2 12.8,9.8" fill="#FFCA28" />
    </>
  ),
  [TECH_ICON_IDS.ESLINT]: () => (
    <>
      <polygon points="12,2.5 20,7.2 20,16.8 12,21.5 4,16.8 4,7.2" fill="#4B32C3" />
      <polygon points="12,7.2 16.2,9.6 16.2,14.4 12,16.8 7.8,14.4 7.8,9.6" fill="#FFFFFF" />
    </>
  ),
  [TECH_ICON_IDS.AWS]: () => (
    <>
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="#232F3E" />
      <path
        d="M6.5 13.5c3 2.2 8 2.2 11 0M15.8 12.8l2 .5-.7 2"
        stroke="#FF9900"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M7.5 10.5 9 6.8l1.5 3.7M8 9.5h2M12.5 6.8l.9 3.7 1-3.1 1 3.1.9-3.7"
        stroke="#FFFFFF"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
};

export function TechIcon({ id, className = 'h-4 w-4' }: TechIconProps) {
  const renderGraphic = ICON_RENDERERS[id];

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {renderGraphic()}
    </svg>
  );
}
