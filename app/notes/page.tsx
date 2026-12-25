import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notes, noteReadingMinutes, formatNoteDate } from "@/lib/content/notes";
import { featuredProjects } from "@/lib/content/projects";
import { routeMetadata } from "@/lib/site";

export const metadata = routeMetadata({
  title: "Engineering Notes — Safety Shields, CUDA Kernels & Self-Healing Loops",
  description:
    "Short engineering notes by Manas Sharma that unpack documented project details: the TRUST-RL++ three-tier safety shield, the separate BayesOpt-CUDA kernel and FP16 measurements, and the ASTRA detect-to-heal sequence.",
  path: "/notes",
  keywords: [
    "Manas Sharma notes",
    "engineering notes",
    ...new Set(notes.flatMap((note) => note.topics)),
  ],
  social: {
    title: "Engineering Notes",
    kicker: "Lab notebook",
    subtitle:
      "Short notes on safe RL, GPU kernels, and self-healing networks, each with what it does not claim left visible.",
  },
});

const shellClass = "mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12";
const eyebrowClass =
  "flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-10 before:bg-primary before:content-['']";
const linkClassName =
  "inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none";

export default function NotesPage() {
  return (
    <main aria-labelledby="notes-heading" className="text-foreground">
      <div className={`${shellClass} pb-24 pt-16 sm:pt-20 lg:pb-32 lg:pt-24`}>
        <header className="grid gap-12 border-b border-border pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-8">
            <p className={eyebrowClass}>Engineering notes</p>
            <h1
              id="notes-heading"
              className="mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-8xl"
            >
              Notes from the workbench.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg leading-8 text-muted">
              Short write-ups that unpack one documented detail from a project: what was measured,
              what was built, and what the evidence does not cover.
            </p>
            <p className="mt-5 border-t border-border pt-5 leading-7 text-muted">
              {notes.length} notes, each linked to its featured project and each ending with a list
              of what it does not claim.
            </p>
          </div>
        </header>

        <section aria-labelledby="notes-list-heading" className="pt-16 lg:pt-24">
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={eyebrowClass}>Lab notebook</p>
              <h2
                id="notes-list-heading"
                className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl"
              >
                All notes
              </h2>
            </div>
            <p className="max-w-xl leading-7 text-muted">
              Written from the same documented facts as the case studies. Where a detail was never
              recorded, the note says so instead of filling the gap.
            </p>
          </div>

          <ol className="border-t border-border">
            {notes.map((note) => {
              const relatedProjects = note.relatedProjectSlugs.flatMap((slug) => {
                const project = featuredProjects.find((item) => item.slug === slug);
                return project ? [project] : [];
              });

              return (
                <li key={note.slug} className="evidence-row border-b border-border py-8">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
                    <time dateTime={note.date}>{formatNoteDate(note.date)}</time>
                    <span aria-hidden="true" className="text-primary">
                      /
                    </span>
                    <span>{noteReadingMinutes(note)} min read</span>
                    <span aria-hidden="true" className="text-primary">
                      /
                    </span>
                    <span>{note.topics.join(" · ")}</span>
                  </p>
                  <h3 className="mt-4 max-w-3xl font-heading text-2xl font-medium leading-8 tracking-[-0.025em] sm:text-3xl">
                    <Link
                      href={`/notes/${note.slug}`}
                      className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
                    >
                      {note.title}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-3xl leading-7 text-muted">{note.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <Link href={`/notes/${note.slug}`} className={linkClassName}>
                      Read note
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    {relatedProjects.map((project) => (
                      <Link
                        key={project.slug}
                        href={`/projects/${project.slug}`}
                        className={linkClassName}
                      >
                        Project: {project.title}
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </Link>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </main>
  );
}
