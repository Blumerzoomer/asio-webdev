import en from '@/locales/en.json';
import es from '@/locales/es.json';

export type Locale = 'en' | 'es';

const translations = {
  en,
  es,
} as const;

export function getTranslations(locale: Locale) {
  return translations[locale] || translations.en;
}
