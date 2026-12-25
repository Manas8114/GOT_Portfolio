import { ImageResponse } from "next/og";

// Non-convention route (not app/opengraph-image.tsx) so Next.js does not
// re-attach this image to the root not-found segment. Referenced explicitly
// via socialImage / socialImageFor in lib/site.ts.
const size = { width: 1200, height: 630 };

const BACKGROUND = "#101114";
const FOREGROUND = "#ECE7DC";
const MUTED = "#ABA69C";
const ACCENT = "#D6A84B";

function cleanParam(value: string | null, maxLength: number): string {
  if (!value) return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = cleanParam(searchParams.get("title"), 64);
  const subtitle = cleanParam(searchParams.get("subtitle"), 150);
  const kicker = cleanParam(searchParams.get("kicker"), 40).toUpperCase();
  const titleFontSize = title.length > 34 ? 56 : title.length > 18 ? 72 : 92;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: BACKGROUND,
          color: FOREGROUND,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: ACCENT,
            fontSize: 24,
            letterSpacing: 4,
          }}
        >
          <span>{kicker || "RESEARCH LAB"}</span>
          <span>DUBLIN / UCD</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: titleFontSize, fontWeight: 700, lineHeight: 1.05 }}>
            {title || "Manas Sharma"}
          </div>
          <div style={{ fontSize: title ? 30 : 34, color: MUTED, lineHeight: 1.3 }}>
            {subtitle || "MSc Data and Computational Science at UCD"}
          </div>
          {title ? null : (
            <div style={{ display: "flex", gap: 16, fontSize: 24, color: MUTED }}>
              <span>Reinforcement Learning</span>
              <span>·</span>
              <span>Bayesian Optimisation</span>
              <span>·</span>
              <span>Causal ML</span>
              <span>·</span>
              <span>Deployed AI</span>
            </div>
          )}
        </div>
        <div style={{ height: 6, background: ACCENT }} />
      </div>
    ),
    size,
  );
}
