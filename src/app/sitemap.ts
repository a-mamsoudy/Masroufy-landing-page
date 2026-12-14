import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { legalPages } from "@/i18n/legal";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// One entry per language and page, each listing its translations, so search engines show the right one
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, priority: (locale: string) => number, changeFrequency: "monthly" | "yearly") => {
    const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}/${path}`]));
    return locales.map((locale) => ({
      url: `${siteUrl}/${locale}/${path}`,
      changeFrequency,
      priority: priority(locale),
      alternates: { languages },
    }));
  };
  return [
    ...entry("", (locale) => (locale === "en" ? 1 : 0.9), "monthly"),
    ...legalPages.flatMap((page) => entry(`${page}/`, () => 0.3, "yearly")),
  ];
}
