"use client";

import Link from "next/link";
import { useState } from "react";
import { playLabSound } from "@/lib/lab-sound";

type ConsoleNode = {
  stage: string;
  label: string;
  detail: string;
};

type ConsoleMode = {
  id: string;
  label: string;
  question: string;
  nodes: ConsoleNode[];
  evidence: string;
  href: string;
  linkLabel: string;
};

const modes: ConsoleMode[] = [
  {
    id: "safe-rl",
    label: "Safe reinforcement learning",
    question: "Can an agent act, stay safe, and explain why?",
    nodes: [
      { stage: "Policy", label: "PPO / MAPPO", detail: "Network optimisation policy" },
      { stage: "Shield", label: "CBF + Lyapunov", detail: "Two documented safety tiers" },
      { stage: "Check", label: "Human in the loop", detail: "Operator oversight tier" },
      { stage: "Account", label: "Trust score", detail: "Five documented components" },
    ],
    evidence: "TRUST-RL++ pairs the safety shield with SHAP, counterfactual, and tree explanations.",
    href: "/projects/trust-rl-plus-plus",
    linkLabel: "Read the TRUST-RL++ case study",
  },
  {
    id: "gpu-optimisation",
    label: "GPU optimisation",
    question: "Where does Bayesian optimisation spend its time?",
    nodes: [
      { stage: "Workload", label: "RBF covariance", detail: "Repeated covariance computation" },
      { stage: "Kernel", label: "Tiled 16×16", detail: "Custom CUDA covariance kernel" },
      { stage: "Precision", label: "FP16 path", detail: "Mixed-precision execution" },
      { stage: "Result", label: "3.26× / 2.21×", detail: "Separate documented speed-ups" },
    ],
    evidence: "The 3.26× kernel-level result is against PyTorch; the 2.21× FP16 result is documented on RTX 5080 / Blackwell. The claims are kept separate.",
    href: "/projects/bayesopt-cuda",
    linkLabel: "Read the BayesOpt-CUDA case study",
  },
  {
    id: "self-healing-networks",
    label: "Self-healing networks",
    question: "Can a radio network repair itself before a human has to?",
    nodes: [
      { stage: "Detect", label: "Fault classification", detail: "O-RAN xApp monitoring" },
      { stage: "Simulate", label: "Digital twin", detail: "Response checked before action" },
      { stage: "Heal", label: "E2 interface", detail: "Autonomous recovery action" },
      { stage: "Result", label: "≈11.4 seconds", detail: "Against a 2–3 day manual baseline" },
    ],
    evidence: "ASTRA documents detection, classification, digital-twin simulation, and E2 healing as one end-to-end sequence.",
    href: "/projects/astra",
    linkLabel: "Read the ASTRA case study",
  },
];

export function ResearchConsole() {
  const [activeId, setActiveId] = useState(modes[0].id);
  const active = modes.find((mode) => mode.id === activeId) ?? modes[0];

  return (
    <section aria-labelledby="research-console-heading" className="border-t-2 border-primary pt-6 sm:pt-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-5">
        <h2 id="research-console-heading" className="font-heading text-3xl font-medium tracking-[-0.03em]">
          Three systems, one question
        </h2>
        <p className="text-sm text-muted">Choose a system to inspect its mechanism.</p>
      </div>

      <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-3" role="group" aria-label="Research systems">
        {modes.map((mode) => {
          const selected = mode.id === active.id;
          return (
            <button
              key={mode.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setActiveId(mode.id);
                playLabSound("click");
              }}
              className={`min-h-12 px-4 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary motion-reduce:transition-none ${
                selected
                  ? "bg-primary text-background"
                  : "bg-background text-muted hover:bg-surface hover:text-foreground"
              }`}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      <div key={active.id} className="panel-enter mt-8">
        <p className="max-w-xl font-heading text-2xl font-medium leading-snug tracking-[-0.02em]">{active.question}</p>

        <div className="mt-8">
          <ol aria-label={`${active.label} mechanism`} className="grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
            {active.nodes.map((node, index) => (
              <li
                key={node.label}
                className={`border-t-2 pt-4 ${
                  index === active.nodes.length - 1 ? "border-primary" : "border-border"
                }`}
              >
                <p className="font-mono text-xs font-semibold text-primary">
                  {index + 1} · {node.stage}
                </p>
                <p className={`mt-4 font-heading text-xl font-medium leading-6 ${index === active.nodes.length - 1 ? "text-primary" : ""}`}>{node.label}</p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {node.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-8 border-l-2 border-primary pl-4 leading-7 text-muted">{active.evidence}</p>
        <Link
          href={active.href}
          className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none"
        >
          {active.linkLabel}
        </Link>
      </div>
    </section>
  );
}
