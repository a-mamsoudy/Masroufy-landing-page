import type { Dictionary, Locale } from "@/i18n";
import { links } from "@/lib/site";
import { LogoMark } from "./logo";

export function Footer({ t, nav, locale }: { t: Dictionary["footer"]; nav: Dictionary["nav"]; locale: Locale }) {
  // The home page's sections by full path, so the links also work from the legal pages
  const home = `/${locale}/`;
  const footerLinks = [
    { href: `${home}#how`, label: nav.how },
    { href: `${home}#features`, label: nav.features },
    { href: `${home}#pricing`, label: nav.pricing },
    { href: `${home}#business`, label: nav.business },
    { href: `${home}privacy/`, label: t.privacy },
    { href: `${home}terms/`, label: t.terms },
    { href: links.contact, label: t.contact },
  ];
  return (
    <footer className="px-6 pb-10 pt-8">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-black pt-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <LogoMark size={28} />
          <span className="font-semibold">Masroufy</span>
          <span className="text-sm text-ink-2">{t.tagline}</span>
        </div>
        <nav aria-label={t.nav} className="flex flex-wrap gap-x-6 gap-y-1">
          {footerLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm underline hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="text-sm text-ink-2">© {new Date().getFullYear()} Masroufy</div>
      </div>
    </footer>
  );
}
