import { Building2, ExternalLink, Github, Lock, PlayCircle, Smartphone } from 'lucide-react';
import type { ComponentType } from 'react';
import type { getTranslations } from '@/i18n';
import { DEMO_TYPE, PROJECT_FILTER, PROJECT_SOURCE } from '../constants';
import type { DemoType, ProjectFilter, ProjectItem, ProjectSource } from '../types';

export type PanelTranslations = ReturnType<typeof getTranslations>['panel'];

export interface ProjectBadgeMeta {
  label: string;
  Icon: ComponentType<{ className?: string }>;
  className: string;
}

export interface DemoLinkMeta {
  label: string;
  Icon: ComponentType<{ className?: string }>;
}

export const PROJECT_FILTER_OPTIONS: ProjectFilter[] = [
  PROJECT_FILTER.ALL,
  PROJECT_FILTER.GITHUB,
  PROJECT_FILTER.COMPANY,
];

export function filterProjects(
  projects: ProjectItem[],
  activeFilter: ProjectFilter,
): ProjectItem[] {
  if (activeFilter === PROJECT_FILTER.ALL) return projects;
  return projects.filter((project) => project.source === activeFilter);
}

export function getProjectBadgeMeta(
  source: ProjectSource,
  hasPublicRepo: boolean,
  panelText: PanelTranslations,
): ProjectBadgeMeta {
  if (source === PROJECT_SOURCE.COMPANY) {
    return {
      label: panelText.badgeCompany,
      Icon: Building2,
      className: 'bg-terracotta/15 text-terracotta',
    };
  }

  if (!hasPublicRepo) {
    return {
      label: panelText.badgePersonalPrivate,
      Icon: Lock,
      className: 'bg-sun/15 text-sun',
    };
  }

  return {
    label: panelText.badgeGithub,
    Icon: Github,
    className: 'bg-pine/15 text-pine',
  };
}

export function getDemoLinkMeta(
  demoType: DemoType | undefined,
  panelText: PanelTranslations,
): DemoLinkMeta {
  if (demoType === DEMO_TYPE.VIDEO) {
    return { label: panelText.viewVideoDemo, Icon: PlayCircle };
  }

  if (demoType === DEMO_TYPE.APP) {
    return { label: panelText.viewGooglePlay, Icon: Smartphone };
  }

  return { label: panelText.viewDemo, Icon: ExternalLink };
}

export function getPrivateNoteLabel(source: ProjectSource, panelText: PanelTranslations): string {
  if (source === PROJECT_SOURCE.GITHUB) {
    return panelText.personalPrivateNote;
  }
  return panelText.privateNote;
}
