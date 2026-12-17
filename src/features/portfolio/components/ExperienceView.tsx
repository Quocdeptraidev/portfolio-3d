import type { Locale } from '@/i18n';
import { EXPERIENCE_DATA } from '@/shared/data/skills';

interface ExperienceViewProps {
  locale: Locale;
}

export function ExperienceView({ locale }: ExperienceViewProps) {
  return (
    <ol className="m-0 flex list-none flex-col gap-4 border-l-2 border-pine/30 pl-4">
      {EXPERIENCE_DATA.map((item) => (
        <li key={`${item.period}-${item.organization}`} className="relative flex flex-col gap-1">
          <span
            className="absolute -left-5.25 top-1 h-2.5 w-2.5 rounded-full border-2 border-card bg-terracotta"
            aria-hidden="true"
          />
          <span className="text-[10px] font-semibold tracking-wider text-terracotta uppercase">
            {item.period}
          </span>
          <h4 className="m-0 font-display text-sm font-bold text-ink">{item.role[locale]}</h4>
          <p className="m-0 text-[11px] font-medium text-pine">{item.organization}</p>
          <p className="mt-1 mb-0 text-xs leading-relaxed text-ink-muted">
            {item.highlight[locale]}
          </p>
        </li>
      ))}
    </ol>
  );
}
