import { useState } from 'react';
import { HudOverlay } from '@/features/hud';
import { INITIAL_SCENE_STATE, PortfolioCanvas } from '@/features/scene';
import { DEFAULT_LOCALE, type Locale } from '@/i18n';
import { useThemeEffect } from '@/shared/hooks/useThemeEffect';
import type { HotspotId, TimeOfDay } from '@/shared/types/portfolio';

export function App() {
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(INITIAL_SCENE_STATE.timeOfDay);
  const [activeHotspot, setActiveHotspot] = useState<HotspotId | null>(
    INITIAL_SCENE_STATE.activeHotspot,
  );
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useThemeEffect(timeOfDay);

  const handleToggleTimeOfDay = () => {
    setTimeOfDay((prev) => (prev === 'day' ? 'night' : 'day'));
  };

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'vi' ? 'en' : 'vi'));
  };

  const handleSelectHotspot = (id: HotspotId) => {
    setActiveHotspot((prev) => (prev === id ? null : id));
  };

  return (
    <main>
      <PortfolioCanvas timeOfDay={timeOfDay} activeHotspot={activeHotspot} locale={locale} />
      <HudOverlay
        timeOfDay={timeOfDay}
        activeHotspot={activeHotspot}
        locale={locale}
        onToggleTimeOfDay={handleToggleTimeOfDay}
        onToggleLocale={handleToggleLocale}
        onSelectHotspot={handleSelectHotspot}
      />
    </main>
  );
}
