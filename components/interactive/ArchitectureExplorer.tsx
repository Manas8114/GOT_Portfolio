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
import { playLabSound } from "@/lib/lab-sound";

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

type NodeTone = "primary" | "muted" | "ivory";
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

const TONE_COLORS: Record<NodeTone, string> = {
  primary: "var(--primary)",
  muted: "var(--muted)",
  ivory: "var(--foreground)",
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
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [tracing, setTracing] = useState(false);
  const activeIndexRef = useRef<number | null>(null);

  useEffect(() => {
    if (!tracing) return;
    const timer = window.setInterval(() => {
      const prev = activeIndexRef.current;
      if (prev === null) {
        activeIndexRef.current = 0;
        setActiveIndex(0);
        playLabSound("click");
        return;
      }
      if (prev >= graph.nodes.length - 1) {
        setTracing(false);
        playLabSound("chime");
        return;
      }
      activeIndexRef.current = prev + 1;
      setActiveIndex(prev + 1);
      playLabSound("click");
    }, reducedMotion ? 900 : 1100);
    return () => window.clearInterval(timer);
  }, [tracing, graph.nodes.length, reducedMotion]);

  const activeNodeId = activeIndex === null ? null : graph.nodes[activeIndex]?.id ?? null;
  const activeNode = activeIndex === null ? null : graph.nodes[activeIndex] ?? null;

  const startTrace = () => {
    if (tracing) {
      setTracing(false);
      return;
    }
    playLabSound("click");
    activeIndexRef.current = 0;
    setActiveIndex(0);
    setTracing(true);
  };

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
              <div className="font-mono text-[11px] font-semibold text-primary">
                {index + 1} · {node.kind}
              </div>
              <div className="mt-2 text-base leading-snug font-medium text-foreground">
                {architecture[index]}
              </div>
              <div className="mt-2 text-xs leading-relaxed text-muted">
                {node.detail}
              </div>
            </div>
          ),
        },
        style: {
          width: 264,
          padding: "16px",
          borderRadius: 0,
          border: activeIndex === index ? "1px solid var(--primary)" : "1px solid var(--border)",
          borderLeft: `3px solid ${activeIndex === index ? "var(--primary)" : TONE_COLORS[node.tone]}`,
          background: activeIndex === index ? "var(--surface-raised)" : "var(--surface)",
          color: "var(--foreground)",
          opacity: activeIndex === null || activeIndex === index ? 1 : 0.62,
          boxShadow: activeIndex === index ? "0 0 0 1px color-mix(in srgb, var(--primary) 40%, transparent)" : "none",
          transition: "opacity 180ms ease, border-color 180ms ease, background-color 180ms ease",
        },
      })),
    [architecture, graph, activeIndex],
  );

  const edges = useMemo<Edge[]>(
    () =>
      graph.edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        target: edge.target,
        label: edge.label,
        type: "smoothstep",
        animated: !reducedMotion && activeNodeId !== null && (edge.source === activeNodeId || edge.target === activeNodeId),
        selectable: false,
        focusable: false,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color:
            edge.relation === "support"
              ? "var(--muted)"
              : "var(--primary)",
        },
        style: {
          stroke:
            edge.relation === "support"
              ? "var(--muted)"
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
        labelBgBorderRadius: 0,
      })),
    [graph, activeNodeId, reducedMotion],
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
    "inline-flex min-h-11 items-center justify-center rounded-none border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none";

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
        <button
          type="button"
          aria-pressed={tracing}
          className={`${buttonClassName} ${tracing ? "border-primary bg-primary text-background hover:text-background" : "border-primary text-primary"}`}
          onClick={startTrace}
        >
          {tracing ? "Pause trace" : "Run trace"}
        </button>
        {activeIndex !== null ? (
          <button
            type="button"
            className={buttonClassName}
            onClick={() => {
              setTracing(false);
              activeIndexRef.current = null;
              setActiveIndex(null);
            }}
          >
            Clear trace
          </button>
        ) : null}
      </div>

      {activeNode && activeIndex !== null ? (
        <p
          aria-live="polite"
          className="mb-3 border-l-2 border-primary bg-surface px-4 py-3 text-sm text-foreground"
        >
          <span className="font-mono text-xs font-semibold text-primary">
            STEP {activeIndex + 1}/{graph.nodes.length} · {activeNode.kind.toUpperCase()}
          </span>
          <span className="mt-1 block font-medium">{architecture[activeIndex]}</span>
          <span className="mt-0.5 block text-muted">{activeNode.detail}</span>
        </p>
      ) : null}

      <div
        ref={containerRef}
        className="relative h-[30rem] overflow-hidden rounded-none border border-border bg-background [touch-action:pan-y] sm:h-[34rem]"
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
      className="border-t-2 border-primary pt-8"
    >
      <h3 id={headingId} className="font-heading text-3xl font-medium tracking-[-0.025em] text-foreground">
        {project.title} component diagram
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
          <h4 className="text-sm font-semibold text-primary">
            Components in order
          </h4>
          <ol className="mt-4 border-t border-border text-sm text-muted">
            {graph.nodes.map((node, index) => (
              <li key={node.id} className="border-b border-border py-4">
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
          <h4 className="text-sm font-semibold text-primary">
            Relationships
          </h4>
          <ol className="mt-4 border-t border-border text-sm text-muted">
            {graph.edges.map((edge) => (
              <li key={edge.id} className="border-b border-border py-4">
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
