import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** "filled": the main action. "accent": the same on a dark teal card. "ghost": the quieter second choice. */
  kind?: "filled" | "accent" | "ghost";
  className?: string;
};

export function Button({ href, children, kind = "filled", className = "" }: ButtonProps) {
  const look = {
    filled: "bg-brand-dark text-paper hover:bg-coin hover:text-black",
    accent: "bg-coin text-black hover:bg-paper",
    ghost: "text-ink ring-1 ring-inset ring-brand-dark/40 hover:bg-coin hover:text-black hover:ring-coin",
  }[kind];
  return (
    <a
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-medium transition-colors ${look} ${className}`}
    >
      {children}
      {kind === "ghost" ? null : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )}
    </a>
  );
}

/**
 * Sections alternate down the page: a rounded sage zone ("sage"), then one straight on the white
 * page ("plain"). Cards inside take the opposite colour: white on sage, sage on white.
 */
export function Section({
  id,
  tone = "sage",
  layout = "flex flex-col gap-14",
  children,
}: {
  id?: string;
  tone?: "sage" | "plain";
  layout?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-3 px-4 py-3 sm:px-6">
      <div
        className={`mx-auto max-w-page px-5 py-14 sm:px-10 lg:px-12 ${
          tone === "sage" ? "rounded-card bg-canvas" : ""
        } ${layout}`}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="flex max-w-[760px] flex-col gap-4">
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="display text-[clamp(36px,4.4vw,56px)] leading-[1.1]">{title}</h2>
      {body ? <p className="text-lg leading-[1.44] text-ink-2">{body}</p> : null}
    </div>
  );
}

export function Pill({ children, className = "bg-canvas" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1.5 text-sm font-medium ${className}`}>
      {children}
    </span>
  );
}

/** Progress bar. `value` is 0–100. Inside a <Reveal> it fills once, after `delay` ms. */
export function Bar({
  value,
  track = "bg-canvas",
  fill = "bg-brand-dark",
  delay = 0,
}: {
  value: number;
  track?: string;
  fill?: string;
  delay?: number;
}) {
  return (
    <div className={`h-2.5 rounded-full ${track}`} aria-hidden="true">
      <div
        className={`bar-grow h-2.5 rounded-full ${fill}`}
        style={{ width: `${Math.min(value, 100)}%`, animationDelay: `${delay}ms` }}
      />
    </div>
  );
}
