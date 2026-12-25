"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export interface LazyMountProps {
  children: ReactNode;
  /** Status text shown until the interactive approaches the viewport. */
  label: string;
  /** Tailwind min-height class used to reserve space before mounting. */
  minHeightClass?: string;
  /** How far ahead of the viewport to start loading. */
  rootMargin?: string;
}

/**
 * Defers mounting a heavy interactive until it is near the viewport.
 * Once mounted, children stay mounted so their state survives scrolling away.
 */
export function LazyMount({
  children,
  label,
  minHeightClass = "min-h-[24rem]",
  rootMargin = "400px 0px",
}: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      // Fallback for browsers without IntersectionObserver: mount on the next
      // tick rather than synchronously, which keeps the effect free of sync state updates.
      const timer = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  return (
    <div ref={ref}>
      {visible ? (
        children
      ) : (
        <div
          role="status"
          className={`flex ${minHeightClass} items-center justify-center border border-border border-t-2 border-t-primary bg-background p-6 font-mono text-sm text-muted`}
        >
          {label}
        </div>
      )}
    </div>
  );
}
