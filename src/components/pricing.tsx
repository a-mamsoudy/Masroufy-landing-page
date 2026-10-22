import type { Dictionary } from "@/i18n";
import { vip } from "@/lib/site";
import { Button, Pill, Section, SectionHeading } from "./ui";

function List({ items, dot }: { items: string[]; dot: string }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className={`mt-[7px] h-2 w-2 flex-none rounded-full ${dot}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pricing({ t, unit }: { t: Dictionary["pricing"]; unit: string }) {
  return (
    <Section id="pricing" tone="plain">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-6 rounded-card bg-canvas px-6 py-8">
          <div className="flex flex-col gap-3">
            <h3 className="text-[22px] font-medium leading-[1.2]">{t.free.name}</h3>
            <div className="flex items-baseline gap-2.5">
              <div className="display text-[72px] leading-[0.9]">0</div>
              <div className="text-lg font-medium">{unit}</div>
            </div>
            <p className="text-ink-2">{t.free.body}</p>
          </div>
          <List items={t.free.items} dot="bg-brand-dark" />
          <Button href="#get" kind="ghost" className="mt-auto">
            {t.free.cta}
          </Button>
        </div>

        <div className="flex flex-col gap-6 rounded-card bg-brand-dark px-6 py-8 text-paper">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[22px] font-medium leading-[1.2]">{t.vip.name}</h3>
              <Pill className="bg-coin text-black">{t.vip.tag}</Pill>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1.5">
              <div className="display text-[72px] leading-[0.9]">{t.vip.price(vip.monthly)}</div>
              <div className="text-lg font-medium">{t.vip.perMonth}</div>
              <div className="text-brand-soft">{t.vip.orYear(vip.yearly)}</div>
            </div>
            <p className="text-brand-soft">{t.vip.body}</p>
          </div>
          <List items={t.vip.items} dot="bg-coin" />
          <Button href="#get" kind="accent" className="mt-auto">
            {t.vip.cta}
          </Button>
        </div>
      </div>
    </Section>
  );
}
