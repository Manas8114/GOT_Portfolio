"use client";

import { useId } from "react";
import { ReactFlowProvider } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { featuredProjects } from "@/lib/content/projects";
import { ExplorerCanvas } from "./ExplorerCanvas";
import { GRAPHS, isSupportedSlug, type SupportedArchitectureSlug } from "./architecture-graphs";

export type { SupportedArchitectureSlug };

export interface ArchitectureExplorerProps {
  /** Featured-project slug, for example "trust-rl-plus-plus". */
  slug: string;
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
