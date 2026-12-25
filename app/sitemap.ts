import type { MetadataRoute } from "next";
import { featuredProjects } from "@/lib/content/projects";
import { notes } from "@/lib/content/notes";
import { siteUrl } from "@/lib/site";

const paths = [
  "/",
  "/about",
  "/research",
  "/projects",
  "/notes",
  "/achievements",
  "/contact",
  ...featuredProjects.map((project) => `/projects/${project.slug}`),
  ...notes.map((note) => `/notes/${note.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority:
      path === "/"
        ? 1
        : path.startsWith("/projects/")
          ? 0.7
          : path.startsWith("/notes/")
            ? 0.6
            : 0.8,
  }));
}
