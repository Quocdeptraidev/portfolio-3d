import { Maximize2, X } from 'lucide-react';
import { useState } from 'react';
import { getTranslations, type Locale } from '@/i18n';
import { cn } from '@/shared/utils/cn';
import { EXPERIENCE_DATA } from '../data';

interface AvatarTimelineViewProps {
  locale: Locale;
  title: string;
  onClose: () => void;
}

interface PreviewPhoto {
  src: string;
  caption: string;
}

export function AvatarTimelineView({ locale, title, onClose }: AvatarTimelineViewProps) {
  const [previewPhoto, setPreviewPhoto] = useState<PreviewPhoto | null>(null);
  const t = getTranslations(locale);

  return (
    <>
      <div className="pointer-events-none flex w-full items-center justify-center sm:justify-end">
        {/* Mũi tên cong vẽ tay chĩa từ nhân vật 3D bên trái sang bảng Timeline bên phải */}
        <div
          className="pointer-events-none hidden shrink-0 items-center lg:flex"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 160 96"
            className="h-24 w-32 overflow-visible text-terracotta xl:w-40"
            fill="none"
          >
            {/* Điểm neo phát sáng cạnh nhân vật 3D */}
            <circle cx="14" cy="64" r="10" className="fill-terracotta/20" />
            <circle cx="14" cy="64" r="4.5" className="fill-terracotta" />

            {/* Đường cong tự vẽ từ nhân vật chĩa vào bảng timeline */}
            <path
              d="M 20 63 C 58 60, 82 32, 148 32"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="animate-callout-path"
            />

            {/* Đầu mũi tên chĩa thẳng vào bảng */}
            <path
              d="M 139 24 L 151 32 L 139 40"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-callout-head"
            />
          </svg>
        </div>

        {/* Bảng Timeline hành trình gọn đẹp bên phải nhân vật */}
        <aside
          className="animate-callout-panel pointer-events-auto flex max-h-[66dvh] w-full max-w-lg transform-gpu flex-col overflow-hidden rounded-card border border-card-border bg-card shadow-soft"
          aria-label={title}
        >
          <div className="flex items-center justify-between gap-3 border-b border-card-border px-5 py-3.5">
            <h2 className="m-0 font-display text-lg font-extrabold text-ink">{title}</h2>

            <button
              type="button"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pill text-ink transition-colors hover:bg-pill-active hover:text-on-accent"
              onClick={onClose}
              title={t.panel.journeyExit}
              aria-label={t.panel.journeyExit}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            className="overflow-y-auto overscroll-contain px-5 py-4 will-change-scroll"
            onWheel={(event) => event.stopPropagation()}
          >
            <ol className="m-0 flex list-none flex-col gap-4 border-l-2 border-pine/30 pl-4">
              {EXPERIENCE_DATA.map((item, index) => {
                const isLatest = index === 0;
                return (
                  <li key={item.id} className="relative flex flex-col gap-2">
                    <span
                      className={cn(
                        'absolute top-2 -left-5.5 h-3 w-3 rounded-full border-2 border-card',
                        isLatest ? 'bg-pine' : 'bg-terracotta',
                      )}
                      aria-hidden="true"
                    />

                    <div className="flex items-start justify-between gap-3 rounded-xl border border-card-border bg-pill/75 p-3">
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-[10px] font-bold tracking-wider text-terracotta uppercase tabular-nums">
                          {item.period[locale]}
                        </span>
                        <h3 className="m-0 font-display text-sm leading-snug font-extrabold text-ink">
                          {item.organization}
                        </h3>
                        <p className="m-0 text-xs font-semibold text-pine">{item.role[locale]}</p>
                      </div>

                      {item.imageUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setPreviewPhoto({
                              src: item.imageUrl ?? '',
                              caption: `${item.organization} · ${item.period[locale]}`,
                            })
                          }
                          className="group relative h-18 w-14 shrink-0 overflow-hidden rounded-lg border border-card-border bg-card shadow-xs"
                          title={t.panel.journeyZoomPhoto}
                          aria-label={`${t.panel.journeyZoomPhoto}: ${item.organization}`}
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.organization}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          />
                          <span
                            className="absolute right-1 bottom-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-card/85 text-ink opacity-85 transition-opacity group-hover:opacity-100"
                            aria-hidden="true"
                          >
                            <Maximize2 className="h-2.5 w-2.5" />
                          </span>
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </aside>
      </div>

      {/* Lightbox xem ảnh lớn khi bấm vào ảnh kỷ niệm */}
      {previewPhoto && (
        <div
          className="pointer-events-auto fixed inset-0 z-30 flex items-center justify-center bg-canvas/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={previewPhoto.caption}
          onClick={() => setPreviewPhoto(null)}
        >
          <div
            className="relative flex max-h-[85dvh] max-w-md flex-col gap-2 rounded-card border border-card-border bg-card p-3 shadow-soft"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewPhoto(null)}
              className="absolute top-5 right-5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-card/90 text-ink shadow-soft transition-colors hover:bg-pill-active hover:text-on-accent"
              aria-label={t.panel.close}
              title={t.panel.close}
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={previewPhoto.src}
              alt={previewPhoto.caption}
              className="max-h-[72dvh] w-full rounded-xl object-contain"
            />
            <p className="m-0 text-center text-xs font-semibold text-ink">{previewPhoto.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
