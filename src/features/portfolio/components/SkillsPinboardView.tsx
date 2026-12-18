import { Award, ExternalLink, Pin, X } from 'lucide-react';
import { getTranslations, type Locale } from '@/i18n';
import { EXTERNAL_LINK_PROPS } from '@/shared/constants';
import { cn } from '@/shared/utils/cn';
import { PIN_ACCENT, TECH_ICON_IDS } from '../constants';
import { CERTIFICATIONS_DATA, SKILLS_DATA } from '../data';
import type { PinAccent } from '../types';
import { TechIcon } from './TechIcon';

interface SkillsPinboardViewProps {
  locale: Locale;
  onClose: () => void;
}

const PIN_COLOR_CLASS: Record<PinAccent, string> = {
  [PIN_ACCENT.PINE]: 'bg-pine',
  [PIN_ACCENT.TERRACOTTA]: 'bg-terracotta',
  [PIN_ACCENT.SUN]: 'bg-sun',
};

const TITLE_COLOR_CLASS: Record<PinAccent, string> = {
  [PIN_ACCENT.PINE]: 'text-pine',
  [PIN_ACCENT.TERRACOTTA]: 'text-terracotta',
  [PIN_ACCENT.SUN]: 'text-sun',
};

export function SkillsPinboardView({ locale, onClose }: SkillsPinboardViewProps) {
  const t = getTranslations(locale);

  return (
    <section
      className="animate-monitor-in pointer-events-auto flex w-full max-w-4xl transform-gpu flex-col items-center"
      aria-label={t.panel.pinboardTitle}
    >
      {/* Khung gỗ bảng ghim đồng bộ với BookshelfWall 3D */}
      <div className="w-full rounded-3xl border-4 border-pinboard-border bg-pinboard-frame p-2 shadow-soft sm:p-3">
        <div className="bg-cork-pattern flex h-[min(64dvh,540px)] flex-col overflow-hidden rounded-2xl border border-card-border bg-pinboard-surface">
          {/* Thanh tiêu đề gỗ phía trên bảng ghim */}
          <div className="flex items-center justify-between gap-3 bg-pinboard-header px-4 py-2.5 text-pinboard-header-text">
            <div className="flex min-w-0 items-center gap-2">
              <Pin className="h-3.5 w-3.5 shrink-0 text-sun" />
              <span className="truncate font-display text-xs font-bold tracking-wide sm:text-sm">
                {t.panel.pinboardTitle}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-pinboard-frame px-2.5 py-1 text-[11px] font-semibold text-pinboard-header-text transition-colors hover:bg-pinboard-border"
              aria-label={t.panel.pinboardExit}
              title={t.panel.pinboardExit}
            >
              <span className="hidden sm:inline">{t.panel.pinboardExit}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mặt bảng bần với 5 thẻ note kỹ năng + 1 thẻ chứng nhận AWS (lưới 3x2 cân đối) */}
          <div
            className="grid flex-1 grid-cols-1 gap-3.5 overflow-y-auto overscroll-contain p-4 will-change-scroll md:grid-cols-2 lg:grid-cols-3 sm:p-5"
            onWheel={(event) => event.stopPropagation()}
          >
            {SKILLS_DATA.map((group) => (
              <article
                key={group.id}
                className="relative flex flex-col gap-2.5 rounded-xl border border-card-border bg-card p-3.5 pt-5 shadow-soft"
              >
                {/* Đinh ghim tròn phía trên giữa thẻ */}
                <span
                  className={cn(
                    'absolute top-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full ring-2 ring-card',
                    PIN_COLOR_CLASS[group.pinAccent],
                  )}
                  aria-hidden="true"
                />

                <h3
                  className={cn(
                    'm-0 font-display text-xs font-extrabold tracking-wide uppercase',
                    TITLE_COLOR_CLASS[group.pinAccent],
                  )}
                >
                  {group.category[locale]}
                </h3>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <div
                      key={`${group.id}-${skill.name}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-card-border bg-pill/85 px-2.5 py-1.5 text-[11px] font-medium text-ink"
                    >
                      <TechIcon id={skill.icon} className="h-3.5 w-3.5 shrink-0" />
                      <span className="leading-tight font-semibold">{skill.name}</span>
                      {skill.detail && (
                        <span className="text-[10px] font-normal text-ink-muted">
                          ({skill.detail})
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))}

            {/* Thẻ Chứng nhận & Huy hiệu AWS ghim trực tiếp lên bảng */}
            {CERTIFICATIONS_DATA.length > 0 && (
              <article className="relative flex flex-col gap-2.5 rounded-xl border border-card-border bg-card p-3.5 pt-5 shadow-soft">
                <span
                  className="absolute top-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-sun ring-2 ring-card"
                  aria-hidden="true"
                />

                <h3 className="m-0 font-display text-xs font-extrabold tracking-wide text-terracotta uppercase">
                  {t.panel.certificationsTitle}
                </h3>

                <div className="flex flex-1 flex-col justify-between gap-2.5">
                  {CERTIFICATIONS_DATA.map((cert) => (
                    <a
                      key={cert.id}
                      href={cert.credentialUrl}
                      {...EXTERNAL_LINK_PROPS}
                      className="group flex flex-1 flex-col justify-between gap-3 rounded-xl border border-card-border bg-pill/75 p-3 transition-colors hover:border-pine/45"
                    >
                      <div className="flex items-start gap-2.5">
                        <TechIcon id={TECH_ICON_IDS.AWS} className="h-8 w-8 shrink-0" />
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <span className="font-display text-xs leading-snug font-extrabold text-ink group-hover:text-pine">
                            {cert.title}
                          </span>
                          <span className="text-[11px] leading-snug text-ink-muted">
                            {cert.issuer}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-card-border pt-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-pine">
                          <Award className="h-3.5 w-3.5 text-terracotta" />
                          {t.panel.verifyCredential}
                          <ExternalLink className="h-3 w-3" />
                        </span>
                        <span className="text-[10px] font-semibold text-ink-muted tabular-nums">
                          {cert.issuedDate}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </article>
            )}
          </div>

          {/* Thanh trạng thái đáy bảng ghim */}
          <div className="hidden items-center justify-between border-t border-card-border bg-card/90 px-4 py-1.5 text-[10px] text-ink-muted sm:flex">
            <span>{t.panel.pinboardHint}</span>
            <span className="font-mono text-pine">STUDIO · PINBOARD</span>
          </div>
        </div>
      </div>
    </section>
  );
}
