import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ResearchExplorer } from "@/components/interactive/ResearchExplorer";
import { profile } from "@/lib/content/profile";
import { featuredProjects } from "@/lib/content/projects";
import { publications } from "@/lib/content/publications";
import { routeMetadata } from "@/lib/site";

export const metadata = routeMetadata({
  title: "Research Publications — Reinforcement Learning, Bayesian ML & XAI",
  description:
    "Research publications by Manas Sharma, including 2026 work accepted for oral presentation at WOCC, presented at ICETEA, and oral work at the 7th ICICV with IEEE copyright pending, plus research interests in reinforcement learning, explainable AI, and intelligent systems.",
  path: "/research",
  keywords: [
    "Manas Sharma publications",
    "WOCC 2026",
    "ICETEA 2026",
    "ICICV 2026",
    ...new Set(publications.flatMap((publication) => [...publication.topics, ...publication.methodology])),
  ],
  social: {
    title: "Research & Publications",
    kicker: "Public record",
    subtitle:
      "Reinforcement learning, explainable AI, and intelligent systems — 2026 publications with their presentation and copyright status shown.",
  },
});

const relatedProjectSlugs: Record<string, string[]> = {
  "Reinforcement Learning": ["trust-rl-plus-plus"],
  "Explainable AI (XAI)": ["trust-rl-plus-plus"],
  "Machine Learning Systems": ["causalml-prod", "bayesopt-cuda"],
  "Intelligent Network Optimization": ["astra", "trust-rl-plus-plus"],
  "AI-Native Communication Systems": ["astra"],
};

const shellClass = "mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12";
const eyebrowClass =
  "flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-10 before:bg-primary before:content-['']";
const linkClassName =
  "inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none";

export default function ResearchPage() {
  return (
    <main aria-labelledby="research-heading" className="text-foreground">
      <div className={`${shellClass} pb-24 pt-16 sm:pt-20 lg:pb-32 lg:pt-24`}>
        <header className="grid gap-12 border-b border-border pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-8">
            <p className={eyebrowClass}>Publications and interests</p>
            <h1
              id="research-heading"
              className="mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-8xl"
            >
              Research, with its status left visible.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg leading-8 text-muted">{profile.positioning}</p>
            <p className="mt-5 border-t border-border pt-5 leading-7 text-muted">
              {publications.length} publications from 2026, searchable by year, topic, venue, and
              methodology. Accepted, presented, and copyright-pending work are not blurred together.
            </p>
          </div>
        </header>

        <section aria-labelledby="publications-heading" className="pt-16 lg:pt-24">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={eyebrowClass}>Public record</p>
              <h2
                id="publications-heading"
                className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl"
              >
                Publications
              </h2>
            </div>
            <p className="max-w-xl leading-7 text-muted">
              Venue, presentation, topics, and methodology are shown exactly as documented. Missing
              abstracts and paper links stay missing.
            </p>
          </div>
          <ResearchExplorer publications={publications} />
        </section>

        <section aria-labelledby="research-interests-heading" className="mt-20 border-t border-border pt-16 lg:mt-28 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className={eyebrowClass}>Direction</p>
              <h2
                id="research-interests-heading"
                className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-5xl"
              >
                Research interests
              </h2>
              <p className="mt-5 max-w-md leading-7 text-muted">
                Current interests connect the publications above with deployed project work in safe
                learning systems, explainability, and intelligent communications.
              </p>
            </div>

            <ul className="border-t border-border lg:col-span-8">
              {profile.researchInterests.map((interest) => {
                const relatedProjects = (relatedProjectSlugs[interest] ?? []).flatMap((slug) => {
                  const project = featuredProjects.find((item) => item.slug === slug);
                  return project ? [project] : [];
                });

                return (
                  <li key={interest} className="evidence-row border-b border-border py-7">
                    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8">
                      <h3 className="font-heading text-2xl font-medium leading-8 tracking-[-0.025em] sm:text-3xl">
                        {interest}
                      </h3>
                      {relatedProjects.length > 0 ? (
                        <div className="flex flex-wrap gap-x-5 gap-y-1 sm:justify-end">
                          {relatedProjects.map((project) => (
                            <Link key={project.slug} href={`/projects/${project.slug}`} className={linkClassName}>
                              {project.title}
                              <ArrowRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
