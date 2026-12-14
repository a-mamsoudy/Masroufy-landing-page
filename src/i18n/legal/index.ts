import type { Locale } from "@/i18n";
import { ar } from "./ar";
import { en, type Legal } from "./en";
import { fr } from "./fr";

export type { Legal, LegalDoc } from "./en";

/** The two legal pages, each at /{locale}/{page}/ */
export const legalPages = ["privacy", "terms"] as const;
export type LegalPage = (typeof legalPages)[number];

const legal: Record<Locale, Legal> = { en, fr, ar };
export const getLegal = (locale: Locale) => legal[locale];
