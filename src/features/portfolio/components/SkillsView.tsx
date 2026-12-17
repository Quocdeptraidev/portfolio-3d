import { Award, ExternalLink } from 'lucide-react';
import { getTranslations, type Locale } from '@/i18n';
import { EXTERNAL_LINK_PROPS, LOCALES } from '@/shared/constants';
import { CERTIFICATIONS_DATA, SKILLS_DATA } from '@/shared/data/skills';

interface SkillsViewProps {
  locale: Locale;
}

export function SkillsView({ locale }: SkillsViewProps) {
  const t = getTranslations(locale);

  return (
    <div className="flex flex-col gap-3.5">
      {SKILLS_DATA.map((group) => (
        <section
          key={group.category[LOCALES.EN]}
          className="flex flex-col gap-2 rounded-xl border border-card-border bg-pill/75 p-3"
        >
          <h4 className="m-0 font-display text-xs font-bold tracking-wide text-pine uppercase">
            {group.category[locale]}
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {group.items.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-card-border bg-card px-2.5 py-1 text-[11px] font-medium text-ink"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      ))}

      {CERTIFICATIONS_DATA.length > 0 && (
        <section className="flex flex-col gap-2 rounded-xl border border-card-border bg-pill/75 p-3">
          <h4 className="m-0 font-display text-xs font-bold tracking-wide text-terracotta uppercase">
            {t.panel.certificationsTitle}
          </h4>
          <div className="flex flex-col gap-2">
            {CERTIFICATIONS_DATA.map((cert) => (
              <a
                key={cert.id}
                href={cert.credentialUrl}
                {...EXTERNAL_LINK_PROPS}
                className="group flex items-start justify-between gap-2.5 rounded-lg border border-card-border bg-card p-2.5 transition-colors hover:border-pine/40"
              >
                <div className="flex items-start gap-2">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-display text-xs leading-snug font-bold text-ink group-hover:text-pine">
                      {cert.title}
                    </span>
                    <span className="text-[11px] text-ink-muted">{cert.issuer}</span>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-pine">
                      {t.panel.verifyCredential}
                      <ExternalLink className="h-2.5 w-2.5" />
                    </span>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-medium text-ink-muted tabular-nums">
                  {cert.issuedDate}
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
