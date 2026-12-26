"use client";

import { useEffect, useRef } from "react";

/** Fixed right-edge scroll ruler (desktop only): ticks + live % readout.
 *  Progress via a passive rAF-throttled listener; aria-hidden decoration. */
export function ScrollRuler() {
  const fillRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (fillRef.current) fillRef.current.style.transform = "scaleY(" + p + ")";
      if (labelRef.current) labelRef.current.textContent = String(Math.round(p * 100)).padStart(3, "0") + "%";
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      <div className="relative h-56 w-px bg-[var(--border)]">
        <div ref={fillRef} className="absolute inset-0 origin-top [background-color:var(--primary)]" style={{ transform: "scaleY(0)" }} />
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className="absolute -left-1 h-px w-2.5 bg-[var(--border)]" style={{ top: (i * 10) + "%" }} />
        ))}
      </div>
      <span ref={labelRef} className="absolute -left-9 top-1/2 -translate-y-1/2 font-mono text-[10px] tracking-widest text-muted">000%</span>
    </div>
  );
}
