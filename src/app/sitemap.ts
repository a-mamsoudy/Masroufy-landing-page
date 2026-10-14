import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

// One entry per language, each listing its translations, so search engines show the right one
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}/`]));
  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}/`,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
