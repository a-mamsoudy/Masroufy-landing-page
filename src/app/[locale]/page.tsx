import { notFound } from "next/navigation";
import { Business } from "@/components/business";
import { Features } from "@/components/features";
import { Footer } from "@/components/footer";
import { GetApp } from "@/components/get-app";
import { GoodPlans } from "@/components/good-plans";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { MadeFor } from "@/components/made-for";
import { Pricing } from "@/components/pricing";
import { getDictionary, isLocale } from "@/i18n";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <>
      <Header t={t.nav} locale={locale} />
      <main>
        <Hero t={t.hero} />
        <HowItWorks t={t.how} />
        <Features t={t.features} unit={t.unit} />
        <GoodPlans t={t.plans} />
        <MadeFor t={t.madeFor} />
        <Pricing t={t.pricing} unit={t.unit} />
        <GetApp t={t.get} />
        <Business t={t.business} locale={locale} />
      </main>
      <Footer t={t.footer} nav={t.nav} locale={locale} />
    </>
  );
}
