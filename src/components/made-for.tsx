import type { Dictionary } from "@/i18n";
import { Pill, Section, SectionHeading } from "./ui";

export function MadeFor({ t }: { t: Dictionary["madeFor"] }) {
  return (
    <Section>
      <SectionHeading eyebrow={t.eyebrow} title={t.title} />
      <div className="grid gap-5 md:grid-cols-3">
        {t.cards.map((card) => (
          <div key={card.title} className="flex flex-col gap-4 rounded-card bg-paper p-6">
            <h3 className="text-[22px] font-medium leading-[1.2]">{card.title}</h3>
            <p className="text-ink-2">{card.body}</p>
            <div className="mt-auto flex flex-wrap gap-2">
              {card.tags.map((tag) => (
                <Pill key={tag}>{tag}</Pill>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
