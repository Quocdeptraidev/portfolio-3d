import { FileText, Layers, MapPin, Server, Sparkles } from 'lucide-react';
import type { ComponentType } from 'react';
import { getTranslations, type Locale } from '@/i18n';
import { CAPABILITY_IDS } from '../constants';
import { PROFILE_DATA } from '../data';
import { useResumeModalStore } from '../store';
import type { CapabilityId } from '../types';

interface AboutViewProps {
  locale: Locale;
}

const CAPABILITY_ICON_MAP: Record<CapabilityId, ComponentType<{ className?: string }>> = {
  [CAPABILITY_IDS.FRONTEND]: Layers,
  [CAPABILITY_IDS.BACKEND]: Server,
};

export function AboutView({ locale }: AboutViewProps) {
  const openResume = useResumeModalStore((state) => state.openResume);
  const t = getTranslations(locale);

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

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {PROFILE_DATA.capabilities.map((cap) => {
          const Icon = CAPABILITY_ICON_MAP[cap.id];
          return (
            <div
              key={cap.id}
              className="flex flex-col gap-1 rounded-xl border border-card-border bg-pill/75 p-3"
            >
              <div className="flex items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 shrink-0 text-pine" />
                <span className="font-display text-xs font-extrabold text-ink">
                  {cap.label[locale]}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-terracotta">{cap.stack}</span>
              <p className="m-0 text-[11px] leading-snug text-ink-muted">{cap.detail[locale]}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {PROFILE_DATA.highlights.map((item) => (
          <div
            key={item.value}
            className="flex flex-col gap-1 rounded-xl border border-card-border bg-pill/80 p-2.5"
          >
            <span className="inline-flex items-center gap-1 font-display text-sm font-extrabold text-terracotta">
              <Sparkles className="h-3 w-3 shrink-0" />
              {item.value}
            </span>
            <span className="text-[10px] leading-snug text-ink-muted">{item.label[locale]}</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={openResume}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-pill-active px-4 py-2.5 text-xs font-semibold text-on-accent shadow-soft"
      >
        <FileText className="h-3.5 w-3.5" />
        <span>{t.resume.viewCta}</span>
      </button>
    </div>
  );
}
