export type Locale = 'en' | 'ja';

const isLocale = (language: string): language is Locale => ['en', 'ja'].includes(language);

export const preferredLocale = (languages: readonly string[]): Locale => {
  return languages.map((tag) => new Intl.Locale(tag).language).find(isLocale) ?? 'en';
};
