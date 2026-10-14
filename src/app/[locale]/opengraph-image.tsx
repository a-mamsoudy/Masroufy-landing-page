import { ImageResponse } from "next/og";
import { getDictionary, isLocale, locales } from "@/i18n";

// The picture shown when a page is shared (WhatsApp, Facebook, LinkedIn, X), made at build time.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Masroufy";
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const C = {
  sage: "#EEF2E3",
  paper: "#FFFFFF",
  ink: "#134E4A",
  ink2: "#242423",
  brand: "#0F766E",
  coin: "#F59E0B",
  over: "#E11D48",
};

/** Downloads one Google font as TrueType (the format the image renderer reads), only the glyphs needed. */
async function googleFont(query: string, text: string) {
  const css = await (
    await fetch(`https://fonts.googleapis.com/css2?${query}&text=${encodeURIComponent(text)}`)
  ).text();
  const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error(`Google font not found: ${query}`);
  return (await fetch(url)).arrayBuffer();
}

// The hero's example week, Tuesday over the limit
const bars = [26, 48, 19, 25, 0, 0, 0];
const LIMIT = 37;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : "en");
  // Arabic letters need shaping the image renderer doesn't do, so the Arabic preview shows the
  // brand name in place of the headline.
  const [before, focus, after, line2, line3] =
    locale === "ar" ? ["", "Masroufy", "", "", ""] : t.hero.title;
  const headline = `${before}${focus}${after}${line2}${line3}`;

  const [serif, sans] = await Promise.all([
    googleFont("family=Fraunces:ital,wght@1,400", headline),
    googleFont("family=Hanken+Grotesk:wght@500", `Masroufy masroufy.tn${t.hero.thisWeek}TND 142`),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: C.paper,
          padding: 28,
          fontFamily: "Hanken",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            background: C.sage,
            borderRadius: 24,
            padding: "56px 64px",
            gap: 56,
            alignItems: "center",
          }}
        >
          {/* Left: logo and headline */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <svg width="64" height="64" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="24" fill={C.brand} />
                <path
                  d="M27 73 V36 L50 59 L73 36 V73"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="50" cy="27" r="8.5" fill={C.coin} />
              </svg>
              <div style={{ fontSize: 36, color: C.ink, fontWeight: 500 }}>Masroufy</div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Fraunces",
                fontStyle: "italic",
                fontSize: locale === "ar" ? 104 : 76,
                lineHeight: 1,
                letterSpacing: "-0.02em",
                color: C.ink,
              }}
            >
              <div style={{ display: "flex" }}>
                {/* The renderer drops a trailing space, so this margin stands in for the one after "Your" */}
                {before ? <div style={{ marginRight: "0.24em" }}>{before.trim()}</div> : null}
                <div style={{ display: "flex", borderBottom: `8px solid ${C.coin}`, paddingBottom: 4 }}>{focus}</div>
                {after}
              </div>
              {line2 ? <div style={{ marginTop: 12 }}>{line2}</div> : null}
              {line3 ? <div style={{ marginTop: 4 }}>{line3}</div> : null}
            </div>

            <div style={{ fontSize: 26, color: C.ink2 }}>masroufy.tn</div>
          </div>

          {/* Right: the week card from the hero */}
          <div
            style={{
              width: 400,
              display: "flex",
              flexDirection: "column",
              gap: 20,
              background: C.paper,
              borderRadius: 20,
              padding: 32,
              color: C.ink,
            }}
          >
            <div style={{ fontSize: 18, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              {locale === "ar" ? "This week" : t.hero.thisWeek}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <div style={{ fontSize: 72, lineHeight: 1 }}>142</div>
              <div style={{ fontSize: 24 }}>TND</div>
            </div>
            <div style={{ display: "flex", height: 12, borderRadius: 999, background: C.sage }}>
              <div style={{ width: "45%", height: 12, borderRadius: 999, background: C.ink }} />
            </div>
            <div style={{ display: "flex", position: "relative", height: 150, alignItems: "flex-end", gap: 10 }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: LIMIT * 2.6,
                  borderTop: `2px dashed ${C.ink2}`,
                }}
              />
              {bars.map((v, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: v ? v * 2.6 : 8,
                    borderRadius: 6,
                    background: v === 0 ? C.sage : v > LIMIT ? C.over : C.ink,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: serif, style: "italic", weight: 400 },
        { name: "Hanken", data: sans, style: "normal", weight: 500 },
      ],
    },
  );
}
