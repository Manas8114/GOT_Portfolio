import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatNoteDate, noteReadingMinutes, notes } from "@/lib/content/notes";
import { featuredProjects } from "@/lib/content/projects";
import { routeMetadata } from "@/lib/site";
import { noteBreadcrumbStructuredData } from "@/lib/structured-data";

type NotePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
  if (!note) return { title: "Note not found" };
  return routeMetadata({
    title: note.title,
    description: note.summary,
    path: `/notes/${note.slug}`,
    keywords: ["Manas Sharma", "engineering note", ...note.topics],
    social: {
      title: note.cardTitle,
      kicker: "Engineering note",
      subtitle: note.summary,
    },
  });
}

const shellClass = "mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12";
const eyebrowClass =
  "flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-10 before:bg-primary before:content-['']";
const linkClassName =
  "inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none";

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
  if (!note) notFound();

  const relatedProjects = note.relatedProjectSlugs.flatMap((projectSlug) => {
    const project = featuredProjects.find((item) => item.slug === projectSlug);
    return project ? [project] : [];
  });

  return (
    <main aria-labelledby="note-heading" className="text-foreground">
      <JsonLd data={noteBreadcrumbStructuredData(note)} />
      <div className={`${shellClass} pb-24 pt-10 sm:pt-14 lg:pb-32`}>
        <nav aria-label="Breadcrumb" className="font-mono text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/notes"
                className="inline-flex min-h-11 items-center text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
              >
                Notes
              </Link>
            </li>
            <li aria-hidden="true" className="text-primary">
              /
            </li>
            <li aria-current="page" className="break-words">
              {note.cardTitle}
            </li>
          </ol>
        </nav>

        <header className="mt-8 grid gap-10 border-b border-border pb-12 lg:grid-cols-12 lg:items-end lg:pb-16">
          <div className="lg:col-span-8">
            <p className={eyebrowClass}>Engineering note</p>
            <h1
              id="note-heading"
              className="mt-6 max-w-4xl font-heading text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
            >
              {note.title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg leading-8 text-muted">{note.summary}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-5 font-mono text-xs text-muted">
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
          </div>
        </header>

        <div className="grid gap-12 pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <article className="lg:col-span-8">
            {note.sections.map((section, index) => (
              <section
                key={section.heading}
                aria-labelledby={`note-section-${index + 1}`}
                className={index === 0 ? "" : "mt-12 border-t border-border pt-10"}
              >
                <h2
                  id={`note-section-${index + 1}`}
                  className="font-heading text-2xl font-medium leading-tight tracking-[-0.03em] sm:text-3xl"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-5 max-w-3xl text-lg leading-8 text-foreground/90">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="mt-5 max-w-3xl space-y-3 border-l-2 border-primary pl-5 text-lg leading-8 text-foreground/90">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </article>

          <aside className="lg:col-span-4">
            <div className="border border-border border-t-2 border-t-primary bg-background p-6 lg:sticky lg:top-24">
              <p className="flex items-center gap-3 text-sm font-semibold text-primary">
                What this note does not claim
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
                {note.notClaimed.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {relatedProjects.length > 0 ? (
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-sm font-semibold text-primary">Related project</p>
                  <ul className="mt-2">
                    {relatedProjects.map((project) => (
                      <li key={project.slug}>
                        <Link href={`/projects/${project.slug}`} className={linkClassName}>
                          {project.title}
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-6 border-t border-border pt-5">
                <Link href="/notes" className={linkClassName}>
                  <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                  All notes
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
