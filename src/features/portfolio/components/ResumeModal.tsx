import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { useEffect } from 'react';
import { getTranslations, type Locale } from '@/i18n';
import { KEYBOARD_SHORTCUTS } from '@/shared/config/controls';
import { EXTERNAL_LINK_PROPS } from '@/shared/constants';
import { RESUME_DOWNLOAD_FILENAME, RESUME_PDF_PATH } from '../constants';
import { useResumeModalStore } from '../store';

interface ResumeModalContentProps {
  locale: Locale;
}

export function ResumeModalContent({ locale }: ResumeModalContentProps) {
  const closeResume = useResumeModalStore((state) => state.closeResume);
  const t = getTranslations(locale);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== KEYBOARD_SHORTCUTS.clearHotspot) return;
      event.stopPropagation();
      closeResume();
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [closeResume]);

  return (
    <div
      className="pointer-events-auto fixed inset-0 z-40 flex flex-col items-center justify-center bg-canvas/85 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={t.resume.modalTitle}
      onClick={closeResume}
    >
      <div
        className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-card border border-card-border bg-card shadow-soft"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Thanh tiêu đề & nút Mở tab mới / Tải PDF */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-card-border bg-card px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <FileText className="h-4 w-4 shrink-0 text-terracotta" />
            <h2 className="m-0 truncate font-display text-sm font-extrabold text-ink sm:text-base">
              {t.resume.modalTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_PDF_PATH}
              {...EXTERNAL_LINK_PROPS}
              className="inline-flex items-center gap-1.5 rounded-xl border border-card-border bg-pill px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-pine/45"
            >
              <ExternalLink className="h-3.5 w-3.5 text-pine" />
              <span className="hidden sm:inline">{t.resume.openNewTab}</span>
            </a>

            <a
              href={RESUME_PDF_PATH}
              download={RESUME_DOWNLOAD_FILENAME}
              className="inline-flex items-center gap-1.5 rounded-xl bg-pill-active px-3.5 py-1.5 text-xs font-semibold text-on-accent shadow-soft"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.resume.downloadPdf}</span>
            </a>

            <button
              type="button"
              onClick={closeResume}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pill text-ink transition-colors hover:bg-pill-active hover:text-on-accent"
              aria-label={t.resume.close}
              title={t.resume.close}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Khung xem trực tiếp file PDF CV */}
        <div
          className="flex flex-1 flex-col bg-pill/40 p-2.5 sm:p-4"
          onWheel={(event) => event.stopPropagation()}
        >
          <iframe
            src={`${RESUME_PDF_PATH}#view=FitH`}
            title={t.resume.modalTitle}
            className="h-[72dvh] w-full flex-1 rounded-xl border border-card-border bg-card sm:h-[76dvh]"
          />
        </div>

        {/* Ghi chú nhỏ cho thiết bị di động nếu trình duyệt không hỗ trợ preview PDF inline */}
        <div className="flex items-center justify-between gap-2 border-t border-card-border bg-card px-4 py-2 text-[11px] text-ink-muted sm:px-6">
          <span>{t.resume.embedFallbackHint}</span>
          <a
            href={RESUME_PDF_PATH}
            {...EXTERNAL_LINK_PROPS}
            className="shrink-0 font-semibold text-pine hover:underline"
          >
            {t.resume.openNewTab}
          </a>
        </div>
      </div>
    </div>
  );
}
