import { useState } from 'react';
import { HudOverlay } from '@/features/hud';
import { PortfolioCanvas, useSceneStore } from '@/features/scene';
import { DEFAULT_LOCALE, type Locale } from '@/i18n';
import { LOCALES } from '@/shared/constants';
import { useThemeEffect } from '@/shared/hooks/useThemeEffect';

export function App() {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useThemeEffect(timeOfDay);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === LOCALES.VI ? LOCALES.EN : LOCALES.VI));
  };

  return (
    <main>
      <PortfolioCanvas locale={locale} />
      <HudOverlay locale={locale} onToggleLocale={handleToggleLocale} />
    </main>
  );
}
