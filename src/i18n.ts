import en from '@/locales/en.json';
import vi from '@/locales/vi.json';

export type Locale = 'vi' | 'en';
export type TranslationSchema = typeof vi;

export const DEFAULT_LOCALE: Locale = 'vi';

export const TRANSLATIONS: Record<Locale, TranslationSchema> = {
  vi,
  en,
};

export function getTranslations(locale: Locale): TranslationSchema {
  return TRANSLATIONS[locale];
}
