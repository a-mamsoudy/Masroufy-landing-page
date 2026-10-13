import type { Dictionary } from "@/i18n";
import { Reveal } from "./reveal";
import { Bar, Button, Pill, Section } from "./ui";

type T = Dictionary["hero"];

const LIMIT = 37;
// Example week: what was spent each day, null for days still to come
const spending: (number | null)[] = [26, 48, 19, 25, null, null, null];
const CHART_HEIGHT = 112;
const SCALE = CHART_HEIGHT / 56; // px per TND
const STAGGER_MS = 140; // bars rise one after the other
const CHART_DELAY_MS = 300; // the chart starts while the progress bar is still filling

function WeekCard({ t }: { t: T }) {
  return (
    <Reveal className="flex flex-col gap-5 rounded-card bg-paper p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="caption">{t.thisWeek}</div>
        <Pill>{t.weekOf}</Pill>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
        <div className="display text-[clamp(56px,6vw,72px)] leading-[0.9] tabular-nums">142</div>
        <div className="text-lg font-medium">{t.left}</div>
        <div className="text-sm text-ink-2">{t.ofBudget}</div>
      </div>
      <Bar value={45} />
      <div className="flex flex-col gap-2.5">
        <div className="flex justify-between gap-3 text-sm">
          <div className="font-medium">{t.daily}</div>
          <div className="text-ink-2">{t.limit}</div>
        </div>
        <div className="relative" style={{ height: CHART_HEIGHT }} aria-hidden="true">
          <div
            className="absolute inset-x-0 border-t border-dashed border-black"
            style={{ bottom: LIMIT * SCALE }}
          />
          <div className="absolute inset-0 grid grid-cols-7 items-end gap-2.5">
            {spending.map((spent, i) => (
              <div
                key={i}
                className={`bar-rise rounded-control ${
                  spent === null ? "bg-canvas" : spent > LIMIT ? "bg-over" : "bg-brand-dark"
                }`}
                style={{ height: spent === null ? 6 : spent * SCALE, animationDelay: `${CHART_DELAY_MS + i * STAGGER_MS}ms` }}
              />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-7 gap-2.5 text-center text-xs text-ink-2">
          {t.days.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function Hero({ t }: { t: T }) {
  return (
    <Section id="top" layout="flex flex-col gap-10 lg:flex-row lg:items-stretch">
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-6">
        <Pill className="caption self-start bg-paper !text-xs">{t.tag}</Pill>
        <h1 className="display w-fit text-center text-[clamp(48px,7vw,92px)] italic leading-[0.95] rtl:not-italic">
          <span className="block pb-[0.14em]">
            {t.title[0]}
            <mark className="marker">
              {t.title[1]}
              <svg className="marker-stroke" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength={1} strokeWidth="7" d="M4 13 C 62 4, 150 2, 296 8" />
                <path pathLength={1} strokeWidth="4" d="M46 21 C 120 14, 200 13, 268 17" />
              </svg>
            </mark>
            {t.title[2]}
          </span>
          <span className="block">{t.title[3]}</span>
          <span className="block">{t.title[4]}</span>
        </h1>
        <p className="max-w-[520px] text-lg leading-[1.44] text-ink-2">{t.body}</p>
        <div className="flex flex-wrap gap-3">
          <Button href="#get">{t.ctaPrimary}</Button>
          <Button href="#how" kind="ghost">
            {t.ctaSecondary}
          </Button>
        </div>
        <p className="text-sm text-ink-2">{t.note}</p>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <WeekCard t={t} />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-card bg-brand-dark p-6 text-paper">
            <div className="caption text-brand-soft">{t.today}</div>
            <div className="text-[22px] leading-[1.2]">{t.canSpend}</div>
          </div>
          <div className="flex flex-col gap-3 rounded-card bg-coin p-6 text-black">
            <div className="caption">{t.roundUp}</div>
            <div className="text-[22px] leading-[1.2]">{t.roundUpSaved}</div>
          </div>
        </div>
      </div>
    </Section>
  );
}
