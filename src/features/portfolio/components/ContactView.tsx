import { Check, Copy, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { getTranslations, type Locale } from '@/i18n';
import { buildEmailAddress, buildMailtoHref, EXTERNAL_LINK_PROPS } from '@/shared/constants';
import { PROFILE_DATA } from '@/shared/data/profile';

interface ContactViewProps {
  locale: Locale;
}

const COPY_FEEDBACK_MS = 2000;

export function ContactView({ locale }: ContactViewProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const t = getTranslations(locale);
  const contactEmail = buildEmailAddress(PROFILE_DATA.emailUser, PROFILE_DATA.emailDomain);
  const mailtoHref = buildMailtoHref(PROFILE_DATA.emailUser, PROFILE_DATA.emailDomain);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setHasCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setHasCopied(false), COPY_FEEDBACK_MS);
    } catch {
      // Fallback: mở mailto nếu trình duyệt chặn quyền clipboard
      window.location.href = mailtoHref;
    }
  };

  return (
    <div className="flex flex-col gap-3.5">
      <p className="m-0 text-xs leading-relaxed text-ink-muted">{t.panel.contactIntro}</p>

      <div className="flex items-center justify-between gap-2 rounded-xl border border-card-border bg-pill/80 px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <Mail className="h-4 w-4 shrink-0 text-terracotta" />
          <span className="truncate text-xs font-semibold text-ink">{contactEmail}</span>
        </div>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-pill-active px-2.5 py-1.5 text-[11px] font-semibold text-on-accent"
          onClick={handleCopyEmail}
        >
          {hasCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{hasCopied ? t.panel.copied : t.panel.copyEmail}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <a
          href={PROFILE_DATA.githubUrl}
          {...EXTERNAL_LINK_PROPS}
          className="flex items-center justify-between rounded-xl border border-card-border bg-pill/75 px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-pill"
        >
          <span className="inline-flex items-center gap-2">
            <Github className="h-4 w-4 text-pine" />
            {PROFILE_DATA.githubHandle}
          </span>
          <ExternalLink className="h-3.5 w-3.5 text-ink-muted" />
        </a>

        <a
          href={PROFILE_DATA.linkedinUrl}
          {...EXTERNAL_LINK_PROPS}
          className="flex items-center justify-between rounded-xl border border-card-border bg-pill/75 px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-pill"
        >
          <span className="inline-flex items-center gap-2">
            <Linkedin className="h-4 w-4 text-pine" />
            {PROFILE_DATA.linkedinHandle}
          </span>
          <ExternalLink className="h-3.5 w-3.5 text-ink-muted" />
        </a>
      </div>

      <a
        href={mailtoHref}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-pill-active px-4 py-2.5 text-xs font-semibold text-on-accent shadow-soft"
      >
        <Mail className="h-4 w-4" />
        {t.panel.sendEmail}
      </a>
    </div>
  );
}
