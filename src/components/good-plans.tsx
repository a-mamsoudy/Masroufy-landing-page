import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n";
import { Pill, Section, SectionHeading } from "./ui";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

// Same order as t.cards: fits your budget, reserve and log, coins
const icons = [
  <>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </>,
  <>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </>,
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5v9M14.5 9.5h-3.7a1.6 1.6 0 0 0 0 3.2h2.4a1.6 1.6 0 0 1 0 3.2H9.5" />
  </>,
];
const COINS = 2; // the coins card is the amber one

export function GoodPlans({ t }: { t: Dictionary["plans"] }) {
  return (
    <Section id="plans" tone="plain">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} body={t.body} />
      <div className="grid gap-5 md:grid-cols-3">
        {t.cards.map((card, i) => (
          <div
            key={card.title}
            className={`flex flex-col gap-4 rounded-card p-6 ${
              i === COINS ? "bg-coin text-black" : "bg-canvas text-ink"
            }`}
          >
            <Icon>{icons[i]}</Icon>
            <h3 className="text-[22px] font-medium leading-[1.2]">{card.title}</h3>
            <p className={i === COINS ? "" : "text-ink-2"}>{card.body}</p>
            <Pill className="mt-auto self-start bg-paper">{card.tag}</Pill>
          </div>
        ))}
      </div>
    </Section>
  );
}
