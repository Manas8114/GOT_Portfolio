"use client";

import { useEffect } from "react";

/**
 * Updates CSS custom properties for subtle pointer parallax on the neural brain
 * backdrop and a soft radial spotlight over ruled-paper sections.
 * Automatically disabled on touch devices and when reduced motion is preferred.
 */
export function LabAtmosphere() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    const root = document.documentElement;
    let frame = 0;
    let clientX = window.innerWidth / 2;
    let clientY = window.innerHeight / 3;

    const commit = () => {
      frame = 0;
      const nx = clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = clientY / Math.max(window.innerHeight, 1) - 0.5;
      root.style.setProperty("--mx", `${clientX.toFixed(0)}px`);
      root.style.setProperty("--my", `${clientY.toFixed(0)}px`);
      root.style.setProperty("--px", `${(nx * -18).toFixed(1)}px`);
      root.style.setProperty("--py", `${(ny * -14).toFixed(1)}px`);
    };

    const onMove = (event: PointerEvent) => {
      clientX = event.clientX;
      clientY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(commit);
    };

    const onMotionChange = () => {
      if (reducedMotion.matches) {
        root.style.removeProperty("--px");
        root.style.removeProperty("--py");
        window.removeEventListener("pointermove", onMove);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      reducedMotion.removeEventListener("change", onMotionChange);
      root.style.removeProperty("--px");
      root.style.removeProperty("--py");
    };
  }, []);

  return null;
}