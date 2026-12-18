import { FileText, Trees } from 'lucide-react';
import { useSceneStore } from '@/features/scene/store/useSceneStore';
import { getTranslations, type Locale } from '@/i18n';
import { EXTERNAL_LINK_PROPS, RESUME_PDF_PATH } from '@/shared/constants';

interface SceneFallbackBackdropProps {
  locale: Locale;
}

export function SceneFallbackBackdrop({ locale }: SceneFallbackBackdropProps) {
  const activeHotspot = useSceneStore((state) => state.activeHotspot);
  const t = getTranslations(locale);

  if (activeHotspot) {
    return <div className="h-full w-full bg-canvas" />;
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-canvas px-4">
      <div className="flex max-w-md flex-col items-center gap-3 rounded-card border border-card-border bg-card p-6 text-center shadow-soft">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-pill text-pine">
          <Trees className="h-5 w-5" />
        </span>

        <h2 className="m-0 font-display text-base font-extrabold text-ink">
          {t.scene.webglFallbackTitle}
        </h2>
        <p className="m-0 text-xs leading-relaxed text-ink-muted">{t.scene.webglFallbackBody}</p>

        <a
          href={RESUME_PDF_PATH}
          {...EXTERNAL_LINK_PROPS}
          className="mt-1 inline-flex items-center gap-2 rounded-xl bg-pill-active px-4 py-2 text-xs font-semibold text-on-accent shadow-soft"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>{t.resume.viewCta}</span>
        </a>
      </div>
    </div>
  );
}
