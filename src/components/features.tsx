import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n";
import { Reveal } from "./reveal";
import { Bar, Section } from "./ui";

type T = Dictionary["features"];

function FeatureRow({
  eyebrow,
  title,
  body,
  flip = false,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-2">
      <div className={`flex min-w-0 flex-col gap-5 ${flip ? "lg:order-2" : ""}`}>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="display text-[clamp(36px,4.4vw,56px)] leading-[1.1]">{title}</h2>
        <p className="max-w-[480px] text-lg leading-[1.44] text-ink-2">{body}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

// Example week, in the same order as t.planner.categories
const limits = [
  { spent: 58, limit: 110 },
  { spent: 22, limit: 60 },
  { spent: 34, limit: 30 },
  { spent: 4, limit: 60 },
];

function PlannerCard({ t, unit }: { t: T; unit: string }) {
  return (
    <Reveal className="flex flex-col gap-5 rounded-card bg-paper p-6">
      <div className="caption">{t.planner.cardTitle}</div>
      {limits.map(({ spent, limit }, i) => (
        <div key={t.planner.categories[i]} className="flex flex-col gap-2">
          <div className="flex justify-between gap-3">
            <div className="font-medium">{t.planner.categories[i]}</div>
            <div className="tabular-nums text-ink-2">
              {spent} {t.of} {limit} {unit}
            </div>
          </div>
          <Bar value={(spent / limit) * 100} fill={spent > limit ? "bg-over" : "bg-brand-dark"} delay={i * 140} />
        </div>
      ))}
      <div className="rounded-card bg-coin p-4 text-black">
        <div className="font-medium">{t.planner.overTitle}</div>
        <div className="text-sm">{t.planner.overBody}</div>
      </div>
    </Reveal>
  );
}

function QuickAddCard({ t, unit }: { t: T; unit: string }) {
  return (
    <div className="flex flex-col gap-5 rounded-card bg-paper p-6">
      <div className="caption">{t.quick.cardTitle}</div>
      <div className="flex items-baseline gap-2.5">
        <div className="display text-[56px] leading-none tabular-nums">3.500</div>
        <div className="text-lg font-medium">{unit}</div>
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="text-sm text-ink-2">{t.quick.quickAdd}</div>
        <div className="flex flex-wrap gap-2">
          {t.quick.chips.map((label, i) => (
            <span
              key={label}
              className={`rounded-full px-4 py-2 font-medium ${
                i === 0 ? "bg-brand-dark text-paper" : "bg-canvas"
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1 rounded-card bg-canvas p-4">
        <div className="font-medium">{t.quick.impact}</div>
        <div className="text-sm text-ink-2">{t.quick.offline}</div>
      </div>
    </div>
  );
}

function SavingsCards({ t }: { t: T }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 rounded-card bg-brand-dark p-6 text-paper">
        <div className="caption text-brand-soft">{t.savings.goal}</div>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
          <div className="display text-[56px] leading-none tabular-nums">900</div>
          <div className="text-lg">{t.savings.ofTarget}</div>
        </div>
        <Bar value={75} track="bg-brand" fill="bg-coin" />
        <div className="text-sm text-brand-soft">{t.savings.milestone}</div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-card bg-paper p-6">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="text-sm text-ink-2">{t.savings.suggested}</div>
          <div className="text-[22px] leading-[1.2]">{t.savings.suggestion}</div>
        </div>
        <span className="rounded-full bg-coin px-5 py-2.5 font-medium text-black">{t.savings.apply}</span>
      </div>
    </div>
  );
}

export function Features({ t, unit }: { t: T; unit: string }) {
  return (
    <Section id="features" layout="flex flex-col gap-20">
      <FeatureRow eyebrow={t.planner.eyebrow} title={t.planner.title} body={t.planner.body}>
        <PlannerCard t={t} unit={unit} />
      </FeatureRow>
      <FeatureRow flip eyebrow={t.quick.eyebrow} title={t.quick.title} body={t.quick.body}>
        <QuickAddCard t={t} unit={unit} />
      </FeatureRow>
      <FeatureRow eyebrow={t.savings.eyebrow} title={t.savings.title} body={t.savings.body}>
        <SavingsCards t={t} />
      </FeatureRow>
    </Section>
  );
}
