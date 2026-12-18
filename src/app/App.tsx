import { useState } from 'react';
import { HudOverlay } from '@/features/hud';
import { useResumeModalStore } from '@/features/portfolio';
import { PortfolioCanvas, useSceneStore } from '@/features/scene';
import { DEFAULT_LOCALE, type Locale } from '@/i18n';
import { LOCALES } from '@/shared/constants';
import { useThemeEffect } from '@/shared/hooks/useThemeEffect';

export function App() {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const openResume = useResumeModalStore((state) => state.openResume);
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useThemeEffect(timeOfDay);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === LOCALES.VI ? LOCALES.EN : LOCALES.VI));
  };

  return (
    <main>
      <PortfolioCanvas locale={locale} onOpenResume={openResume} />
      <HudOverlay locale={locale} onToggleLocale={handleToggleLocale} />
    </main>
  );
}
