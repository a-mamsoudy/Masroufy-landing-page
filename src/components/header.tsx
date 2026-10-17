import type { Dictionary, Locale } from "@/i18n";
import { LanguageMenu } from "./language-menu";
import { Logo } from "./logo";
import { Button } from "./ui";

export function Header({ t, locale }: { t: Dictionary["nav"]; locale: Locale }) {
  const nav = [
    { href: "#how", label: t.how },
    { href: "#features", label: t.features },
    { href: "#plans", label: t.plans },
    { href: "#pricing", label: t.pricing },
    { href: "#business", label: t.business },
  ];
  return (
    <header className="bg-paper px-6 py-4">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <Logo />
        <nav aria-label={t.main} className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center font-medium hover:text-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <Button href="#get">{t.getStarted}</Button>
          <LanguageMenu current={locale} label={t.language} />
        </div>
      </div>
    </header>
  );
}
