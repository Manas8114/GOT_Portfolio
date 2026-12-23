import type { CSSProperties } from "react";
import Link from "next/link";
import { ResearchExplorer } from "@/components/interactive/ResearchExplorer";
import { profile } from "@/lib/content/profile";
import { featuredProjects } from "@/lib/content/projects";
import { publications } from "@/lib/content/publications";
import { routeMetadata } from "@/lib/site";

export const metadata = routeMetadata({
  title: "Research",
  description:
    "Research publications by Manas Sharma, including 2026 work accepted for oral presentation at WOCC, presented at ICETEA, and oral work at the 7th ICICV with IEEE copyright pending, plus research interests in reinforcement learning, explainable AI, and intelligent systems.",
  path: "/research",
});

const headingFont: CSSProperties = {
  fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
};
const bodyFont: CSSProperties = {
  fontFamily: "var(--font-inter), system-ui, sans-serif",
};
const monoFont: CSSProperties = {
  fontFamily: "var(--font-jetbrains-mono), ui-monospace, monospace",
};

const relatedProjectSlugs: Record<string, string[]> = {
  "Reinforcement Learning": ["trust-rl-plus-plus"],
  "Explainable AI (XAI)": ["trust-rl-plus-plus"],
  "Machine Learning Systems": ["causalml-prod", "bayesopt-cuda"],
  "Intelligent Network Optimization": ["astra", "trust-rl-plus-plus"],
  "AI-Native Communication Systems": ["astra"],
};

const linkClassName =
  "font-medium text-[#55D6E8] underline decoration-[#55D6E8]/40 underline-offset-4 transition-colors hover:text-[#A78BFA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55D6E8] motion-reduce:transition-none";

export default function ResearchPage() {
  return (
    <main
      aria-labelledby="research-heading"
      className="bg-[#08090D] text-[#F2F4FF]"
      style={bodyFont}
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <header className="max-w-3xl">
          <p
            className="text-xs font-semibold tracking-[0.24em] text-[#55D6E8] uppercase"
            style={monoFont}
          >
            Publications and interests
          </p>
          <h1
            id="research-heading"
            className="mt-4 text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl"
            style={headingFont}
          >
            Research
          </h1>
          <p className="mt-5 text-base leading-7 text-[#B8BED6] sm:text-lg sm:leading-8">
            {profile.positioning} Explore {publications.length} publications
            from 2026 by year, topic, venue, and methodology.
          </p>
        </header>

        <section aria-labelledby="publications-heading" className="mt-14 sm:mt-20">
          <h2
            id="publications-heading"
            className="text-2xl font-semibold sm:text-3xl"
            style={headingFont}
          >
            Publications
          </h2>
          <div className="mt-8">
            <ResearchExplorer publications={publications} />
          </div>
        </section>

        <section aria-labelledby="research-interests-heading" className="mt-16 sm:mt-24">
          <div className="max-w-3xl">
            <h2
              id="research-interests-heading"
              className="text-2xl font-semibold sm:text-3xl"
              style={headingFont}
            >
              Research interests
            </h2>
            <p className="mt-4 leading-7 text-[#B8BED6]">
              Current interests connect the publications above with deployed
              project work in safe learning systems, explainability, and
              intelligent communications.
            </p>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.researchInterests.map((interest) => {
              const relatedProjects = (relatedProjectSlugs[interest] ?? []).flatMap(
                (slug) => {
                  const project = featuredProjects.find((item) => item.slug === slug);
                  return project ? [project] : [];
                },
              );
              return (
                <li
                  key={interest}
                  className="rounded-2xl border border-white/10 bg-[#10121A] p-5"
                >
                  <h3 className="text-base font-semibold" style={headingFont}>
                    {interest}
                  </h3>
                  {relatedProjects.length > 0 ? (
                    <p className="mt-3 text-sm leading-6 text-[#B8BED6]">
                      Related project{relatedProjects.length > 1 ? "s" : ""}:{" "}
                      {relatedProjects.map((project, index) => (
                        <span key={project.slug}>
                          {index > 0 ? ", " : null}
                          <Link href={`/projects/${project.slug}`} className={linkClassName}>
                            {project.title}
                          </Link>
                        </span>
                      ))}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
