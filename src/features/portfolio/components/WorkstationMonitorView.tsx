import { Monitor, X } from 'lucide-react';
import { useState } from 'react';
import { getTranslations, type Locale } from '@/i18n';
import { cn } from '@/shared/utils/cn';
import { PROJECT_FILTER } from '../constants';
import { PROJECTS_DATA } from '../data';
import type { ProjectFilter, ProjectItem } from '../types';
import { filterProjects, getProjectBadgeMeta, PROJECT_FILTER_OPTIONS } from '../utils';
import { MonitorProjectDetail } from './MonitorProjectDetail';

interface WorkstationMonitorViewProps {
  locale: Locale;
  onClose: () => void;
}

function resolveSelectedProject(
  visibleProjects: ProjectItem[],
  selectedProjectId: string,
): ProjectItem | undefined {
  const found = visibleProjects.find((project) => project.id === selectedProjectId);
  if (found) return found;
  return visibleProjects[0];
}

export function WorkstationMonitorView({ locale, onClose }: WorkstationMonitorViewProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>(PROJECT_FILTER.ALL);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(PROJECTS_DATA[0]?.id ?? '');
  const t = getTranslations(locale);

  const filterLabels: Record<ProjectFilter, string> = {
    [PROJECT_FILTER.ALL]: t.panel.filterAll,
    [PROJECT_FILTER.GITHUB]: t.panel.filterGithub,
    [PROJECT_FILTER.COMPANY]: t.panel.filterCompany,
  };

  const visibleProjects = filterProjects(PROJECTS_DATA, activeFilter);
  const activeProject = resolveSelectedProject(visibleProjects, selectedProjectId);

  const handleFilterChange = (nextFilter: ProjectFilter) => {
    setActiveFilter(nextFilter);
    const nextProjects = filterProjects(PROJECTS_DATA, nextFilter);
    if (nextProjects[0]) {
      setSelectedProjectId(nextProjects[0].id);
    }
  };

  return (
    <section
      className="animate-monitor-in pointer-events-auto flex w-full max-w-4xl transform-gpu flex-col items-center"
      aria-label={t.panel.monitorTitle}
    >
      {/* Viền màn hình máy tính đồng bộ màu với monitor 3D trên bàn gỗ */}
      <div className="w-full rounded-3xl border-2 border-monitor-border bg-monitor-bezel p-2 shadow-soft sm:p-3">
        <div className="flex h-[min(64dvh,540px)] flex-col overflow-hidden rounded-2xl border border-card-border bg-card">
          {/* Thanh tiêu đề cửa sổ hệ điều hành */}
          <div className="flex items-center justify-between gap-3 bg-monitor-topbar px-4 py-2.5 text-monitor-topbar-text">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-3 w-3 rounded-full bg-monitor-dot-close transition-opacity hover:opacity-80"
                  aria-label={t.panel.monitorExit}
                  title={t.panel.monitorExit}
                />
                <span className="h-3 w-3 rounded-full bg-monitor-dot-min" aria-hidden="true" />
                <span className="h-3 w-3 rounded-full bg-monitor-dot-max" aria-hidden="true" />
              </div>

              <div className="flex min-w-0 items-center gap-1.5 text-xs font-medium">
                <Monitor className="h-3.5 w-3.5 shrink-0 text-sun" />
                <span className="truncate font-mono text-[11px]">{t.panel.monitorTitle}</span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="hidden rounded-full bg-monitor-bezel px-2.5 py-0.5 text-[10px] font-semibold tabular-nums sm:inline-block">
                {visibleProjects.length} {t.panel.monitorProjectCount}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1 rounded-lg bg-monitor-bezel px-2.5 py-1 text-[11px] font-semibold text-monitor-topbar-text transition-colors hover:bg-monitor-border"
                aria-label={t.panel.monitorExit}
                title={t.panel.monitorExit}
              >
                <span className="hidden sm:inline">{t.panel.monitorExit}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Không gian làm việc 2 cột trên desktop, xếp dọc gọn trên mobile */}
          <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[270px_minmax(0,1fr)]">
            <aside className="flex min-h-0 flex-col border-b border-card-border bg-pill/55 md:border-r md:border-b-0">
              <div className="flex flex-wrap gap-1.5 border-b border-card-border p-3">
                {PROJECT_FILTER_OPTIONS.map((filterKey) => {
                  const isSelected = activeFilter === filterKey;
                  const count = filterProjects(PROJECTS_DATA, filterKey).length;
                  return (
                    <button
                      key={filterKey}
                      type="button"
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors',
                        isSelected
                          ? 'bg-pill-active text-on-accent'
                          : 'bg-card text-ink-muted hover:text-ink',
                      )}
                      onClick={() => handleFilterChange(filterKey)}
                    >
                      <span>{filterLabels[filterKey]}</span>
                      <span className="text-[10px] opacity-80 tabular-nums">({count})</span>
                    </button>
                  );
                })}
              </div>

              <div
                className="flex flex-row gap-2 overflow-x-auto overscroll-contain p-2.5 will-change-scroll md:flex-1 md:flex-col md:overflow-x-hidden md:overflow-y-auto"
                onWheel={(event) => event.stopPropagation()}
              >
                {visibleProjects.map((project) => {
                  const isSelected = activeProject?.id === project.id;
                  const badge = getProjectBadgeMeta(
                    project.source,
                    Boolean(project.repoUrl),
                    t.panel,
                  );
                  const BadgeIcon = badge.Icon;

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className={cn(
                        'flex w-56 shrink-0 flex-col gap-1 rounded-xl border p-2.5 text-left transition-colors md:w-full',
                        isSelected
                          ? 'border-pine/45 bg-card shadow-soft'
                          : 'border-transparent bg-transparent hover:bg-card/65',
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold',
                            badge.className,
                          )}
                        >
                          <BadgeIcon className="h-2.5 w-2.5" />
                          {badge.label}
                        </span>
                        <span className="text-[10px] text-ink-muted tabular-nums">
                          {project.year}
                        </span>
                      </div>
                      <span className="line-clamp-2 font-display text-xs leading-snug font-bold text-ink">
                        {project.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            <div className="flex min-h-0 flex-1 flex-col bg-card">
              {activeProject && <MonitorProjectDetail project={activeProject} locale={locale} />}
            </div>
          </div>

          {/* Thanh trạng thái đáy màn hình */}
          <div className="hidden items-center justify-between border-t border-card-border bg-pill/75 px-4 py-1.5 text-[10px] text-ink-muted sm:flex">
            <span>{t.panel.monitorHint}</span>
            <span className="font-mono text-pine">DA-LAT OS · v1.0</span>
          </div>
        </div>

        {/* Đèn nguồn nhỏ trên cạnh dưới màn hình */}
        <div className="mt-1.5 flex items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-pine" aria-hidden="true" />
        </div>
      </div>

      {/* Chân đế màn hình gọn nhẹ trên desktop */}
      <div className="hidden flex-col items-center sm:flex" aria-hidden="true">
        <div className="h-4 w-10 bg-monitor-stand" />
        <div className="h-2 w-28 rounded-full bg-monitor-bezel shadow-soft" />
      </div>
    </section>
  );
}
