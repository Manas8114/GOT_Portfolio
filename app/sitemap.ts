import type { MetadataRoute } from "next";
import { featuredProjects } from "@/lib/content/projects";
import { siteUrl } from "@/lib/site";

const paths = [
  "/",
  "/about",
  "/research",
  "/projects",
  "/achievements",
  "/contact",
  ...featuredProjects.map((project) => `/projects/${project.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: path === "/" ? "monthly" : "yearly",
    priority: path === "/" ? 1 : path.startsWith("/projects/") ? 0.7 : 0.8,
  }));
}
