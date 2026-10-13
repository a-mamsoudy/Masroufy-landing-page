import type { Dictionary } from "@/i18n";
import { links } from "@/lib/site";
import { Button, Section } from "./ui";

export function GetApp({ t }: { t: Dictionary["get"] }) {
  return (
    <Section id="get" layout="flex flex-col items-center gap-6 text-center">
      <h2 className="display max-w-[800px] text-[clamp(40px,5.6vw,72px)] leading-none">{t.title}</h2>
      <p className="max-w-[520px] text-lg leading-[1.44] text-ink-2">{t.body}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href={links.appStore}>{t.ios}</Button>
        <Button href={links.googlePlay} kind="ghost">
          {t.android}
        </Button>
      </div>
    </Section>
  );
}
