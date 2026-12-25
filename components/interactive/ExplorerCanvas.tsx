"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Background,
  getViewportForBounds,
  MarkerType,
  Position,
  ReactFlow,
  useReactFlow,
  type Edge,
  type Node,
  type Viewport,
} from "@xyflow/react";
import { playLabSound } from "@/lib/lab-sound";
import type { ArchitectureGraph, NodeTone } from "./architecture-graphs";

const TONE_COLORS: Record<NodeTone, string> = {
  primary: "var(--primary)",
  muted: "var(--muted)",
  ivory: "var(--foreground)",
};

type ArchitectureNodeData = {
  label: ReactNode;
};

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

export function ExplorerCanvas({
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
