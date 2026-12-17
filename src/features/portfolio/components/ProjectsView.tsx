import { Award, Building2, ExternalLink, Github, Lock, PlayCircle, Smartphone } from 'lucide-react';
import { type ComponentType, useState } from 'react';
import { getTranslations, type Locale } from '@/i18n';
import {
  DEMO_TYPE,
  EXTERNAL_LINK_PROPS,
  LOCALES,
  PROJECT_FILTER,
  PROJECT_SOURCE,
} from '@/shared/constants';
import { PROJECTS_DATA } from '@/shared/data/projects';
import type { DemoType, ProjectFilter, ProjectItem, ProjectSource } from '@/shared/types/portfolio';
import { cn } from '@/shared/utils/cn';

interface ProjectsViewProps {
  locale: Locale;
}

interface ProjectBadgeMeta {
  label: string;
  Icon: ComponentType<{ className?: string }>;
  className: string;
}

interface DemoLinkMeta {
  label: string;
  Icon: ComponentType<{ className?: string }>;
}

const FILTER_OPTIONS: ProjectFilter[] = [
  PROJECT_FILTER.ALL,
  PROJECT_FILTER.GITHUB,
  PROJECT_FILTER.COMPANY,
];

function filterProjects(projects: ProjectItem[], activeFilter: ProjectFilter): ProjectItem[] {
  if (activeFilter === PROJECT_FILTER.ALL) return projects;
  return projects.filter((project) => project.source === activeFilter);
}

function getProjectBadgeMeta(
  source: ProjectSource,
  hasPublicRepo: boolean,
  panelText: ReturnType<typeof getTranslations>['panel'],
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

function getDemoLinkMeta(
  demoType: DemoType | undefined,
  panelText: ReturnType<typeof getTranslations>['panel'],
): DemoLinkMeta {
  if (demoType === DEMO_TYPE.VIDEO) {
    return { label: panelText.viewVideoDemo, Icon: PlayCircle };
  }

  if (demoType === DEMO_TYPE.APP) {
    return { label: panelText.viewGooglePlay, Icon: Smartphone };
  }

  return { label: panelText.viewDemo, Icon: ExternalLink };
}

export function ProjectsView({ locale }: ProjectsViewProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>(PROJECT_FILTER.ALL);
  const t = getTranslations(locale);

  const filterLabels: Record<ProjectFilter, string> = {
    [PROJECT_FILTER.ALL]: t.panel.filterAll,
    [PROJECT_FILTER.GITHUB]: t.panel.filterGithub,
    [PROJECT_FILTER.COMPANY]: t.panel.filterCompany,
  };

  const visibleProjects = filterProjects(PROJECTS_DATA, activeFilter);

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap gap-1.5">
        {FILTER_OPTIONS.map((filterKey) => {
          const isSelected = activeFilter === filterKey;
          return (
            <button
              key={filterKey}
              type="button"
              className={cn(
                'rounded-full px-3 py-1 text-[11px] font-medium transition-colors',
                isSelected
                  ? 'bg-pill-active text-on-accent'
                  : 'bg-pill text-ink-muted hover:text-ink',
              )}
              onClick={() => setActiveFilter(filterKey)}
            >
              {filterLabels[filterKey]}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3">
        {visibleProjects.map((project) => {
          const isGithub = project.source === PROJECT_SOURCE.GITHUB;
          const badge = getProjectBadgeMeta(project.source, Boolean(project.repoUrl), t.panel);
          const BadgeIcon = badge.Icon;
          const demoLink = getDemoLinkMeta(project.demoType, t.panel);
          const DemoIcon = demoLink.Icon;
          const privateLabel = isGithub ? t.panel.personalPrivateNote : t.panel.privateNote;
          return (
            <article
              key={project.id}
              className="flex flex-col gap-2 rounded-xl border border-card-border bg-pill/75 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold',
                    badge.className,
                  )}
                >
                  <BadgeIcon className="h-3 w-3" />
                  {badge.label}
                </span>
                <span className="text-[11px] font-medium text-ink-muted tabular-nums">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-col gap-0.5">
                <h4 className="m-0 font-display text-sm leading-snug font-bold text-ink">
                  {project.title}
                </h4>
                <p className="m-0 text-[11px] font-medium text-pine">{project.role[locale]}</p>
              </div>

              <p className="m-0 text-xs leading-relaxed text-ink-muted">
                {project.summary[locale]}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {project.highlights.map((item) => (
                    <li
                      key={item[LOCALES.EN]}
                      className="flex items-start gap-2 text-[11px] leading-relaxed text-ink-muted"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-pine"
                        aria-hidden="true"
                      />
                      <span>{item[locale]}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-card px-2 py-0.5 text-[10px] font-medium text-ink"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] font-semibold">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1 text-pine underline-offset-2 hover:underline"
                  >
                    <DemoIcon className="h-3 w-3" />
                    {demoLink.label}
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1 text-ink underline-offset-2 hover:underline"
                  >
                    <Github className="h-3 w-3" />
                    {t.panel.viewSource}
                  </a>
                )}
                {project.certificateUrl && (
                  <a
                    href={project.certificateUrl}
                    {...EXTERNAL_LINK_PROPS}
                    className="inline-flex items-center gap-1 text-terracotta underline-offset-2 hover:underline"
                  >
                    <Award className="h-3 w-3" />
                    {t.panel.viewCertificate}
                  </a>
                )}
                {!project.demoUrl && !project.repoUrl && !project.certificateUrl && (
                  <span className="inline-flex items-center gap-1 font-normal text-ink-muted">
                    <Lock className="h-3 w-3" />
                    {privateLabel}
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
