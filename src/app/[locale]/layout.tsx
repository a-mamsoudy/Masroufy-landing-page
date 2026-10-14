import type { Metadata } from "next";
import { Cairo, Fraunces, Hanken_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { dirOf, getDictionary, isLocale, locales, type Locale } from "@/i18n";
import { siteUrl } from "@/lib/site";
import "../globals.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// Arabic uses Cairo, like the app
const arabic = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-arabic",
  display: "swap",
});

type Props = { params: Promise<{ locale: string }> };

const ogLocale: Record<Locale, string> = { en: "en_US", fr: "fr_FR", ar: "ar_TN" };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: `/${locale}/`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}/`])), "x-default": "/" },
    },
    // Link previews (WhatsApp, Facebook, LinkedIn, X). The image is opengraph-image.tsx beside this file.
    openGraph: {
      type: "website",
      siteName: "Masroufy",
      title: meta.title,
      description: meta.description,
      url: `/${locale}/`,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export default async function LocaleLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} dir={dirOf(locale)} className={`${display.variable} ${sans.variable} ${arabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
