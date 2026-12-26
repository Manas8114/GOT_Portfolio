import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { HeroAtmosphere } from "@/components/home/HeroAtmosphere";
import { KeywordTicker } from "@/components/home/KeywordTicker";
import { ResearchConsole } from "@/components/home/ResearchConsole";
import { LazyConstellation } from "@/components/interactive/LazyConstellation";
import { HomeTerminal } from "@/components/interactive/HomeTerminal";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeStructuredData } from "@/lib/structured-data";
import {
  achievements,
  featuredProjects,
  presentationLabels,
  profile,
  publicationStatusLabels,
  publications,
  skillCategories,
  type ProjectMetric,
} from "@/lib/content";

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 [outline-color:var(--primary)]";
const shellClass = "mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12";
const eyebrowClass =
  "flex items-center gap-3 text-sm font-semibold [color:var(--primary)] before:h-px before:w-10 before:content-[''] before:[background-color:var(--primary)]";
const mutedClass = "[color:var(--muted)]";
const cardClass = "border-t-2 pt-7 [border-color:var(--primary)]";
const textLinkClass = `group inline-flex min-h-11 items-center gap-2 font-semibold [color:var(--primary)] underline decoration-[color-mix(in_srgb,var(--primary)_45%,transparent)] underline-offset-4 transition-colors hover:[color:var(--foreground)] motion-reduce:transition-none ${focusClass}`;

const projectSpans = [
  "xl:col-span-7",
  "xl:col-span-5",
  "xl:col-span-5",
  "xl:col-span-7",
  "xl:col-span-6",
  "xl:col-span-6",
];


function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  linkLabel,
  headingId,
}: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  headingId: string;
}) {
  return (
    <div className="reveal mb-10 flex flex-col gap-6 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className={eyebrowClass}>
          {eyebrow}
        </p>
        <h2 id={headingId} className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
          {title}
        </h2>
        <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${mutedClass}`}>{description}</p>
      </div>
      <Link href={href} className={`${textLinkClass} shrink-0`}>
        {linkLabel}
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
      </Link>
    </div>
  );
}

function Metric({ metric }: { metric: ProjectMetric }) {
  const displayValue =
    metric.unit === "x" ? `${metric.value}×` : metric.unit === "seconds" ? `${metric.value} s` : metric.value;
  const context = [metric.baseline, metric.hardware, metric.conditions].filter(Boolean).join(" · ");

  return (
    <div className="border-t pt-4 [border-color:var(--border)]">
      <p className="font-heading text-3xl font-medium tracking-tight [color:var(--primary)]">{displayValue}</p>
      <p className="mt-1 text-sm font-medium leading-6">{metric.label}</p>
      {context ? <p className={`mt-2 text-xs leading-5 ${mutedClass}`}>{context}</p> : null}
    </div>
  );
}

export default function Home() {
  const currentEducation = profile.education[0];

  return (
    <main className="overflow-x-clip [color:var(--foreground)]">
      <JsonLd data={homeStructuredData()} />
      <section aria-labelledby="home-heading" className="relative isolate overflow-hidden border-b pb-16 [border-color:var(--border)]">
        <div aria-hidden="true" className="ruled-paper absolute inset-0 -z-10 opacity-35" />
        <HeroAtmosphere />
        <div aria-hidden="true" className="absolute inset-y-0 left-2 w-px [background-color:color-mix(in_srgb,var(--primary)_28%,transparent)] sm:left-4 lg:left-6" />

        <div className={`${shellClass} relative z-10 grid gap-14 pb-20 pt-16 lg:grid-cols-12 lg:items-center lg:pb-24 lg:pt-24`}>
          <div className="lg:col-span-6 xl:col-span-7">
            <p className={eyebrowClass}>
              {profile.name}, {profile.location}
            </p>
            <h1 id="home-heading" className="mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.035em] sm:text-7xl xl:text-8xl">
              Intelligent systems that can{" "}
              <em className="font-normal italic underline decoration-[color-mix(in_srgb,var(--primary)_65%,transparent)] decoration-[0.045em] underline-offset-[0.14em]">
                explain, adapt, and heal.
              </em>
            </h1>
            <p className={`mt-8 max-w-3xl text-lg leading-8 sm:text-xl sm:leading-9 ${mutedClass}`}>
              I’m {profile.name}, an MSc Data and Computational Science researcher at University College Dublin (UCD) in
              Dublin, working across explainable and safe reinforcement learning, GPU-accelerated optimisation, and
              intelligent network systems.
            </p>

            <nav aria-label="Primary actions" className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/research"
                className={`inline-flex min-h-12 basis-full items-center justify-center gap-2 px-6 font-semibold transition-colors hover:brightness-110 motion-reduce:transition-none [background-color:var(--primary)] [color:var(--background)] sm:basis-auto ${focusClass}`}
              >
                Explore research
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className={`inline-flex min-h-12 basis-full items-center justify-center gap-2 border px-6 font-semibold transition-colors hover:[border-color:var(--primary)] motion-reduce:transition-none [background-color:var(--surface)] [border-color:var(--border)] sm:basis-auto ${focusClass}`}
              >
                View projects
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a href="/Manas_Sharma_CV.pdf" download className={`${textLinkClass} flex-1 justify-center sm:flex-none sm:justify-start`}>
                <Download aria-hidden="true" className="h-4 w-4" />
                Download CV
              </a>
              <Link href="/contact" className={`${textLinkClass} flex-1 justify-center sm:flex-none sm:justify-start`}>
                Contact
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </nav>
          </div>

          <div className="lg:col-span-6 xl:col-span-5">
            <ResearchConsole />
            <p className={`mt-5 text-sm leading-6 ${mutedClass}`}>
              {currentEducation.degree}, {currentEducation.institution}
              {currentEducation.location ? `, ${currentEducation.location}` : ""}.
            </p>
          </div>

        </div>

        <div className={`${shellClass} relative z-10 pb-12`}>
          <nav aria-label="Portfolio index" className="grid border-y [border-color:var(--border)] sm:grid-cols-3">
            <a href="#selected-publications" className={`group border-b px-1 py-5 sm:border-b-0 sm:border-r sm:px-5 [border-color:var(--border)] ${focusClass}`}>
              <span className="font-heading text-3xl font-medium [color:var(--primary)]">{publications.length}</span>
              <span className={`ml-3 ${mutedClass}`}>publications, status shown exactly</span>
            </a>
            <Link href="/projects" className={`group border-b px-1 py-5 sm:border-b-0 sm:border-r sm:px-5 [border-color:var(--border)] ${focusClass}`}>
              <span className="font-heading text-3xl font-medium [color:var(--primary)]">{featuredProjects.length}</span>
              <span className={`ml-3 ${mutedClass}`}>featured engineering case studies</span>
            </Link>
            <Link href="/achievements" className={`group px-1 py-5 sm:px-5 ${focusClass}`}>
              <span className="font-heading text-3xl font-medium [color:var(--primary)]">{achievements.length}</span>
              <span className={`ml-3 ${mutedClass}`}>documented achievements</span>
            </Link>
          </nav>
        </div>
      </section>
      <KeywordTicker />

      <section id="selected-publications" aria-labelledby="publications-heading" className="reveal scroll-mt-24 py-24 sm:py-32">
        <div className={shellClass}>
          <SectionHeader
            eyebrow="Selected publications"
            title="Research with a public record."
            description="Documented work spanning AI-native networks, uncertainty-aware spatial modeling, and convolutional network architecture."
            href="/research"
            linkLabel="Browse all research"
            headingId="publications-heading"
          />

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="hidden lg:col-span-3 lg:block">
              <p className={`sticky top-28 max-w-xs text-sm leading-7 ${mutedClass}`}>
                Venue, status, presentation, topics, and methodology are shown exactly as documented. Missing abstracts
                and paper links are omitted rather than replaced with placeholders.
              </p>
            </div>
            <ol className="border-t [border-color:var(--border)] lg:col-span-9">
              {publications.map((publication, index) => (
                <li key={publication.slug}>
                  <article className="evidence-row reveal relative border-b py-8 pl-6 pr-2 [border-color:var(--border)] sm:py-10 sm:pl-8 sm:pr-4">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[3px]"
                      style={{ background: "var(--primary)", opacity: index === 0 ? 1 : 0.55 }}
                    />
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm [color:var(--muted)]">
                      <span className="font-semibold [color:var(--primary)]">{publication.venue}</span>
                      {!publication.venue.includes(String(publication.year)) ? (
                        <span>{publication.year}</span>
                      ) : null}
                      <span>{publicationStatusLabels[publication.status]}</span>
                      {publication.presentation &&
                      presentationLabels[publication.presentation] !==
                        publicationStatusLabels[publication.status] ? (
                        <span>{presentationLabels[publication.presentation]}</span>
                      ) : null}
                    </div>
                    <h3 className="mt-5 max-w-4xl text-2xl leading-tight tracking-[-0.025em] sm:text-3xl">
                      {publication.title}
                    </h3>
                    {publication.award ? (
                      <p className="mt-4 font-semibold [color:var(--primary)]">{publication.award}</p>
                    ) : null}
                    {publication.paperId ? (
                      <p className={`mt-2 font-mono text-sm ${mutedClass}`}>Paper ID {publication.paperId}</p>
                    ) : null}
                    {publication.abstract ? (
                      <p className={`mt-5 max-w-3xl leading-7 ${mutedClass}`}>{publication.abstract}</p>
                    ) : null}
                    <ul aria-label={`${publication.title} topics and methodology`} className={`mt-6 flex flex-wrap gap-x-3 gap-y-1 text-sm leading-6 ${mutedClass}`}>
                      {[...publication.topics, ...publication.methodology].map((item, itemIndex, items) => (
                        <li key={item} className="flex items-baseline gap-3">
                          <span>{item}</span>
                          {itemIndex < items.length - 1 ? (
                            <span aria-hidden="true" className="[color:var(--primary)]">·</span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                      <Link href="/research" className={textLinkClass}>
                        Research details
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                      </Link>
                      {publication.doi ? (
                        <a
                          href={publication.doi.startsWith("http") ? publication.doi : `https://doi.org/${publication.doi}`}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`DOI ${publication.doi} (opens in a new tab)`}
                          className={textLinkClass}
                        >
                          DOI
                          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </a>
                      ) : null}
                      {publication.url ? (
                        <a href={publication.url} target="_blank" rel="noreferrer" className={textLinkClass}>
                          Paper
                          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="projects-heading" className="reveal relative border-t py-24 [border-color:var(--border)] sm:py-32">
        <div className={shellClass}>
          <SectionHeader
            eyebrow="Featured projects"
            title="Systems built to be inspected."
            description="Six featured case studies connect research methods to deployed engineering, with documented results kept beside their baselines and conditions."
            href="/projects"
            linkLabel="Browse all projects"
            headingId="projects-heading"
          />

          <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-12">
            {featuredProjects.map((project, index) => (
              <li key={project.slug} className={`${projectSpans[index]} reveal`}>
                <article className={`${cardClass} evidence-row group flex h-full flex-col px-1 sm:px-2`}>
                  <p className="text-sm font-semibold [color:var(--primary)]">
                    {project.architecture[0]}
                  </p>
                  <h3 className="mt-6 text-3xl tracking-[-0.035em] sm:text-4xl" style={{ viewTransitionName: "project-" + project.slug }}>{project.title}</h3>
                  <p className="mt-4 text-lg font-medium leading-8">{project.summary}</p>
                  <p className={`mt-4 leading-7 ${mutedClass}`}>{project.approach}</p>

                  <div className="mt-7 border-y py-4 [border-color:var(--border)]">
                    <p className={`text-xs font-semibold ${mutedClass}`}>Mechanism, in sequence</p>
                    <ol aria-label={`${project.title} architecture sequence`} className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm leading-6">
                      {project.architecture.map((stage, stageIndex) => (
                        <li key={stage} className="flex items-center gap-2">
                          <span className={stageIndex === project.architecture.length - 1 ? "font-semibold [color:var(--primary)]" : undefined}>
                            {stage}
                          </span>
                          {stageIndex < project.architecture.length - 1 ? (
                            <ArrowRight aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 ${mutedClass}`} />
                          ) : null}
                        </li>
                      ))}
                    </ol>
                  </div>

                  {project.metrics.length ? (
                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                      {project.metrics.map((metric) => (
                        <Metric key={`${metric.value}-${metric.label}`} metric={metric} />
                      ))}
                    </div>
                  ) : null}

                  <ul aria-label={`${project.title} documented results`} className="mt-7 space-y-3">
                    {project.documentedResults.map((result) => (
                      <li key={result} className={`flex gap-3 leading-7 ${mutedClass}`}>
                        <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 [background-color:var(--primary)]" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>

                  <ul aria-label={`${project.title} technologies`} className={`mt-7 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs leading-6 ${mutedClass}`}>
                    {project.technologies.map((technology, technologyIndex) => (
                      <li key={technology} className="flex items-baseline gap-3">
                        <span>{technology}</span>
                        {technologyIndex < project.technologies.length - 1 ? (
                          <span aria-hidden="true" className="[color:var(--primary)]">/</span>
                        ) : null}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8">
                    <Link href={`/projects/${project.slug}`} className={textLinkClass}>
                      Read case study
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </Link>
                    {project.repositoryUrl ? (
                      <a href={project.repositoryUrl} target="_blank" rel="noreferrer" className={textLinkClass}>
                        Repository
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    ) : null}
                    {project.demoUrl ? (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer" className={textLinkClass}>
                        Demo
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="interests-achievements-heading" className="reveal border-t py-24 [border-color:var(--border)] sm:py-32">
        <div className={shellClass}>
          <div className="mb-12 max-w-3xl md:mb-16">
            <p className={eyebrowClass}>Direction and recognition</p>
            <h2 id="interests-achievements-heading" className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              Questions first. Evidence close behind.
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <section aria-labelledby="research-interests-heading" className="border-t-2 pt-8 [border-color:var(--primary)] lg:col-span-5">
              <h3 id="research-interests-heading" className="text-3xl font-medium tracking-[-0.03em]">
                Research interests
              </h3>
              <ol className="mt-8 border-y [border-color:var(--border)]">
                {profile.researchInterests.map((interest) => (
                  <li key={interest} className="border-b py-5 [border-color:var(--border)] last:border-b-0">
                    <span className="font-heading text-xl font-medium leading-7 sm:text-2xl">{interest}</span>
                  </li>
                ))}
              </ol>
              <Link href="/research" className={`${textLinkClass} mt-8`}>
                See the research
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </Link>
            </section>

            <section aria-labelledby="achievements-heading" className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <h3 id="achievements-heading" className="text-2xl tracking-[-0.03em]">
                  Documented achievements
                </h3>
                <Link href="/achievements" className={textLinkClass}>
                  All achievements
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                </Link>
              </div>
              <ol className="border-t [border-color:var(--border)]">
                {achievements.map((achievement) => (
                  <li key={achievement.slug} className="reveal">
                    <article className="evidence-row grid gap-x-8 gap-y-2 border-b py-7 [border-color:var(--border)] sm:grid-cols-[10rem_minmax(0,1fr)]">
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 sm:flex-col sm:items-start">
                        <p className="text-sm font-semibold [color:var(--primary)]">
                          {achievement.placement}
                        </p>
                        {achievement.year ? (
                          <p className={`text-sm ${mutedClass}`}>{achievement.year}</p>
                        ) : null}
                      </div>
                      <h4 className="text-2xl font-medium tracking-[-0.03em] sm:col-start-2">{achievement.title}</h4>
                      <p className={`leading-7 sm:col-start-2 ${mutedClass}`}>{achievement.description}</p>
                    </article>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </section>

      <section aria-labelledby="technology-heading" className="reveal relative border-t py-24 [border-color:var(--border)] sm:py-32">
        <div className={shellClass}>
          <SectionHeader
            eyebrow="Technology and research index"
            title="Tools, methods, and where they connect."
            description={`A preview of documented connections across ${skillCategories.filter((category) => ["languages", "systems-and-deployment", "tools"].includes(category.slug)).map((category) => category.title.toLowerCase()).join(", ")}, followed by a static index of every documented category.`}
            href="/projects"
            linkLabel="See them in projects"
            headingId="technology-heading"
          />

          <LazyConstellation
            variant="technology"
            heading="Technology constellation preview"
            description="Select a labelled language, system, or tool to see the projects, publications, and related skills documented as connected to it."
          />

          <div className="mb-8 mt-16 max-w-3xl md:mt-20">
            <h3 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">Static technology index</h3>
            <p className={`mt-4 leading-7 ${mutedClass}`}>
              Every documented category is listed below as ordinary HTML, so the index remains
              available without JavaScript or if the interactive preview cannot load.
            </p>
          </div>

          <div className="border-t [border-color:var(--border)]">
            {skillCategories.map((category) => (
              <section
                key={category.slug}
                aria-labelledby={`skill-category-${category.slug}`}
                data-skill-category={category.slug}
                className="evidence-row reveal grid gap-5 border-b py-8 [border-color:var(--border)] lg:grid-cols-12 lg:gap-8"
              >
                <h4 id={`skill-category-${category.slug}`} className="text-3xl font-medium tracking-[-0.03em] lg:col-span-4">
                  {category.title}
                </h4>
                <ul className={`flex flex-wrap content-start gap-x-3 gap-y-1 font-mono text-sm leading-7 lg:col-span-8 ${mutedClass}`}>
                  {category.items.map((item, itemIndex) => (
                    <li key={item.name} className="flex items-baseline gap-3">
                      <span>{item.name}</span>
                      {itemIndex < category.items.length - 1 ? (
                        <span aria-hidden="true" className="[color:var(--primary)]">/</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <aside aria-label="Research profile summary" className="max-w-3xl border-b-2 py-10 [border-color:var(--primary)]">
              <p className={eyebrowClass}>Profile</p>
              <h4 className="mt-4 text-2xl tracking-[-0.03em]">{profile.headline}</h4>
              <p className={`mt-4 leading-7 ${mutedClass}`}>{profile.positioning}</p>
              <Link href="/about" className={`${textLinkClass} mt-6`}>
                About Manas
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section aria-labelledby="terminal-heading" className="reveal border-t pb-16 pt-20 [border-color:var(--border)] sm:pb-20 sm:pt-24">
        <div className={shellClass}>
          <div className="mb-10 max-w-3xl md:mb-12">
            <p className={eyebrowClass}>Interactive terminal</p>
            <h2 id="terminal-heading" className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              Query the profile, terminal-style.
            </h2>
            <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${mutedClass}`}>
              An optional command-line view of {profile.name} — {profile.headline}, based in{" "}
              {profile.location}, with research interests in{" "}
              {profile.researchInterests.join(", ")}. Type “help” in the terminal for its
              commands; everything it can show is already presented in the static sections
              above and on the linked pages.
            </p>
          </div>
          <HomeTerminal />
        </div>
      </section>

      <section aria-labelledby="contact-heading" className="reveal pb-24 pt-8 sm:pb-32">
        <div className={shellClass}>
          <div className="border-t-2 py-12 [border-color:var(--primary)] sm:py-16">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className={eyebrowClass}>Contact</p>
                <h2 id="contact-heading" className="mt-4 max-w-3xl text-4xl leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                  Let’s discuss research, systems, or the next hard problem.
                </h2>
                <p className={`mt-6 max-w-2xl text-lg leading-8 ${mutedClass}`}>
                  {profile.name} is based in {profile.location} and is an MSc Data and Computational Science
                  researcher at UCD.
                </p>
              </div>
              <address className="not-italic lg:col-span-5">
                <ul className="space-y-3">
                  <li>
                    <a href={`mailto:${profile.email}`} className={`${textLinkClass} break-all`}>
                      <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                      {profile.email}
                    </a>
                  </li>
                  <li>
                    <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className={textLinkClass}>
                      LinkedIn
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </li>
                  <li>
                    <a href={profile.githubUrl} target="_blank" rel="noreferrer" className={textLinkClass}>
                      GitHub
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </li>
                  <li className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                    <Link href="/contact" className={textLinkClass}>
                      Contact page
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </Link>
                    <a href="/Manas_Sharma_CV.pdf" download className={textLinkClass}>
                      <Download aria-hidden="true" className="h-4 w-4" />
                      Download CV
                    </a>
                  </li>
                </ul>
              </address>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
