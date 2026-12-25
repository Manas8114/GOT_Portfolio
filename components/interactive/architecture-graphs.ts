import { Position } from "@xyflow/react";

/**
 * Graph provenance: lib/content/projects.ts has architecture string arrays,
 * not explicit node/edge data. The small local graphs below therefore use
 * only the documented architecture elements and problem/approach statements
 * for TRUST-RL++, ASTRA, and CausalML-Prod, as also described in
 * docs/superpowers/specs/2026-12-23-research-portfolio-design.md.
 * Solid edges follow a documented sequence. Dashed edges group a documented
 * deployment, service, or editor component with the system and do not claim
 * a runtime sequence. No metrics or additional components are introduced.
 */

export type SupportedArchitectureSlug =
  | "trust-rl-plus-plus"
  | "astra"
  | "causalml-prod";

export type NodeTone = "primary" | "muted" | "ivory";
export type RelationKind = "sequence" | "support";

export interface GraphNodeSpec {
  id: string;
  kind: string;
  detail: string;
  x: number;
  y: number;
  tone: NodeTone;
  targetPosition?: Position;
}

export interface GraphEdgeSpec {
  id: string;
  source: string;
  target: string;
  label: string;
  relation: RelationKind;
}

export interface ArchitectureGraph {
  summary: string;
  nodes: GraphNodeSpec[];
  edges: GraphEdgeSpec[];
}

export const GRAPHS: Record<SupportedArchitectureSlug, ArchitectureGraph> = {
  "trust-rl-plus-plus": {
    summary:
      "PPO/MAPPO policies are wrapped in a three-tier safety shield and paired with explanations and a five-component trust score.",
    nodes: [
      {
        id: "policy",
        kind: "Policy layer",
        detail: "Policies for safe, explainable 6G network optimisation.",
        x: 0,
        y: 0,
        tone: "primary",
      },
      {
        id: "cbf",
        kind: "Safety tier 1",
        detail: "First tier of the documented three-tier safety shield.",
        x: 0,
        y: 122,
        tone: "ivory",
      },
      {
        id: "lyapunov",
        kind: "Safety tier 2",
        detail: "Second tier of the documented three-tier safety shield.",
        x: 0,
        y: 244,
        tone: "ivory",
      },
      {
        id: "human-in-the-loop",
        kind: "Safety tier 3",
        detail: "Third tier of the documented three-tier safety shield.",
        x: 0,
        y: 366,
        tone: "ivory",
      },
      {
        id: "explanation-trust",
        kind: "Explanation layer",
        detail:
          "SHAP, counterfactual, and tree explanations with a five-component trust score.",
        x: 0,
        y: 488,
        tone: "muted",
      },
    ],
    edges: [
      {
        id: "policy-cbf",
        source: "policy",
        target: "cbf",
        label: "is wrapped by",
        relation: "sequence",
      },
      {
        id: "cbf-lyapunov",
        source: "cbf",
        target: "lyapunov",
        label: "then",
        relation: "sequence",
      },
      {
        id: "lyapunov-human",
        source: "lyapunov",
        target: "human-in-the-loop",
        label: "then",
        relation: "sequence",
      },
      {
        id: "human-explanation",
        source: "human-in-the-loop",
        target: "explanation-trust",
        label: "documented next layer",
        relation: "sequence",
      },
    ],
  },
  astra: {
    summary:
      "ASTRA detects and classifies faults, simulates the response in a digital twin, then heals through the E2 interface.",
    nodes: [
      {
        id: "xapp",
        kind: "O-RAN system",
        detail:
          "Autonomous 5G RAN self-healing; Elastic Weight Consolidation counters forgetting.",
        x: 0,
        y: 0,
        tone: "primary",
        targetPosition: Position.Right,
      },
      {
        id: "detection",
        kind: "Detection",
        detail: "Detects and classifies RAN faults.",
        x: 0,
        y: 122,
        tone: "ivory",
      },
      {
        id: "digital-twin",
        kind: "Simulation",
        detail: "Simulates the response before healing.",
        x: 0,
        y: 244,
        tone: "muted",
      },
      {
        id: "e2-healing",
        kind: "Healing interface",
        detail: "Healing is carried out through the E2 interface.",
        x: 0,
        y: 366,
        tone: "ivory",
      },
      {
        id: "pipeline",
        kind: "Deployment",
        detail: "Kubernetes-deployed CI/CD pipeline.",
        x: 336,
        y: 0,
        tone: "muted",
      },
    ],
    edges: [
      {
        id: "xapp-detection",
        source: "xapp",
        target: "detection",
        label: "documented sequence",
        relation: "sequence",
      },
      {
        id: "detection-twin",
        source: "detection",
        target: "digital-twin",
        label: "simulates response",
        relation: "sequence",
      },
      {
        id: "twin-e2",
        source: "digital-twin",
        target: "e2-healing",
        label: "then heals through",
        relation: "sequence",
      },
      {
        id: "pipeline-xapp",
        source: "pipeline",
        target: "xapp",
        label: "deploys",
        relation: "support",
      },
    ],
  },
  "causalml-prod": {
    summary:
      "The platform covers identification, ATE/IPW/DML estimation, refutation tests, and E-value sensitivity analysis behind a FastAPI service with a Streamlit DAG editor.",
    nodes: [
      {
        id: "identification",
        kind: "Workflow step",
        detail: "Identification step in the documented causal workflow.",
        x: 0,
        y: 0,
        tone: "primary",
        targetPosition: Position.Right,
      },
      {
        id: "estimation",
        kind: "Workflow step",
        detail: "Documented estimation methods for causal effects.",
        x: 0,
        y: 122,
        tone: "ivory",
      },
      {
        id: "refutation",
        kind: "Workflow step",
        detail: "Refutation checks for causal estimates.",
        x: 0,
        y: 244,
        tone: "muted",
      },
      {
        id: "sensitivity",
        kind: "Workflow step",
        detail: "Sensitivity analysis for production decisions.",
        x: 0,
        y: 366,
        tone: "ivory",
      },
      {
        id: "fastapi",
        kind: "Service",
        detail: "Service layer documented for the production platform.",
        x: 336,
        y: 0,
        tone: "muted",
      },
      {
        id: "streamlit",
        kind: "Editor",
        detail: "DAG editor documented with the platform.",
        x: 336,
        y: 122,
        tone: "primary",
      },
    ],
    edges: [
      {
        id: "identification-estimation",
        source: "identification",
        target: "estimation",
        label: "then estimates",
        relation: "sequence",
      },
      {
        id: "estimation-refutation",
        source: "estimation",
        target: "refutation",
        label: "then refutation tests",
        relation: "sequence",
      },
      {
        id: "refutation-sensitivity",
        source: "refutation",
        target: "sensitivity",
        label: "then sensitivity analysis",
        relation: "sequence",
      },
      {
        id: "fastapi-identification",
        source: "fastapi",
        target: "identification",
        label: "documented service layer for",
        relation: "support",
      },
      {
        id: "streamlit-identification",
        source: "streamlit",
        target: "identification",
        label: "documented editor layer for",
        relation: "support",
      },
    ],
  },
};

export function isSupportedSlug(slug: string): slug is SupportedArchitectureSlug {
  return slug in GRAPHS;
}
