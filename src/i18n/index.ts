import { ar } from "./ar";
import { en, type Dictionary } from "./en";
import { fr } from "./fr";

export type { Dictionary };

export const locales = ["en", "fr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en, fr, ar };

/** How each language is named in the switcher (always in its own script). */
export const localeNames: Record<Locale, string> = { en: "English", fr: "Français", ar: "العربية" };

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const getDictionary = (locale: Locale) => dictionaries[locale];
export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
