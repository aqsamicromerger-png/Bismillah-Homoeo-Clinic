/**
 * Locale configuration. English is live; Urdu is planned.
 * To add Urdu: set enabled: true, add src/content/ur, and a [locale] route segment.
 */

export const locales = {
  en: { label: "English", dir: "ltr", enabled: true },
  ur: { label: "اردو", dir: "rtl", enabled: false },
} as const;

export type Locale = keyof typeof locales;
export type Direction = (typeof locales)[Locale]["dir"];

export const defaultLocale: Locale = "en";

export function getDirection(locale: Locale): Direction {
  return locales[locale].dir;
}
