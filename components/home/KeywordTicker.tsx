"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

const keywords = [
  "Safe reinforcement learning",
  "CBF + Lyapunov shields",
  "SHAP explanations",
  "CUDA Bayesian optimisation",
  "O-RAN self-healing networks",
  "Causal inference",
  "Multi-agent systems",
  "Provider data validation",
  "NLP pipelines",
  "GPU-accelerated systems",
];

/** Slow keyword marquee under the hero. Pausable (WCAG 2.2.2); the global
 *  reduced-motion rule also freezes it. The duplicate copy is aria-hidden. */
export function KeywordTicker() {
  const [paused, setPaused] = useState(false);
  const list = (hidden: boolean) => (
    <span aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {keywords.map((word) => (
        <span key={word} className="flex items-center whitespace-nowrap">
          <span className="px-5 font-mono text-xs uppercase tracking-[0.18em] text-muted">{word}</span>
          <span aria-hidden="true" className="h-1.5 w-1.5 [background-color:var(--primary)]" />
        </span>
      ))}
    </span>
  );
  return (
    <div className="relative flex items-stretch border-y [border-color:var(--border)]">
      <div className="relative flex-1 overflow-hidden py-3" aria-label={"Research keywords: " + keywords.join(", ")}>
        <div className={"ticker-track flex w-max" + (paused ? " ticker-paused" : "")}>
          {list(false)}
          {list(true)}
        </div>
      </div>
      <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play keyword ticker" : "Pause keyword ticker"} className="press-dip inline-flex min-h-11 shrink-0 items-center gap-2 border-l px-4 font-mono text-xs uppercase tracking-widest [border-color:var(--border)] hover:[color:var(--primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] [outline-color:var(--primary)]">
        {paused ? <Play aria-hidden="true" className="h-3.5 w-3.5" /> : <Pause aria-hidden="true" className="h-3.5 w-3.5" />}
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
