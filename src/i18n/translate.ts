import { translator } from '@solid-primitives/i18n';
import { type Dictionary, en } from './en.ts';
import { ja } from './ja.ts';
import { type Locale, preferredLocale } from './locale.ts';

const dictionaries: Record<Locale, Dictionary> = { en, ja };

export type TitleKey = Extract<keyof Dictionary, `${string}.title`>;

export const locale = preferredLocale(navigator.languages);
export const t = translator(() => dictionaries[locale]);
