/**
 * Hero-only accent: a thin oscilloscope strip along the bottom edge, plus
 * the desktop-only WebGL drift field. Pure CSS/SVG here; the WebGL canvas
 * mounts only on laptop-class pointers (see HeroWebGLField). Both freeze
 * or stay absent under the global reduced-motion rule.
 */
import { HeroWebGLField } from "@/components/home/HeroWebGLField";

const wave = "M0,60 C60,20 120,100 180,60 C240,20 300,100 360,60 C420,20 480,100 540,60 C600,20 660,100 720,60 C780,20 840,100 900,60 C960,20 1020,100 1080,60";

export function HeroAtmosphere() {
  return (
    <>
      <HeroWebGLField />
      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-x-0 bottom-0 -z-[5] h-16 w-full" viewBox="0 0 1080 120" preserveAspectRatio="none">
        <path d={wave} fill="none" stroke="color-mix(in srgb, var(--primary) 30%, transparent)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d={wave} fill="none" stroke="var(--primary)" strokeWidth="2" className="scope-trace" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}
