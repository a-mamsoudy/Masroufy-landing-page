"use client";

import { useEffect, useRef, useState } from "react";
import { localeNames, locales, type Locale } from "@/i18n";

// What the closed button shows; the open list spells each language out
const short: Record<Locale, string> = { en: "EN", fr: "FR", ar: "ع" };

/** `path`: the page to open in the chosen language, after /{locale}/ (the home page when empty). */
export function LanguageMenu({ current, label, path = "" }: { current: Locale; label: string; path?: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Close on a click outside or on Escape
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex min-h-12 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors ${
          open ? "bg-brand-dark text-paper" : "text-ink ring-1 ring-inset ring-brand-dark/40 hover:bg-coin hover:text-black hover:ring-coin"
        }`}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.300 6.400-3.800 9c-2.500-2.600-3.800-5.600-3.800-9S9.500 5.600 12 3z" />
        </svg>
        <span lang={current}>{short[current]}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open ? (
        <ul className="absolute end-0 top-full z-20 mt-2 flex min-w-44 flex-col gap-0.5 rounded-card bg-paper p-1.5 shadow-[0_12px_32px_rgba(19,78,74,0.18)] ring-1 ring-brand-dark/15">
          {locales.map((locale) => (
            <li key={locale}>
              <a
                href={`/${locale}/${path}`}
                lang={locale}
                aria-current={locale === current ? "page" : undefined}
                className={`flex min-h-10 items-center justify-between gap-3 rounded-full px-3.5 text-sm font-medium transition-colors ${
                  locale === current ? "bg-brand-dark text-paper" : "text-ink hover:bg-canvas"
                }`}
              >
                {localeNames[locale]}
                {locale === current ? (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12.5l4.500 4.500L19 7.500" />
                  </svg>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
