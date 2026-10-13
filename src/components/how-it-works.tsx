import type { Dictionary } from "@/i18n";
import { Section, SectionHeading } from "./ui";

export function HowItWorks({ t }: { t: Dictionary["how"] }) {
  return (
    <Section id="how" tone="plain">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} />
      <ol className="grid gap-5 md:grid-cols-3">
        {t.steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-4 rounded-card bg-canvas p-6">
            <div className="display text-[56px] leading-none" aria-hidden="true">
              {i + 1}
            </div>
            <h3 className="text-[22px] font-medium leading-[1.2]">{step.title}</h3>
            <p className="text-ink-2">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
