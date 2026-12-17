import { useEffect } from 'react';
import type { TimeOfDay } from '@/shared/types/portfolio';

export function useThemeEffect(timeOfDay: TimeOfDay) {
  useEffect(() => {
    document.documentElement.dataset.theme = timeOfDay;
  }, [timeOfDay]);
}
