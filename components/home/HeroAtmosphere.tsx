/**
 * Hero-only atmosphere: a faint spiral behind the headline plus a thin
 * oscilloscope strip along the bottom edge. Both are pure CSS/SVG with no
 * JavaScript, and both freeze under the global reduced-motion rule.
 */
export function HeroAtmosphere() {
  return (
    <>
      <svg
        aria-hidden="true"
        focusable="false"
        className="hero-spiral pointer-events-none absolute -right-[22rem] top-1/2 -z-[5] h-[52rem] w-[52rem] -translate-y-1/2 opacity-[0.16] lg:-right-[16rem] lg:opacity-[0.2]"
        viewBox="0 0 600 600"
      >
        <path
          d="M300,300 m0,-270 a270,270 0 1,1 -0.1,0 a230,230 0 1,0 0.1,0 a190,190 0 1,1 -0.1,0 a150,150 0 1,0 0.1,0 a110,110 0 1,1 -0.1,0 a70,70 0 1,0 0.1,0 a30,30 0 1,1 -0.1,0"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-16 w-full"
        viewBox="0 0 1080 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,60 C60,20 120,100 180,60 C240,20 300,100 360,60 C420,20 480,100 540,60 C600,20 660,100 720,60 C780,20 840,100 900,60 C960,20 1020,100 1080,60"
          fill="none"
          stroke="color-mix(in srgb, var(--primary) 30%, transparent)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0,60 C60,20 120,100 180,60 C240,20 300,100 360,60 C420,20 480,100 540,60 C600,20 660,100 720,60 C780,20 840,100 900,60 C960,20 1020,100 1080,60"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2"
          className="scope-trace"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </>
  );
}
