import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { archiveProjects, featuredProjects, type ProjectMetric } from "@/lib/content/projects";
import { routeMetadata } from "@/lib/site";

export const metadata = routeMetadata({
  title: "AI Research & Engineering Projects",
  description: `Featured projects by Manas Sharma: ${featuredProjects.map((project) => project.title).join(', ')} — covering reinforcement learning, CUDA Bayesian optimisation, O-RAN self-healing, causal ML, multi-agent systems, and NLP, followed by a compact verified project archive.`,
  path: "/projects",
  keywords: [
    "Manas Sharma projects",
    ...featuredProjects.map((project) => project.title),
    ...new Set(featuredProjects.flatMap((project) => project.technologies)),
  ],
  social: {
    title: "Projects & Case Studies",
    kicker: "Selected work",
    subtitle:
      "Reinforcement learning, GPU-accelerated Bayesian optimisation, O-RAN self-healing, causal ML, multi-agent systems, and NLP.",
  },
});

const shellClass = "mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12";
const eyebrowClass =
  "flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-10 before:bg-primary before:content-['']";
const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

function metricValue(metric: ProjectMetric) {
  if (metric.unit === "x") return `${metric.value}×`;
  if (metric.unit === "seconds") return `${metric.value} s`;
  return metric.value;
}

function metricContext(metric: ProjectMetric) {
  return [metric.baseline, metric.hardware, metric.conditions].filter(Boolean).join(" · ");
}

export default function ProjectsPage() {
  return (
    <main className="text-foreground">
      <div className={`${shellClass} pb-24 pt-16 sm:pt-20 lg:pb-32 lg:pt-24`}>
        <header className="grid gap-12 border-b border-border pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-8">
            <p className={eyebrowClass}>Research and engineering</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
              Work with the mechanism showing.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
              Six featured projects with documented problems, approaches, architectures, and results,
              followed by a compact verified archive. Nothing is dressed up as a metric when the
              record does not support one.
            </p>
          </div>

          <dl className="grid grid-cols-2 border-y border-border lg:col-span-4">
            <div className="border-r border-border px-5 py-6">
              <dt className="text-sm text-muted">Featured case studies</dt>
              <dd className="mt-2 font-heading text-5xl font-medium text-primary">
                {featuredProjects.length}
              </dd>
            </div>
            <div className="px-5 py-6">
              <dt className="text-sm text-muted">Verified archive</dt>
              <dd className="mt-2 font-heading text-5xl font-medium text-primary">
                {archiveProjects.length}
              </dd>
            </div>
          </dl>
        </header>

        <section aria-labelledby="featured-projects-heading" className="pt-16 lg:pt-24">
          <div className="mb-10 flex flex-col gap-5 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={eyebrowClass}>Featured projects</p>
              <h2
                id="featured-projects-heading"
                className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl"
              >
                Systems, in sequence.
              </h2>
            </div>
            <p className="max-w-xl leading-7 text-muted">
              Each row exposes the documented architecture before the case study. Metrics keep their
              baseline, hardware, and conditions beside the number.
            </p>
          </div>

          <ol className="border-t border-border">
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <article className="evidence-row reveal grid gap-10 border-b border-border py-10 lg:grid-cols-12 lg:py-14">
                  <div className="lg:col-span-5">
                    <p className="text-sm font-semibold text-primary">{project.architecture[0]}</p>
                    <h3 className="mt-5 text-4xl font-medium leading-[1.02] tracking-[-0.035em] sm:text-5xl" style={{ viewTransitionName: "project-" + project.slug }}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className={`transition-colors hover:text-primary motion-reduce:transition-none ${focusClass}`}
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-muted">{project.summary}</p>

                    {project.metrics.length > 0 ? (
                      <ul
                        aria-label={`Documented metrics for ${project.title}`}
                        className="mt-9 grid gap-6 sm:grid-cols-2"
                      >
                        {project.metrics.map((metric) => {
                          const context = metricContext(metric);
                          return (
                            <li key={`${metric.label}-${metric.value}`} className="border-t border-border pt-4">
                              <p className="font-heading text-4xl font-medium tracking-tight text-primary">
                                {metricValue(metric)}
                              </p>
                              <p className="mt-2 text-sm font-medium leading-6">{metric.label}</p>
                              {context ? (
                                <p className="mt-1 text-xs leading-5 text-muted">{context}</p>
                              ) : null}
                            </li>
                          );
                        })}
                      </ul>
                    ) : null}
                  </div>

                  <div className="lg:col-span-7 lg:border-l lg:border-border lg:pl-10">
                    <p className="text-xs font-semibold text-muted">Mechanism, in sequence</p>
                    <ol
                      aria-label={`${project.title} architecture sequence`}
                      className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-3 text-base leading-7"
                    >
                      {project.architecture.map((stage, stageIndex) => (
                        <li key={stage} className="flex items-center gap-2">
                          <span
                            className={
                              stageIndex === project.architecture.length - 1
                                ? "font-semibold text-primary"
                                : undefined
                            }
                          >
                            {stage}
                          </span>
                          {stageIndex < project.architecture.length - 1 ? (
                            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted" />
                          ) : null}
                        </li>
                      ))}
                    </ol>

                    <p className="mt-8 max-w-3xl leading-7 text-muted">{project.approach}</p>

                    <ul
                      aria-label={`Technologies used in ${project.title}`}
                      className="mt-8 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs leading-6 text-muted"
                    >
                      {project.technologies.map((technology, technologyIndex) => (
                        <li key={technology} className="flex items-baseline gap-3">
                          <span>{technology}</span>
                          {technologyIndex < project.technologies.length - 1 ? (
                            <span aria-hidden="true" className="text-primary">/</span>
                          ) : null}
                        </li>
                      ))}
                    </ul>

                    <span aria-hidden="true" className="mt-10 inline-flex items-center gap-2 font-semibold text-primary">
                      Open case study
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="project-archive-heading" className="pt-16 lg:pt-24">
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className={eyebrowClass}>Earlier work</p>
              <h2
                id="project-archive-heading"
                className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl"
              >
                Verified archive.
              </h2>
            </div>
            <p className="max-w-xl leading-7 text-muted lg:col-span-5">
              Selected earlier projects with verified descriptions and repository links, kept compact
              so the featured systems carry the weight.
            </p>
          </div>

          <ul className="border-t border-border">
            {archiveProjects.map((project) => (
              <li key={project.slug}>
                <article className="evidence-row grid gap-5 border-b border-border py-7 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-7">
                    <h3 className="text-2xl font-medium tracking-[-0.025em]">{project.title}</h3>
                    <p className="mt-2 max-w-3xl leading-7 text-muted">{project.summary}</p>
                  </div>
                  <ul
                    aria-label={`Technologies used in ${project.title}`}
                    className="flex flex-wrap content-start gap-x-3 gap-y-1 font-mono text-xs leading-6 text-muted lg:col-span-3"
                  >
                    {project.technologies.map((technology, technologyIndex) => (
                      <li key={technology} className="flex items-baseline gap-3">
                        <span>{technology}</span>
                        {technologyIndex < project.technologies.length - 1 ? (
                          <span aria-hidden="true" className="text-primary">/</span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                  <div className="lg:col-span-2 lg:text-right">
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} repository (opens in a new tab)`}
                      className={`inline-flex min-h-11 items-center gap-1 font-semibold text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground motion-reduce:transition-none ${focusClass}`}
                    >
                      Repository
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
