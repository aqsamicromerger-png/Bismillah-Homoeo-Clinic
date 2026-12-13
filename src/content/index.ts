import { defaultLocale, type Locale } from "@/config/i18n";
import * as en from "./en";

export type Content = typeof en;

/**
 * All page copy is read through getContent so a future Urdu
 * dictionary (src/content/ur) can be added without touching components.
 * Until then, Urdu falls back to English.
 */
const dictionaries: Partial<Record<Locale, Content>> = { en };

export function getContent(locale: Locale = defaultLocale): Content {
  return dictionaries[locale] ?? en;
}
