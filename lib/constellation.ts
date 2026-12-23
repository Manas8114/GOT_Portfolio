import { archiveProjects, featuredProjects } from './content/projects';
import { publications, type Publication } from './content/publications';
import { skillCategories, type SkillItem } from './content/skills';

export type ConstellationVariant = 'research' | 'technology';

export interface ConstellationProjectRef {
  slug: string;
  title: string;
  href: string;
  external: boolean;
  kind: 'Featured project' | 'Archive project';
  technologies: string[];
}

export interface ConstellationNode {
  id: string;
  name: string;
  categorySlug: string;
  categoryTitle: string;
  projectSlugs: string[];
  publicationSlugs: string[];
}

const categorySlugsByVariant: Record<ConstellationVariant, string[]> = {
  research: ['machine-learning', 'data-science'],
  technology: ['languages', 'systems-and-deployment', 'tools'],
};

const projectRefs = new Map<string, ConstellationProjectRef>([
  ...featuredProjects.map((project): [string, ConstellationProjectRef] => [
    project.slug,
    {
      slug: project.slug,
      title: project.title,
      href: `/projects/${project.slug}`,
      external: false,
      kind: 'Featured project',
      technologies: project.technologies,
    },
  ]),
  ...archiveProjects.map((project): [string, ConstellationProjectRef] => [
    project.slug,
    {
      slug: project.slug,
      title: project.title,
      href: project.repositoryUrl,
      external: true,
      kind: 'Archive project',
      technologies: [],
    },
  ]),
]);

const publicationBySlug = new Map(publications.map((publication) => [publication.slug, publication]));

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

function nameParts(name: string): Set<string> {
  return new Set([name, ...name.split(/\s+(?:and|\/)\s+/i)].map(normalize));
}

function buildNode(categorySlug: string, categoryTitle: string, item: SkillItem): ConstellationNode {
  const parts = nameParts(item.name);
  const projectSlugs = new Set(item.relatedProjectSlugs);
  const publicationSlugs = new Set(item.relatedPublicationSlugs);

  featuredProjects.forEach((project) => {
    if (project.technologies.some((technology) => parts.has(normalize(technology)))) {
      projectSlugs.add(project.slug);
    }
  });

  publications.forEach((publication) => {
    const terms = [...publication.topics, ...publication.methodology];
    if (terms.some((term) => parts.has(normalize(term)))) {
      publicationSlugs.add(publication.slug);
    }
  });

  return {
    id: `${categorySlug}:${item.name}`,
    name: item.name,
    categorySlug,
    categoryTitle,
    projectSlugs: [...projectSlugs].filter((slug) => projectRefs.has(slug)),
    publicationSlugs: [...publicationSlugs].filter((slug) => publicationBySlug.has(slug)),
  };
}

const allNodes: ConstellationNode[] = skillCategories.flatMap((category) =>
  category.items.map((item) => buildNode(category.slug, category.title, item)),
);

export function constellationNodesFor(variant: ConstellationVariant): ConstellationNode[] {
  return allNodes.filter((node) => categorySlugsByVariant[variant].includes(node.categorySlug));
}

export function projectsForNode(node: ConstellationNode): ConstellationProjectRef[] {
  return node.projectSlugs
    .map((slug) => projectRefs.get(slug))
    .filter((project): project is ConstellationProjectRef => Boolean(project));
}

export function publicationsForNode(node: ConstellationNode): Publication[] {
  return node.publicationSlugs
    .map((slug) => publicationBySlug.get(slug))
    .filter((publication): publication is Publication => Boolean(publication));
}

export function relatedSkillsForNode(node: ConstellationNode): ConstellationNode[] {
  return allNodes.filter(
    (candidate) =>
      candidate.id !== node.id &&
      (candidate.projectSlugs.some((slug) => node.projectSlugs.includes(slug)) ||
        candidate.publicationSlugs.some((slug) => node.publicationSlugs.includes(slug))),
  );
}
