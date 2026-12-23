import { ImageResponse } from "next/og";

// Non-convention route (not app/opengraph-image.tsx) so Next.js does not
// re-attach this image to the root not-found segment. Referenced explicitly
// via socialImage in lib/site.ts.
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#08090D", color: "#F4F6FF", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#55D6E8", fontSize: 24, letterSpacing: 4 }}>
          <span>RESEARCH LAB</span>
          <span>DUBLIN / UCD</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1 }}>Manas Sharma</div>
          <div style={{ fontSize: 34, color: "#C7CCDD" }}>MSc Data and Computational Science at UCD</div>
          <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#A78BFA" }}>
            <span>Reinforcement Learning</span><span>·</span><span>Bayesian Optimisation</span><span>·</span><span>Causal ML</span><span>·</span><span>Deployed AI</span>
          </div>
        </div>
        <div style={{ height: 6, background: "linear-gradient(90deg, #6C8CFF, #A78BFA, #55D6E8)" }} />
      </div>
    ),
    size,
  );
}
