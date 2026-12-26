/**
 * Site-wide instrument backdrop: faint graph grid with measurement ticks,
 * corner registration marks, and orthogonal (square-wave) trace pulses that
 * travel along grid lines like signals on a PCB. Pure SVG/CSS, no JS.
 * Fixed at z -10 so glass panels (backdrop-filter) sample it while
 * header/footer chrome stays crisp. Frozen by the reduced-motion rule.
 */
const tracePaths = [
  "M980,120 H1180 V300 H1360",
  "M1080,760 H1240 V560 H1420",
  "M860,520 H1040 V360 H1200",
  "M1260,120 V260 H1400",
];

export function InstrumentGridBackground() {
  return (
    <div aria-hidden="true" className="instrument-grid pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg focusable="false" className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 25 }, (_, i) => (
          <line key={"tx" + i} x1={i * 60} y1="0" x2={i * 60} y2={i % 5 === 0 ? 18 : 9} className="instrument-tick" />
        ))}
        {Array.from({ length: 16 }, (_, i) => (
          <line key={"ty" + i} x1="0" y1={i * 60} x2={i % 5 === 0 ? 18 : 9} y2={i * 60} className="instrument-tick" />
        ))}
        <path d="M24,44 V24 H44 M1396,24 H1416 V44 M1416,856 V876 H1396 M44,876 H24 V856" className="instrument-tick" fill="none" />
        {tracePaths.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" className="instrument-track" />
            <path d={d} fill="none" pathLength={100} className="instrument-pulse" style={{ animationDelay: (i * 2.3).toFixed(1) + "s", animationDuration: (11 + i * 2) + "s" }} />
          </g>
        ))}
      </svg>
      <span className="instrument-label left-8 top-3">X 0000</span>
      <span className="instrument-label right-8 top-3">GRID / 60PX</span>
      <span className="instrument-label bottom-3 left-8">Y 0000</span>
      <span className="instrument-label bottom-3 right-8">SCALE 1:1</span>
    </div>
  );
}
