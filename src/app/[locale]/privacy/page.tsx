import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Legal, legalMetadata } from "@/components/legal";
import { isLocale } from "@/i18n";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? legalMetadata(locale, "privacy") : {};
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Legal locale={locale} page="privacy" />;
}
