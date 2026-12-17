import { ArrowRight, Keyboard, MousePointerClick, Sprout, X } from 'lucide-react';
import { useSceneStore } from '@/features/scene';
import { getTranslations, type Locale } from '@/i18n';

interface WelcomeModalProps {
  locale: Locale;
}

export function WelcomeModal({ locale }: WelcomeModalProps) {
  const hasDismissedWelcome = useSceneStore((state) => state.hasDismissedWelcome);
  const dismissWelcome = useSceneStore((state) => state.dismissWelcome);
  const t = getTranslations(locale);

  if (hasDismissedWelcome) return null;

  return (
    <div
      className="pointer-events-auto fixed inset-0 z-20 flex items-center justify-center bg-canvas/35 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div className="relative flex w-full max-w-md flex-col gap-4 rounded-card border border-card-border bg-card p-6 shadow-soft backdrop-blur-md sm:p-7">
        <button
          type="button"
          className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pill text-ink transition-colors hover:bg-pill-active hover:text-on-accent"
          onClick={dismissWelcome}
          aria-label={t.panel.close}
          title={t.panel.close}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-pill px-3 py-1 text-[10px] font-semibold tracking-[2px] text-pine uppercase">
          <Sprout className="h-3.5 w-3.5" />
          <span>{t.welcome.badge}</span>
        </div>

        <div>
          <h2
            id="welcome-modal-title"
            className="m-0 font-display text-2xl font-extrabold tracking-tight text-ink"
          >
            {t.welcome.title}
          </h2>
          <p className="mt-2 mb-0 text-xs leading-relaxed text-ink-muted">{t.welcome.body}</p>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-card-border bg-pill/75 p-3 text-[11px] text-ink">
          <div className="flex items-center gap-2">
            <MousePointerClick className="h-3.5 w-3.5 shrink-0 text-terracotta" />
            <span>{t.welcome.hintClick}</span>
          </div>
          <div className="flex items-center gap-2">
            <Keyboard className="h-3.5 w-3.5 shrink-0 text-pine" />
            <span>{t.welcome.hintKeys}</span>
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-pill-active px-5 py-3 text-xs font-semibold text-on-accent shadow-soft"
          onClick={dismissWelcome}
        >
          <span>{t.welcome.cta}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
