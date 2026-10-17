import type { Dictionary, Locale } from "@/i18n";
import { BusinessForm } from "./business-form";
import { Section, SectionHeading } from "./ui";

/** For place and brand owners: what a Masroufy shop access gives them, and the price-list request. */
export function Business({ t, locale }: { t: Dictionary["business"]; locale: Locale }) {
  return (
    <Section
      id="business"
      tone="plain"
      layout="grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
    >
      <div className="flex flex-col gap-10 lg:sticky lg:top-6">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} body={t.body} />
        <div className="flex flex-col gap-6">
          <h3 className="text-[22px] font-medium leading-[1.2]">{t.perksTitle}</h3>
          <ol className="flex flex-col gap-5">
            {t.perks.map((perk, i) => (
              <li key={perk.title} className="flex gap-4">
                <span
                  className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-coin text-sm font-semibold text-black"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-medium">{perk.title}</p>
                  <p className="text-ink-2">{perk.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="rounded-card bg-canvas p-5 text-ink-2">{t.plansNote}</p>
        </div>
      </div>
      <BusinessForm t={t.form} locale={locale} />
    </Section>
  );
}
