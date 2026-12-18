import { Award, Github, Lock } from 'lucide-react';
import { getTranslations, type Locale } from '@/i18n';
import { EXTERNAL_LINK_PROPS, LOCALES } from '@/shared/constants';
import { cn } from '@/shared/utils/cn';
import type { ProjectItem } from '../types';
import { getDemoLinkMeta, getPrivateNoteLabel, getProjectBadgeMeta } from '../utils';

interface MonitorProjectDetailProps {
  project: ProjectItem;
  locale: Locale;
}

export function MonitorProjectDetail({ project, locale }: MonitorProjectDetailProps) {
  const t = getTranslations(locale);
  const badge = getProjectBadgeMeta(project.source, Boolean(project.repoUrl), t.panel);
  const BadgeIcon = badge.Icon;
  const demoLink = getDemoLinkMeta(project.demoType, t.panel);
  const DemoIcon = demoLink.Icon;
  const privateLabel = getPrivateNoteLabel(project.source, t.panel);
  const hasAnyLink = Boolean(project.demoUrl || project.repoUrl || project.certificateUrl);

  return (
    <article
      className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-5 will-change-scroll sm:p-6"
      onWheel={(event) => event.stopPropagation()}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold',
            badge.className,
          )}
        >
          <BadgeIcon className="h-3.5 w-3.5" />
          {badge.label}
        </span>
        <span className="rounded-md bg-pill px-2.5 py-1 text-[11px] font-semibold text-ink-muted tabular-nums">
          {project.year}
        </span>
      </div>

      <header className="flex flex-col gap-1">
        <h3 className="m-0 font-display text-lg leading-snug font-extrabold text-ink sm:text-xl">
          {project.title}
        </h3>
        <p className="m-0 text-xs font-semibold text-pine">{project.role[locale]}</p>
      </header>

      <p className="m-0 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
        {project.summary[locale]}
      </p>

      {project.highlights && project.highlights.length > 0 && (
        <section className="flex flex-col gap-2 rounded-xl border border-card-border bg-pill/70 p-3.5">
          <h4 className="m-0 font-display text-[11px] font-bold tracking-wider text-pine uppercase">
            {t.panel.monitorHighlights}
          </h4>
          <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
            {project.highlights.map((item) => (
              <li
                key={item[LOCALES.EN]}
                className="flex items-start gap-2 text-xs leading-relaxed text-ink"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                  aria-hidden="true"
                />
                <span>{item[locale]}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col gap-2">
        <h4 className="m-0 font-display text-[11px] font-bold tracking-wider text-ink-muted uppercase">
          {t.panel.monitorTechStack}
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-card-border bg-pill px-2.5 py-1 text-[11px] font-medium text-ink"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-auto flex flex-col gap-2 border-t border-card-border pt-4">
        <h4 className="m-0 font-display text-[11px] font-bold tracking-wider text-ink-muted uppercase">
          {t.panel.monitorLinks}
        </h4>

        <div className="flex flex-wrap items-center gap-2.5">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              {...EXTERNAL_LINK_PROPS}
              className="inline-flex items-center gap-1.5 rounded-xl bg-pill-active px-3.5 py-2 text-xs font-semibold text-on-accent transition-opacity hover:opacity-90"
            >
              <DemoIcon className="h-3.5 w-3.5" />
              {demoLink.label}
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              {...EXTERNAL_LINK_PROPS}
              className="inline-flex items-center gap-1.5 rounded-xl border border-card-border bg-pill px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-pine/40"
            >
              <Github className="h-3.5 w-3.5" />
              {t.panel.viewSource}
            </a>
          )}
          {project.certificateUrl && (
            <a
              href={project.certificateUrl}
              {...EXTERNAL_LINK_PROPS}
              className="inline-flex items-center gap-1.5 rounded-xl border border-card-border bg-terracotta/15 px-3.5 py-2 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta/25"
            >
              <Award className="h-3.5 w-3.5" />
              {t.panel.viewCertificate}
            </a>
          )}
          {!hasAnyLink && (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-pill px-3 py-2 text-xs font-medium text-ink-muted">
              <Lock className="h-3.5 w-3.5" />
              {privateLabel}
            </span>
          )}
        </div>
      </section>
    </article>
  );
}
