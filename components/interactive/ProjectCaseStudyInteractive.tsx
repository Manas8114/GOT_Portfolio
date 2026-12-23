"use client";

import dynamic from "next/dynamic";

// Client boundary for ssr:false dynamic imports, so React Flow, Recharts,
// and the RL playground load only on case studies that render them.
const ArchitectureExplorer = dynamic(
  () =>
    import("./ArchitectureExplorer").then((mod) => mod.ArchitectureExplorer),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="flex min-h-[30rem] items-center justify-center rounded-3xl border border-border bg-surface p-6 text-sm text-muted"
      >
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
      <div
        role="status"
        className="flex min-h-[24rem] items-center justify-center rounded-2xl border border-border bg-surface p-6 text-sm text-muted"
      >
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
      <div
        role="status"
        className="flex min-h-[36rem] items-center justify-center rounded-2xl border border-border bg-surface p-6 text-sm text-muted"
      >
        Loading reinforcement-learning playground…
      </div>
    ),
  },
);

export function ProjectCaseStudyInteractive({
  slug,
  variant = "explorer",
}: {
  slug: string;
  variant?: "explorer" | "rl-playground";
}) {
  if (variant === "rl-playground") {
    return slug === "trust-rl-plus-plus" ? <RlPlayground /> : null;
  }

  if (slug === "bayesopt-cuda") {
    return <CudaBenchmarkExplorer />;
  }

  if (
    slug === "trust-rl-plus-plus" ||
    slug === "astra" ||
    slug === "causalml-prod"
  ) {
    return <ArchitectureExplorer slug={slug} />;
  }

  return null;
}
