import { describe, expect, it } from "vitest";
import { constellationNodesFor, projectsForNode, publicationsForNode } from "./constellation";

describe("constellation data", () => {
  it("returns nodes for both variants", () => {
    expect(constellationNodesFor("research").length).toBeGreaterThan(0);
    expect(constellationNodesFor("technology").length).toBeGreaterThan(0);
  });

  it("every node resolves to real projects or publications", () => {
    for (const variant of ["research", "technology"] as const) {
      for (const node of constellationNodesFor(variant)) {
        const projects = projectsForNode(node);
        const pubs = publicationsForNode(node);
        expect(projects.length).toBe(node.projectSlugs.length);
        expect(pubs.length).toBe(node.publicationSlugs.length);
      }
    }
  });
});
