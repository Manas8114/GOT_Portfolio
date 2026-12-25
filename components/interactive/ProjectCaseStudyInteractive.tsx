"use client";

import dynamic from "next/dynamic";
import { LazyMount } from "./LazyMount";

// Client boundary for ssr:false dynamic imports, so React Flow, Recharts,
// and the RL playground load only on case studies that render them, and only
// once the interactive scrolls near the viewport.
const fallbackClass =
  "flex items-center justify-center border border-border border-t-2 border-t-primary bg-background p-6 font-mono text-sm text-muted";

const ArchitectureExplorer = dynamic(
  () =>
    import("./ArchitectureExplorer").then((mod) => mod.ArchitectureExplorer),
  {
    ssr: false,
    loading: () => (
      <div role="status" className={`${fallbackClass} min-h-[30rem]`}>
        Loading architecture explorer…
      </div>
    ),
  },
);

const CudaBenchmarkExplorer = dynamic(
  () =>
    import("./CudaBenchmarkExplorer").then(
      (mod) => mod.CudaBenchmarkExplorer,
    ),
  {
    ssr: false,
    loading: () => (
      <div role="status" className={`${fallbackClass} min-h-[24rem]`}>
        Loading CUDA benchmark explorer…
      </div>
    ),
  },
);

const RlPlayground = dynamic(
  () => import("./RlPlayground").then((mod) => mod.RlPlayground),
  {
    ssr: false,
    loading: () => (
      <div role="status" className={`${fallbackClass} min-h-[36rem]`}>
        Loading reinforcement-learning playground…
      </div>
    ),
  },
);

const HealingTimeline = dynamic(
  () => import("./HealingTimeline").then((mod) => mod.HealingTimeline),
  {
    ssr: false,
    loading: () => (
      <div role="status" className={`${fallbackClass} min-h-[24rem]`}>
        Loading self-healing timeline…
      </div>
    ),
  },
);

export function ProjectCaseStudyInteractive({
  slug,
  variant = "explorer",
}: {
  slug: string;
  variant?: "explorer" | "rl-playground" | "healing-timeline";
}) {
  if (variant === "rl-playground") {
    return slug === "trust-rl-plus-plus" ? (
      <LazyMount
        label="Loading reinforcement-learning playground…"
        minHeightClass="min-h-[36rem]"
      >
        <RlPlayground />
      </LazyMount>
    ) : null;
  }

  if (variant === "healing-timeline") {
    return slug === "astra" ? (
      <LazyMount
        label="Loading self-healing timeline…"
        minHeightClass="min-h-[24rem]"
      >
        <HealingTimeline />
      </LazyMount>
    ) : null;
  }

  if (slug === "bayesopt-cuda") {
    return (
      <LazyMount
        label="Loading CUDA benchmark explorer…"
        minHeightClass="min-h-[24rem]"
      >
        <CudaBenchmarkExplorer />
      </LazyMount>
    );
  }

  if (
    slug === "trust-rl-plus-plus" ||
    slug === "astra" ||
    slug === "causalml-prod"
  ) {
    return (
      <LazyMount
        label="Loading architecture explorer…"
        minHeightClass="min-h-[30rem]"
      >
        <ArchitectureExplorer slug={slug} />
      </LazyMount>
    );
  }

  return null;
}
