import { MapPin, Sparkles } from 'lucide-react';
import type { Locale } from '@/i18n';
import { PROFILE_DATA } from '@/shared/data/profile';

interface AboutViewProps {
  locale: Locale;
}

export function AboutView({ locale }: AboutViewProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="m-0 font-display text-lg font-extrabold text-ink">
            {PROFILE_DATA.fullName}
          </h3>
          <p className="mt-0.5 mb-0 text-xs font-semibold text-pine">{PROFILE_DATA.role[locale]}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-pill px-2.5 py-1 text-[11px] font-medium text-ink-muted">
          <MapPin className="h-3 w-3 text-terracotta" />
          {PROFILE_DATA.location[locale]}
        </span>
      </div>

      <p className="m-0 text-xs leading-relaxed text-ink">{PROFILE_DATA.summary[locale]}</p>

      <div className="grid grid-cols-3 gap-2">
        {PROFILE_DATA.highlights.map((item) => (
          <div
            key={item.value}
            className="flex flex-col gap-1 rounded-xl border border-card-border bg-pill/80 p-2.5"
          >
            <span className="inline-flex items-center gap-1 font-display text-sm font-extrabold text-terracotta">
              <Sparkles className="h-3 w-3" />
              {item.value}
            </span>
            <span className="text-[10px] leading-snug text-ink-muted">{item.label[locale]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
