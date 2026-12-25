import { describe, expect, it } from "vitest";
import { notes, noteReadingMinutes, formatNoteDate } from "./notes";
import { featuredProjects, archiveProjects } from "./projects";
import { publications, presentationLabels, publicationStatusLabels, PresentationType, PublicationStatus } from "./publications";

const allSlugs = [
  ...featuredProjects.map((p) => p.slug),
  ...archiveProjects.map((p) => p.slug),
  ...publications.map((p) => p.slug),
  ...notes.map((n) => n.slug),
];

describe("content integrity", () => {
  it("has no duplicate slugs", () => {
    expect(new Set(allSlugs).size).toBe(allSlugs.length);
  });

  it("keeps the documented counts", () => {
    expect(featuredProjects).toHaveLength(6);
    expect(archiveProjects).toHaveLength(8);
    expect(publications).toHaveLength(3);
    expect(notes.length).toBeGreaterThanOrEqual(3);
  });

  it("every note links to a real featured project", () => {
    const slugs = new Set(featuredProjects.map((p) => p.slug));
    for (const note of notes) {
      expect(note.relatedProjectSlugs.length).toBeGreaterThan(0);
      for (const slug of note.relatedProjectSlugs) expect(slugs.has(slug)).toBe(true);
    }
  });

  it("every note states what it does not claim", () => {
    for (const note of notes) expect(note.notClaimed.length).toBeGreaterThan(0);
  });

  it("every repositoryUrl is a valid https URL", () => {
    for (const project of [...featuredProjects, ...archiveProjects]) {
      if (!project.repositoryUrl) continue;
      const url = new URL(project.repositoryUrl);
      expect(url.protocol).toBe("https:");
    }
  });

  it("every doi is a DOI or https URL", () => {
    for (const pub of publications) {
      if (!pub.doi) continue;
      expect(/^(?:https:\/\/\S+|10\.\d{4,9}\/\S+)$/.test(pub.doi)).toBe(true);
    }
  });

  it("labels cover every publication status and presentation type", () => {
    for (const value of Object.values(PublicationStatus)) {
      expect(publicationStatusLabels[value as PublicationStatus]).toBeTruthy();
    }
    for (const value of Object.values(PresentationType)) {
      expect(presentationLabels[value as PresentationType]).toBeTruthy();
    }
  });

  it("computes a positive reading time for each note", () => {
    for (const note of notes) expect(noteReadingMinutes(note)).toBeGreaterThanOrEqual(1);
  });

  it("formats ISO note dates", () => {
    expect(formatNoteDate("2026-12-25")).toContain("2026");
    expect(formatNoteDate("not-a-date")).toBe("not-a-date");
  });

  it("keeps the BayesOpt-CUDA speed-ups distinct", () => {
    const bayes = featuredProjects.find((p) => p.slug === "bayesopt-cuda");
    expect(bayes?.metrics.length).toBeGreaterThan(0);
    const values = bayes?.metrics.map((m) => m.value) ?? [];
    expect(values).toContain("3.26");
    expect(values).toContain("2.21");
  });
});
