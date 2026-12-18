import { useState } from 'react';
import { HudOverlay } from '@/features/hud';
import { PortfolioCanvas, useSceneStore } from '@/features/scene';
import { DEFAULT_LOCALE, type Locale } from '@/i18n';
import { LOCALES, STORAGE_KEYS } from '@/shared/constants';
import { useThemeEffect } from '@/shared/hooks/useThemeEffect';
import { readStorageItem, writeStorageItem } from '@/shared/utils/storage';

function resolveInitialLocale(): Locale {
  const saved = readStorageItem(STORAGE_KEYS.LOCALE);
  if (saved === LOCALES.VI || saved === LOCALES.EN) return saved;
  return DEFAULT_LOCALE;
}

export function App() {
  const timeOfDay = useSceneStore((state) => state.timeOfDay);
  const [locale, setLocale] = useState<Locale>(resolveInitialLocale);

  useThemeEffect(timeOfDay);

  const handleToggleLocale = () => {
    setLocale((prev) => {
      const next = prev === LOCALES.VI ? LOCALES.EN : LOCALES.VI;
      writeStorageItem(STORAGE_KEYS.LOCALE, next);
      return next;
    });
  };

  return (
    <main>
      <PortfolioCanvas locale={locale} />
      <HudOverlay locale={locale} onToggleLocale={handleToggleLocale} />
    </main>
  );
}
