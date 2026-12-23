import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download, Mail } from "lucide-react";
import HeroCanvas from "@/components/home/HeroCanvas";
import { HomeConstellation } from "@/components/interactive/HomeConstellation";
import { HomeTerminal } from "@/components/interactive/HomeTerminal";
import {
  achievements,
  featuredProjects,
  PresentationType,
  profile,
  PublicationStatus,
  publications,
  skillCategories,
  type ProjectMetric,
} from "@/lib/content";

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 [outline-color:var(--cyan)]";
const shellClass = "mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12";
const eyebrowClass =
  "font-mono text-xs font-semibold uppercase tracking-[0.28em] [color:var(--cyan)]";
const mutedClass = "[color:var(--muted)]";
const cardClass =
  "rounded-[1.75rem] border p-6 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-8 [background-color:color-mix(in_srgb,var(--surface)_76%,transparent)] [border-color:color-mix(in_srgb,var(--border)_82%,transparent)]";
const chipClass =
  "rounded-full border px-3 py-1 font-mono text-[0.72rem] leading-5 [border-color:var(--border)] [color:var(--muted)]";
const textLinkClass = `group inline-flex min-h-11 items-center gap-2 font-semibold [color:var(--cyan)] transition hover:[color:var(--foreground)] ${focusClass}`;

const publicationStatusLabels: Record<PublicationStatus, string> = {
  [PublicationStatus.Accepted]: "Accepted",
  [PublicationStatus.Presented]: "Presented",
  [PublicationStatus.CopyrightPending]: "IEEE copyright pending",
};

const presentationLabels: Record<PresentationType, string> = {
  [PresentationType.Oral]: "Oral presentation",
  [PresentationType.Presented]: "Presented",
};

const projectSpans = [
  "xl:col-span-7",
  "xl:col-span-5",
  "xl:col-span-5",
  "xl:col-span-7",
  "xl:col-span-6",
  "xl:col-span-6",
];

const heroFocus = [
  "Explainable and safe reinforcement learning",
  "GPU-accelerated optimisation",
  "Intelligent network systems",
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
    <div className="mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className={eyebrowClass}>{eyebrow}</p>
        <h2 id={headingId} className="mt-4 text-4xl leading-[1.02] tracking-[-0.04em] sm:text-6xl">
          {title}
        </h2>
        <p className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${mutedClass}`}>{description}</p>
      </div>
      <Link href={href} className={`${textLinkClass} shrink-0`}>
        {linkLabel}
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

function Metric({ metric }: { metric: ProjectMetric }) {
  const displayValue =
    metric.unit === "x" ? `${metric.value}×` : metric.unit === "seconds" ? `${metric.value} s` : metric.value;
  const context = [metric.baseline, metric.hardware, metric.conditions].filter(Boolean).join(" · ");

  return (
    <div className="rounded-2xl border p-4 [background-color:color-mix(in_srgb,var(--background)_58%,transparent)] [border-color:var(--border)]">
      <p className="font-mono text-2xl font-semibold tracking-tight [color:var(--cyan)]">{displayValue}</p>
      <p className="mt-1 text-sm font-medium leading-6">{metric.label}</p>
      {context ? <p className={`mt-2 text-xs leading-5 ${mutedClass}`}>{context}</p> : null}
    </div>
  );
}

export default function Home() {
  const currentEducation = profile.education[0];

  return (
    <main className="overflow-x-clip [background-color:var(--background)] [color:var(--foreground)]">
      <section aria-labelledby="home-heading" className="relative isolate flex min-h-svh items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(58rem 34rem at 12% 8%, rgba(108,140,255,0.20), transparent 62%), radial-gradient(46rem 30rem at 88% 18%, rgba(167,139,250,0.16), transparent 64%), radial-gradient(42rem 28rem at 54% 105%, rgba(85,214,232,0.12), transparent 62%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-[0.13]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(244,246,251,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(244,246,251,0.16) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "linear-gradient(to bottom, black, transparent 88%)",
          }}
        />
        <HeroCanvas />

        <div className={`${shellClass} relative z-10 grid gap-14 pb-24 pt-32 lg:grid-cols-12 lg:items-center lg:pb-28 lg:pt-36`}>
          <div className="lg:col-span-7 xl:col-span-8">
            <p className={eyebrowClass}>
              {profile.name} · {profile.location}
            </p>
            <h1 id="home-heading" className="mt-7 max-w-5xl text-5xl leading-[0.96] tracking-[-0.055em] sm:text-7xl xl:text-8xl">
              Intelligent systems that can{" "}
              <span
                style={{
                  backgroundImage: "linear-gradient(100deg, var(--primary), var(--secondary) 52%, var(--cyan))",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                explain, adapt, and heal.
              </span>
            </h1>
            <p className={`mt-8 max-w-3xl text-lg leading-8 sm:text-xl sm:leading-9 ${mutedClass}`}>
              I’m {profile.name}, an MSc Data and Computational Science researcher at University College Dublin (UCD) in
              Dublin, working across explainable and safe reinforcement learning, GPU-accelerated optimisation, and
              intelligent network systems.
            </p>

            <nav aria-label="Primary actions" className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/research"
                className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold transition hover:brightness-110 [background-color:var(--primary)] [color:var(--background)] ${focusClass}`}
              >
                Explore research
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-6 font-semibold backdrop-blur-xl transition hover:[border-color:var(--cyan)] [background-color:color-mix(in_srgb,var(--surface)_72%,transparent)] [border-color:var(--border)] ${focusClass}`}
              >
                View projects
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <a
                href="/Manas_Sharma_CV.pdf"
                download
                className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-6 font-semibold backdrop-blur-xl transition hover:[border-color:var(--cyan)] [background-color:color-mix(in_srgb,var(--surface)_72%,transparent)] [border-color:var(--border)] ${focusClass}`}
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                Download CV
              </a>
              <Link
                href="/contact"
                className={`inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold transition hover:[color:var(--cyan)] ${focusClass}`}
              >
                Contact
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </nav>
          </div>

          <aside aria-label="Research focus" className={`${cardClass} lg:col-span-5 xl:col-span-4 lg:translate-y-10`}>
            <p className={eyebrowClass}>Current focus</p>
            <ol className="mt-7 space-y-5">
              {heroFocus.map((focus, index) => (
                <li key={focus} className="flex gap-4">
                  <span className="font-mono text-sm [color:var(--cyan)]">0{index + 1}</span>
                  <span className="text-lg font-medium leading-7">{focus}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 border-t pt-6 [border-color:var(--border)]">
              <p className="font-medium">{currentEducation.degree}</p>
              <p className={`mt-1 leading-7 ${mutedClass}`}>
                {currentEducation.institution}
                {currentEducation.location ? ` · ${currentEducation.location}` : ""}
              </p>
            </div>
          </aside>

          <a href="#selected-publications" className={`${textLinkClass} lg:col-span-12`}>
            Selected publications and projects
            <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-90 transition-transform group-hover:translate-y-1" />
          </a>
        </div>
      </section>

      <section id="selected-publications" aria-labelledby="publications-heading" className="scroll-mt-24 py-24 sm:py-32">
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
            <ol className="space-y-5 lg:col-span-9">
              {publications.map((publication, index) => (
                <li key={publication.slug}>
                  <article className={`${cardClass} relative overflow-hidden`}>
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-1"
                      style={{
                        background:
                          index % 3 === 0
                            ? "linear-gradient(var(--primary), var(--cyan))"
                            : index % 3 === 1
                              ? "linear-gradient(var(--secondary), var(--primary))"
                              : "linear-gradient(var(--cyan), var(--secondary))",
                      }}
                    />
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] [color:var(--muted)]">
                      <span className="[color:var(--cyan)]">{publication.venue}</span>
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
                      <p className="mt-4 font-medium [color:var(--cyan)]">{publication.award}</p>
                    ) : null}
                    {publication.paperId ? (
                      <p className={`mt-2 font-mono text-sm ${mutedClass}`}>Paper ID {publication.paperId}</p>
                    ) : null}
                    {publication.abstract ? (
                      <p className={`mt-5 max-w-3xl leading-7 ${mutedClass}`}>{publication.abstract}</p>
                    ) : null}
                    <ul aria-label={`${publication.title} topics and methodology`} className="mt-6 flex flex-wrap gap-2">
                      {[...publication.topics, ...publication.methodology].map((item) => (
                        <li key={item} className={chipClass}>
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                      <Link href="/research" className={textLinkClass}>
                        Research details
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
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

      <section aria-labelledby="projects-heading" className="relative py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(52rem 30rem at 88% 4%, rgba(167,139,250,0.13), transparent 62%), radial-gradient(44rem 28rem at 4% 92%, rgba(85,214,232,0.09), transparent 62%)",
          }}
        />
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
              <li key={project.slug} className={projectSpans[index]}>
                <article className={`${cardClass} flex h-full flex-col`}>
                  <div className="flex items-start justify-between gap-5">
                    <p className="font-mono text-xs uppercase tracking-[0.24em] [color:var(--muted)]">
                      Case study 0{index + 1}
                    </p>
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full [background-color:var(--cyan)] shadow-[0_0_24px_rgba(85,214,232,0.75)]" />
                  </div>
                  <h3 className="mt-6 text-3xl tracking-[-0.035em] sm:text-4xl">{project.title}</h3>
                  <p className="mt-4 text-lg font-medium leading-8">{project.summary}</p>
                  <p className={`mt-4 leading-7 ${mutedClass}`}>{project.approach}</p>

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
                        <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full [background-color:var(--primary)]" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>

                  <ul aria-label={`${project.title} technologies`} className="mt-7 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li key={technology} className={chipClass}>
                        {technology}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-8">
                    <Link href={`/projects/${project.slug}`} className={textLinkClass}>
                      Read case study
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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

      <section aria-labelledby="interests-achievements-heading" className="py-24 sm:py-32">
        <div className={shellClass}>
          <div className="mb-12 max-w-3xl md:mb-16">
            <p className={eyebrowClass}>Direction and recognition</p>
            <h2 id="interests-achievements-heading" className="mt-4 text-4xl leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              Questions first. Evidence close behind.
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <section aria-labelledby="research-interests-heading" className={`${cardClass} lg:col-span-5`}>
              <h3 id="research-interests-heading" className="text-2xl tracking-[-0.03em]">
                Research interests
              </h3>
              <ol className="mt-8 divide-y [border-color:var(--border)]">
                {profile.researchInterests.map((interest, index) => (
                  <li key={interest} className="flex items-baseline gap-4 border-[var(--border)] py-5 first:pt-0 last:pb-0">
                    <span className="font-mono text-sm [color:var(--cyan)]">0{index + 1}</span>
                    <span className="text-xl font-medium leading-7 sm:text-2xl">{interest}</span>
                  </li>
                ))}
              </ol>
              <Link href="/research" className={`${textLinkClass} mt-8`}>
                See the research
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </section>

            <section aria-labelledby="achievements-heading" className="lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <h3 id="achievements-heading" className="text-2xl tracking-[-0.03em]">
                  Documented achievements
                </h3>
                <Link href="/achievements" className={textLinkClass}>
                  All achievements
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <ol className="grid gap-5 md:grid-cols-2">
                {achievements.map((achievement, index) => (
                  <li key={achievement.slug} className={index === 0 ? "md:col-span-2" : undefined}>
                    <article className={`${cardClass} h-full`}>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] [color:var(--cyan)]">
                          {achievement.placement}
                        </p>
                        {achievement.year ? (
                          <p className={`font-mono text-sm ${mutedClass}`}>{achievement.year}</p>
                        ) : null}
                      </div>
                      <h4 className="mt-5 text-2xl tracking-[-0.03em]">{achievement.title}</h4>
                      <p className={`mt-3 leading-7 ${mutedClass}`}>{achievement.description}</p>
                    </article>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </section>

      <section aria-labelledby="technology-heading" className="relative py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(48rem 28rem at 12% 0%, rgba(108,140,255,0.12), transparent 62%), radial-gradient(42rem 26rem at 92% 100%, rgba(85,214,232,0.09), transparent 62%)",
          }}
        />
        <div className={shellClass}>
          <SectionHeader
            eyebrow="Technology and research index"
            title="Tools, methods, and where they connect."
            description={`A preview of documented connections across ${skillCategories.filter((category) => ["languages", "systems-and-deployment", "tools"].includes(category.slug)).map((category) => category.title.toLowerCase()).join(", ")}, followed by a static index of every documented category.`}
            href="/projects"
            linkLabel="See them in projects"
            headingId="technology-heading"
          />

          <HomeConstellation />

          <div className="mb-8 mt-16 max-w-3xl md:mt-20">
            <h3 className="text-3xl tracking-[-0.03em] sm:text-4xl">Static technology index</h3>
            <p className={`mt-4 leading-7 ${mutedClass}`}>
              Every documented category is listed below as ordinary HTML, so the index remains
              available without JavaScript or if the interactive preview cannot load.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skillCategories.map((category, index) => (
              <section
                key={category.slug}
                aria-labelledby={`skill-category-${category.slug}`}
                data-skill-category={category.slug}
                className={`${cardClass} ${index === skillCategories.length - 1 ? "md:col-span-2 xl:col-span-1" : ""}`}
              >
                <p className="font-mono text-xs uppercase tracking-[0.24em] [color:var(--muted)]">0{index + 1}</p>
                <h4 id={`skill-category-${category.slug}`} className="mt-4 text-2xl tracking-[-0.03em]">
                  {category.title}
                </h4>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li key={item.name} className={chipClass}>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <aside aria-label="Research profile summary" className={`${cardClass} md:col-span-2 xl:col-span-1`}>
              <p className={eyebrowClass}>Profile</p>
              <h4 className="mt-4 text-2xl tracking-[-0.03em]">{profile.headline}</h4>
              <p className={`mt-4 leading-7 ${mutedClass}`}>{profile.positioning}</p>
              <Link href="/about" className={`${textLinkClass} mt-6`}>
                About Manas
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section aria-labelledby="terminal-heading" className="pb-16 sm:pb-20">
        <div className={shellClass}>
          <div className="mb-10 max-w-3xl md:mb-12">
            <p className={eyebrowClass}>Interactive terminal</p>
            <h2 id="terminal-heading" className="mt-4 text-4xl leading-[1.02] tracking-[-0.04em] sm:text-6xl">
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

      <section aria-labelledby="contact-heading" className="pb-24 pt-8 sm:pb-32">
        <div className={shellClass}>
          <div
            className="relative overflow-hidden rounded-[2rem] border p-7 backdrop-blur-xl sm:p-10 lg:p-14 [border-color:color-mix(in_srgb,var(--border)_82%,transparent)]"
            style={{
              backgroundImage:
                "radial-gradient(42rem 24rem at 8% 0%, rgba(108,140,255,0.20), transparent 62%), radial-gradient(38rem 22rem at 96% 110%, rgba(85,214,232,0.14), transparent 62%), linear-gradient(135deg, rgba(16,18,26,0.92), rgba(16,18,26,0.72))",
            }}
          >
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
                      <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
