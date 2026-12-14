import type { Metadata } from "next";
import { getDictionary, locales, type Locale } from "@/i18n";
import { getLegal, type LegalPage } from "@/i18n/legal";
import { Footer } from "./footer";
import { LanguageMenu } from "./language-menu";
import { Logo } from "./logo";

export function legalMetadata(locale: Locale, page: LegalPage): Metadata {
  const doc = getLegal(locale)[page];
  const title = `${doc.title} — Masroufy`;
  return {
    title,
    description: doc.intro,
    alternates: {
      canonical: `/${locale}/${page}/`,
      languages: Object.fromEntries(locales.map((l) => [l, `/${l}/${page}/`])),
    },
    openGraph: { type: "website", siteName: "Masroufy", title, description: doc.intro, url: `/${locale}/${page}/` },
  };
}

/** The privacy policy or the terms of service: a short header, the text, and the site's footer. */
export function Legal({ locale, page }: { locale: Locale; page: LegalPage }) {
  const t = getDictionary(locale);
  const legal = getLegal(locale);
  const doc = legal[page];
  return (
    <>
      <header className="bg-paper px-6 py-4">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <Logo href={`/${locale}/`} />
          <div className="flex flex-wrap items-center gap-3">
            <a href={`/${locale}/`} className="inline-flex min-h-11 items-center font-medium underline hover:text-brand">
              {legal.back}
            </a>
            <LanguageMenu current={locale} label={t.nav.language} path={`${page}/`} />
          </div>
        </div>
      </header>
      <main className="px-6 pb-16 pt-10 sm:pt-16">
        <article className="mx-auto flex max-w-[760px] flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h1 className="display text-[clamp(40px,5vw,64px)] leading-[1.05]">{doc.title}</h1>
            <p className="text-sm text-ink-2">
              {legal.updatedLabel}: {legal.updated}
            </p>
            <p className="text-lg leading-[1.5] text-ink-2">{doc.intro}</p>
          </div>
          {doc.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="text-[22px] font-medium leading-[1.25]">{section.heading}</h2>
              {section.body.map((block, i) =>
                typeof block === "string" ? (
                  <p key={i} className="leading-[1.6] text-ink-2">
                    {block}
                  </p>
                ) : (
                  <ul key={i} className="flex flex-col gap-2.5">
                    {block.map((item) => (
                      <li key={item} className="flex gap-3 leading-[1.6] text-ink-2">
                        <span className="mt-[10px] h-1.5 w-1.5 flex-none rounded-full bg-brand-dark" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
        </article>
      </main>
      <Footer t={t.footer} nav={t.nav} locale={locale} />
    </>
  );
}
