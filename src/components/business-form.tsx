"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import type { Dictionary, Locale } from "@/i18n";
import { apiUrl, contactEmail } from "@/lib/site";

type Form = Dictionary["business"]["form"];
type Kind = "place" | "brand";
type Request = "prices" | "demo";
/** Where the request stands: "sent" (the owner was emailed) or "queued" (kept, the team will write). */
type State = { step: "idle" | "sending" | "error" } | { step: "sent" | "queued"; email: string };

const input =
  "min-h-12 w-full rounded-control bg-paper px-3.5 py-2.5 text-ink ring-1 ring-inset ring-brand-dark/25 placeholder:text-ink-2/60 hover:ring-brand-dark/50 focus-visible:outline-offset-2";
const arrow = (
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
);

function Field({
  label,
  required,
  hint,
  wide,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <label className={`flex flex-col gap-1.5 ${wide ? "sm:col-span-2" : ""}`}>
      <span className="text-sm font-medium">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </span>
      {children}
      {hint ? <span className="text-sm text-ink-2">{hint}</span> : null}
    </label>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-4 border-t border-brand-dark/15 pt-6">
      <legend className="caption float-left mb-4 w-full text-ink-2 rtl:float-right">{title}</legend>
      {children}
    </fieldset>
  );
}

/**
 * A business owner asks for the price list or a demo. The API (MasroufyBackend routes/business.ts)
 * keeps the request and emails the owner the offers, their prices and the booking link at once.
 */
export function BusinessForm({ t, locale }: { t: Form; locale: Locale }) {
  const [kind, setKind] = useState<Kind>("place");
  const [state, setState] = useState<State>({ step: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.step === "sending") return;
    // Which of the two buttons sent the form
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const request: Request = button?.value === "demo" ? "demo" : "prices";
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const email = get("email");
    const body = {
      request,
      kind,
      name: get("name"),
      category: get("category"),
      ...(kind === "place" ? { level: Number(get("level")) } : {}),
      city: get("city"),
      address: get("address"),
      branches: get("branches"),
      website: get("website"),
      person: get("person"),
      role: get("role"),
      phone: get("phone"),
      email,
      lang: locale,
      company: get("company"),
    };

    setState({ step: "sending" });
    try {
      const res = await fetch(`${apiUrl}/api/business/requests`, {
        method: "POST",
        // The tunnel answers browsers with a warning page unless told not to
        headers: { "content-type": "application/json", "bypass-tunnel-reminder": "1" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const out = (await res.json().catch(() => ({}))) as { emailed?: string };
      setState({ step: out.emailed === "sent" ? "sent" : "queued", email });
    } catch {
      setState({ step: "error" });
    }
  }

  const sending = state.step === "sending";

  return (
    <form onSubmit={submit} className="flex flex-col gap-8 rounded-card bg-canvas p-5 sm:p-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-[28px] font-medium leading-[1.15]">{t.title}</h3>
        <p className="text-sm text-ink-2">{t.intro}</p>
      </div>

      <Group title={t.businessTitle}>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">
            {t.kind}
            <span aria-hidden="true"> *</span>
          </span>
          <div role="radiogroup" aria-label={t.kind} className="grid gap-3 sm:grid-cols-2">
            {(["place", "brand"] as const).map((k) => (
              <label
                key={k}
                className="flex cursor-pointer flex-col gap-1 rounded-card bg-paper p-4 ring-1 ring-inset ring-brand-dark/25 transition-colors hover:ring-brand-dark/60 has-[:checked]:bg-brand-dark has-[:checked]:text-paper has-[:checked]:ring-brand-dark has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-black"
              >
                <input
                  type="radio"
                  name="kind"
                  value={k}
                  checked={kind === k}
                  onChange={() => setKind(k)}
                  className="sr-only"
                />
                <span className="font-medium">{t.kinds[k].label}</span>
                <span className="text-sm opacity-80">{t.kinds[k].hint}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.name} required wide>
            <input name="name" required maxLength={120} autoComplete="organization" className={input} />
          </Field>
          {/* keyed by kind: switching from a place to a brand starts the choice over */}
          <Field label={t.category} required>
            <select key={kind} name="category" required defaultValue="" className={input}>
              <option value="" disabled>
                {t.choose}
              </option>
              {Object.entries(kind === "place" ? t.placeCategories : t.brandCategories).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </Field>
          {kind === "place" ? (
            <Field label={t.level} required hint={t.levelHint}>
              <select name="level" required defaultValue="" className={input}>
                <option value="" disabled>
                  {t.choose}
                </option>
                {Object.entries(t.levels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {value} · {label}
                  </option>
                ))}
              </select>
            </Field>
          ) : (
            <Field label={t.branches}>
              <input name="branches" type="number" min={1} max={9999} inputMode="numeric" className={input} />
            </Field>
          )}
          <Field label={t.city} required>
            <input name="city" required maxLength={80} autoComplete="address-level2" className={input} />
          </Field>
          <Field label={t.address}>
            <input name="address" maxLength={160} autoComplete="street-address" className={input} />
          </Field>
          {kind === "place" ? (
            <Field label={t.branches}>
              <input name="branches" type="number" min={1} max={9999} inputMode="numeric" className={input} />
            </Field>
          ) : null}
          <Field label={t.website} wide={kind === "brand"}>
            <input name="website" maxLength={200} dir="ltr" placeholder="instagram.com/…" className={input} />
          </Field>
        </div>
      </Group>

      <Group title={t.contactTitle}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label={t.person} required>
            <input name="person" required maxLength={100} autoComplete="name" className={input} />
          </Field>
          <Field label={t.role}>
            <input name="role" maxLength={80} autoComplete="organization-title" placeholder={t.rolePlaceholder} className={input} />
          </Field>
          <Field label={t.phone} required>
            <input
              name="phone"
              type="tel"
              required
              pattern="\+?[\d\s\(\)\.\-]{6,30}"
              autoComplete="tel"
              dir="ltr"
              placeholder="+216 …"
              className={input}
            />
          </Field>
          <Field label={t.email} required>
            <input name="email" type="email" required maxLength={160} autoComplete="email" dir="ltr" className={input} />
          </Field>
        </div>
        {/* Never seen by people: a robot filling in every field gives itself away */}
        <input name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </Group>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            name="request"
            value="prices"
            disabled={sending}
            className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-dark px-6 py-3 font-medium text-paper transition-colors hover:bg-coin hover:text-black disabled:cursor-wait disabled:opacity-60"
          >
            {sending ? t.sending : t.submit}
            {sending ? null : arrow}
          </button>
          <button
            type="submit"
            name="request"
            value="demo"
            disabled={sending}
            className="inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 font-medium text-ink ring-1 ring-inset ring-brand-dark/40 transition-colors hover:bg-coin hover:text-black hover:ring-coin disabled:cursor-wait disabled:opacity-60"
          >
            {t.demo}
          </button>
        </div>
        <p className="text-sm text-ink-2">{t.note}</p>
        <div role="status" aria-live="polite">
          {state.step === "sent" || state.step === "queued" ? (
            <div className="mt-2 flex flex-col gap-2 rounded-card bg-paper p-5 ring-1 ring-inset ring-brand-dark/25">
              <p className="font-medium">{t.doneTitle}</p>
              <p className="text-sm text-ink-2">
                {state.step === "sent" ? t.doneBody : t.queuedBody}{" "}
                <span dir="ltr" className="font-medium text-ink">
                  {state.email}
                </span>
              </p>
            </div>
          ) : state.step === "error" ? (
            <div className="mt-2 flex flex-col gap-2 rounded-card bg-over-soft p-5 text-over-ink">
              <p className="font-medium">{t.errorTitle}</p>
              <p className="text-sm">
                {t.errorBody}{" "}
                <a href={`mailto:${contactEmail}`} dir="ltr" className="font-medium underline">
                  {contactEmail}
                </a>
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </form>
  );
}
