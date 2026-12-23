"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Background,
  getViewportForBounds,
  MarkerType,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
  type Viewport,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { featuredProjects } from "@/lib/content/projects";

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

export interface ArchitectureExplorerProps {
  /** Featured-project slug, for example "trust-rl-plus-plus". */
  slug: string;
}

type NodeTone = "primary" | "secondary" | "cyan";
type RelationKind = "sequence" | "support";

interface GraphNodeSpec {
  id: string;
  kind: string;
  detail: string;
  x: number;
  y: number;
  tone: NodeTone;
  targetPosition?: Position;
}

interface GraphEdgeSpec {
  id: string;
  source: string;
  target: string;
  label: string;
  relation: RelationKind;
}

interface ArchitectureGraph {
  summary: string;
  nodes: GraphNodeSpec[];
  edges: GraphEdgeSpec[];
}

const GRAPHS: Record<SupportedArchitectureSlug, ArchitectureGraph> = {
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
        tone: "cyan",
      },
      {
        id: "lyapunov",
        kind: "Safety tier 2",
        detail: "Second tier of the documented three-tier safety shield.",
        x: 0,
        y: 244,
        tone: "cyan",
      },
      {
        id: "human-in-the-loop",
        kind: "Safety tier 3",
        detail: "Third tier of the documented three-tier safety shield.",
        x: 0,
        y: 366,
        tone: "cyan",
      },
      {
        id: "explanation-trust",
        kind: "Explanation layer",
        detail:
          "SHAP, counterfactual, and tree explanations with a five-component trust score.",
        x: 0,
        y: 488,
        tone: "secondary",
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
        tone: "cyan",
      },
      {
        id: "digital-twin",
        kind: "Simulation",
        detail: "Simulates the response before healing.",
        x: 0,
        y: 244,
        tone: "secondary",
      },
      {
        id: "e2-healing",
        kind: "Healing interface",
        detail: "Healing is carried out through the E2 interface.",
        x: 0,
        y: 366,
        tone: "cyan",
      },
      {
        id: "pipeline",
        kind: "Deployment",
        detail: "Kubernetes-deployed CI/CD pipeline.",
        x: 336,
        y: 0,
        tone: "secondary",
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
        tone: "cyan",
      },
      {
        id: "refutation",
        kind: "Workflow step",
        detail: "Refutation checks for causal estimates.",
        x: 0,
        y: 244,
        tone: "secondary",
      },
      {
        id: "sensitivity",
        kind: "Workflow step",
        detail: "Sensitivity analysis for production decisions.",
        x: 0,
        y: 366,
        tone: "cyan",
      },
      {
        id: "fastapi",
        kind: "Service",
        detail: "Service layer documented for the production platform.",
        x: 336,
        y: 0,
        tone: "secondary",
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

const TONE_COLORS: Record<NodeTone, string> = {
  primary: "var(--primary)",
  secondary: "var(--secondary)",
  cyan: "var(--cyan)",
};

type ArchitectureNodeData = {
  label: ReactNode;
};

function isSupportedSlug(slug: string): slug is SupportedArchitectureSlug {
  return slug in GRAPHS;
}

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reducedMotion;
}

function ExplorerCanvas({
  graph,
  title,
  architecture,
}: {
  graph: ArchitectureGraph;
  title: string;
  architecture: string[];
}) {
  const reducedMotion = usePrefersReducedMotion();
  const { getNodesBounds, getViewport, setViewport } = useReactFlow();
  const duration = reducedMotion ? 0 : 200;
  const containerRef = useRef<HTMLDivElement>(null);
  // Latest intended viewport. Toolbar actions derive from this target, not
  // from a possibly intermediate animated viewport, so rapid sequences
  // compose atomically and a newer action supersedes an older animation.
  const targetRef = useRef<Viewport | null>(null);

  const nodes = useMemo<Node<ArchitectureNodeData>[]>(
    () =>
      graph.nodes.map((node, index) => ({
        id: node.id,
        position: { x: node.x, y: node.y },
        sourcePosition: Position.Bottom,
        targetPosition: node.targetPosition ?? Position.Top,
        draggable: false,
        selectable: false,
        focusable: false,
        data: {
          label: (
            <div className="text-left">
              <div className="font-mono text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">
                {index + 1} · {node.kind}
              </div>
              <div className="mt-1 text-sm leading-snug font-semibold text-foreground">
                {architecture[index]}
              </div>
              <div className="mt-1 text-xs leading-snug text-muted">
                {node.detail}
              </div>
            </div>
          ),
        },
        style: {
          width: 252,
          padding: "12px 14px",
          borderRadius: 16,
          border: `1px solid var(--border)`,
          borderLeft: `6px solid ${TONE_COLORS[node.tone]}`,
          background: "var(--surface-raised)",
          color: "var(--foreground)",
          boxShadow: "0 12px 32px rgb(0 0 0 / 0.22)",
        },
      })),
    [architecture, graph],
  );

  const edges = useMemo<Edge[]>(
    () =>
      graph.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        type: "smoothstep",
        animated: false,
        selectable: false,
        focusable: false,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color:
            edge.relation === "support"
              ? "var(--secondary)"
              : "var(--primary)",
        },
        style: {
          stroke:
            edge.relation === "support"
              ? "var(--secondary)"
              : "var(--primary)",
          strokeWidth: 1.8,
          strokeDasharray: edge.relation === "support" ? "6 5" : undefined,
        },
        labelStyle: {
          fill: "var(--muted)",
          fontSize: 11,
          fontWeight: 600,
        },
        labelBgStyle: { fill: "var(--surface)" },
        labelBgPadding: [6, 3] as [number, number],
        labelBgBorderRadius: 6,
      })),
    [graph],
  );

  const applyViewport = (next: Viewport) => {
    targetRef.current = next;
    void setViewport(next, { duration });
  };

  const currentTarget = () => targetRef.current ?? getViewport();

  const zoom = (factor: number) => {
    const target = currentTarget();
    const nextZoom = Math.min(1.6, Math.max(0.35, target.zoom * factor));
    const scale = nextZoom / target.zoom;
    const centreX = (containerRef.current?.clientWidth ?? 0) / 2;
    const centreY = (containerRef.current?.clientHeight ?? 0) / 2;
    applyViewport({
      x: centreX - (centreX - target.x) * scale,
      y: centreY - (centreY - target.y) * scale,
      zoom: nextZoom,
    });
  };

  const pan = (dx: number, dy: number) => {
    const target = currentTarget();
    applyViewport({ ...target, x: target.x + dx, y: target.y + dy });
  };

  const fit = () => {
    const container = containerRef.current;
    if (!container) return;
    applyViewport(
      getViewportForBounds(
        getNodesBounds(nodes),
        container.clientWidth,
        container.clientHeight,
        0.35,
        1,
        0.16,
      ),
    );
  };

  const buttonClassName =
    "inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";

  return (
    <div>
      <div
        role="toolbar"
        aria-label={`${title} architecture diagram controls`}
        className="mb-3 flex flex-wrap gap-2"
      >
        <button
          type="button"
          className={buttonClassName}
          onClick={() => zoom(1.2)}
        >
          Zoom in
        </button>
        <button
          type="button"
          className={buttonClassName}
          onClick={() => zoom(1 / 1.2)}
        >
          Zoom out
        </button>
        <button
          type="button"
          className={buttonClassName}
          onClick={() => pan(64, 0)}
        >
          Pan left
        </button>
        <button
          type="button"
          className={buttonClassName}
          onClick={() => pan(-64, 0)}
        >
          Pan right
        </button>
        <button
          type="button"
          className={buttonClassName}
          onClick={() => pan(0, 64)}
        >
          Pan up
        </button>
        <button
          type="button"
          className={buttonClassName}
          onClick={() => pan(0, -64)}
        >
          Pan down
        </button>
        <button
          type="button"
          className={buttonClassName}
          onClick={fit}
        >
          Fit / reset view
        </button>
      </div>

      <div
        ref={containerRef}
        className="relative h-[30rem] overflow-hidden rounded-2xl border border-border bg-background [touch-action:pan-y] sm:h-[34rem]"
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          fitViewOptions={{ padding: 0.16, maxZoom: 1 }}
          minZoom={0.35}
          maxZoom={1.6}
          nodesDraggable={false}
          nodesConnectable={false}
          nodesFocusable={false}
          edgesFocusable={false}
          elementsSelectable={false}
          panOnDrag={false}
          panOnScroll={false}
          zoomOnScroll={false}
          zoomOnDoubleClick={false}
          preventScrolling={false}
          aria-label={`${title} architecture diagram`}
        >
          <Background color="var(--border)" gap={24} size={1} />
        </ReactFlow>
      </div>
    </div>
  );
}

export function ArchitectureExplorer({ slug }: ArchitectureExplorerProps) {
  const headingId = useId().replace(/:/g, "");
  const descriptionId = `${headingId}-description`;

  if (!isSupportedSlug(slug)) return null;

  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) return null;

  const graph = GRAPHS[slug];
  // Node titles come from the documented architecture labels, matched by
  // graph order. Fail closed rather than assign a wrong label on drift.
  if (graph.nodes.length !== project.architecture.length) return null;
  const nodeTitles = new Map(
    graph.nodes.map((node, index) => [node.id, project.architecture[index]]),
  );

  return (
    <section
      aria-labelledby={headingId}
      aria-describedby={descriptionId}
      className="rounded-3xl border border-border bg-surface p-4 sm:p-6"
    >
      <h3 id={headingId} className="text-xl text-foreground">
        {project.title} architecture explorer
      </h3>
      <p id={descriptionId} className="mt-2 max-w-3xl text-sm text-muted">
        {graph.summary} Use the toolbar buttons to pan, zoom, or reset the
        diagram. Solid arrows show a documented sequence; dashed arrows group
        a documented deployment, service, or editor component with the system
        without claiming a runtime sequence. Node numbers and kind labels
        identify each component without relying on colour alone.
      </p>

      <div className="mt-5">
        <ReactFlowProvider>
          <ExplorerCanvas
            graph={graph}
            title={project.title}
            architecture={project.architecture}
          />
        </ReactFlowProvider>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold tracking-wide text-foreground uppercase">
            Components in order
          </h4>
          <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm text-muted">
            {graph.nodes.map((node, index) => (
              <li key={node.id}>
                <span className="font-semibold text-foreground">
                  {project.architecture[index]}
                </span>{" "}
                <span className="font-mono text-xs tracking-wide uppercase">
                  ({node.kind})
                </span>
                <span className="block">{node.detail}</span>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wide text-foreground uppercase">
            Relationships
          </h4>
          <ol className="mt-3 list-decimal space-y-3 pl-5 text-sm text-muted">
            {graph.edges.map((edge) => (
              <li key={edge.id}>
                <span className="font-semibold text-foreground">
                  {nodeTitles.get(edge.source)}
                </span>{" "}
                {edge.label}{" "}
                <span className="font-semibold text-foreground">
                  {nodeTitles.get(edge.target)}
                </span>{" "}
                <span className="font-mono text-xs tracking-wide uppercase">
                  ({edge.relation === "support" ? "dashed grouping" : "sequence"})
                </span>
                .
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default ArchitectureExplorer;
