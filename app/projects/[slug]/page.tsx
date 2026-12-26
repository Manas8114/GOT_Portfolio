import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredProjects } from "@/lib/content/projects";
import { notes } from "@/lib/content/notes";
import { socialImageFor } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { projectBreadcrumbStructuredData } from "@/lib/structured-data";
import { ProjectCaseStudyInteractive } from "@/components/interactive/ProjectCaseStudyInteractive";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  const image = socialImageFor({
    title: project.title,
    subtitle: project.summary,
    kicker: "Project case study",
  });
  return {
    title: project.title,
    description: project.summary,
    keywords: [project.title, "Manas Sharma", ...project.technologies],
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | Manas Sharma`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Manas Sharma`,
      description: project.summary,
      images: [image],
    },
  };
}

const styles = `
.case-page{background:transparent;color:var(--foreground);min-height:100vh;padding:clamp(3rem,7vw,6rem) clamp(1.25rem,5vw,3rem) 6rem;font-family:var(--font-body,"IBM Plex Sans",system-ui,sans-serif)}
.case-inner{max-width:1408px;margin:0 auto}
.case-breadcrumb{font-family:var(--font-code,"IBM Plex Mono",ui-monospace,monospace);font-size:.82rem;margin-bottom:3.5rem}
.case-breadcrumb ol{display:flex;flex-wrap:wrap;gap:.55rem;list-style:none;margin:0;padding:0}
.case-breadcrumb li+li:before{color:var(--primary);content:"/";margin-right:.55rem}
.case-page a{color:var(--primary)}
.case-page a:focus-visible,.case-page button:focus-visible{outline:3px solid var(--primary);outline-offset:3px}
.case-eyebrow{align-items:center;color:var(--primary);display:flex;font-size:.9rem;font-weight:600;gap:.75rem}
.case-eyebrow:before{background:var(--primary);content:"";height:1px;width:2.5rem}
.case-page h1,.case-page h2{font-family:var(--font-display,Fraunces,"IBM Plex Sans",system-ui,sans-serif);letter-spacing:-.04em;line-height:1.02}
.case-page h1{font-weight:500;font-size:clamp(3.25rem,8vw,7rem);margin:1.5rem 0 1.75rem;max-width:16ch;overflow-wrap:anywhere}
.case-lede{color:var(--muted);font-size:clamp(1.15rem,2vw,1.45rem);line-height:1.65;max-width:52rem}
.case-section{border-top:1px solid var(--border);margin-top:clamp(4rem,8vw,7rem);padding-top:2.5rem}
.case-section h2{font-weight:500;font-size:clamp(2.25rem,5vw,4rem);margin:0 0 1.5rem}
.case-section p,.case-list{color:var(--muted);line-height:1.75}
.case-section p{max-width:48rem}
.case-note{border-left:2px solid var(--border);color:var(--muted);font-size:.92rem;line-height:1.7;margin-top:1.75rem;max-width:48rem;padding:.35rem 0 .35rem 1rem}
.case-interactive{margin-top:2rem;min-width:0}
.case-two-column{display:grid;gap:clamp(2rem,5vw,5rem);grid-template-columns:repeat(2,minmax(0,1fr))}
.case-panel{border-top:2px solid var(--primary);padding-top:1.5rem}
.case-panel h2{font-size:2rem}
.case-panel p{margin:0}
.case-architecture{display:grid;gap:2rem 1.5rem;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));list-style:none;margin:2rem 0 0;padding:0}
.case-architecture li{border-top:2px solid var(--border);color:var(--foreground);display:block;line-height:1.55;padding-top:1rem}
.case-architecture li:last-child{border-top-color:var(--primary)}
.case-architecture li:last-child span:last-child{color:var(--primary);font-weight:600}
.case-step{color:var(--primary);display:block;font-family:var(--font-code,"IBM Plex Mono",ui-monospace,monospace);font-size:.8rem;margin-bottom:.75rem}
.case-list{list-style:none;margin:0;padding:0}
.case-list li{border-bottom:1px solid var(--border);max-width:72rem;padding:1rem 0 1rem 2rem;position:relative}
.case-list li:before{background:var(--primary);content:"";height:.45rem;left:0;position:absolute;top:1.55rem;width:.45rem}
.case-table-wrap{border-radius:0;margin-top:2.5rem;overflow-x:auto}
.case-table-wrap:focus-visible{outline:3px solid var(--primary);outline-offset:3px}
.case-table{border-collapse:collapse;min-width:780px;width:100%}
.case-table caption{color:var(--foreground);font-family:var(--font-display,Fraunces,"IBM Plex Sans",system-ui,sans-serif);font-size:1.4rem;font-weight:500;padding-bottom:1rem;text-align:left}
.case-table th,.case-table td{border-bottom:1px solid var(--border);line-height:1.55;padding:1rem .85rem;text-align:left;vertical-align:top}
.case-table th{border-top:2px solid var(--primary);color:var(--muted);font-family:var(--font-code,"IBM Plex Mono",ui-monospace,monospace);font-size:.75rem;letter-spacing:0;text-transform:none}
.case-table td{color:var(--muted)}
.case-table td:first-child{color:var(--foreground)}
.case-table tbody tr{transition:background-color .18s ease}
.case-table tbody tr:hover{background:color-mix(in srgb,var(--primary) 6%,transparent)}
.case-value{color:var(--primary);font-family:var(--font-code,"IBM Plex Mono",ui-monospace,monospace);font-size:1.15rem;font-weight:600}
@media(max-width:640px){.case-table-wrap{overflow-x:visible}.case-table{display:block;min-width:0}.case-table caption{display:block;font-size:1.25rem}.case-table thead{clip:rect(0 0 0 0);clip-path:inset(50%);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.case-table tbody{display:block}.case-table tbody tr{border-bottom:1px solid var(--border);column-gap:1rem;display:grid;grid-template-columns:minmax(0,1fr) auto;padding:1rem 0}.case-table td{border-bottom:0;font-size:.9rem;line-height:1.5;overflow-wrap:anywhere;padding:.15rem 0}.case-table td:first-child{font-weight:600}.case-table td:nth-child(2){text-align:right}.case-table td:nth-child(n+3){display:flex;gap:.75rem;grid-column:1/-1}.case-table td:nth-child(n+3):before{color:var(--muted);flex:0 0 6.5rem;font-family:var(--font-code,"IBM Plex Mono",ui-monospace,monospace);font-size:.72rem;padding-top:.2rem}.case-table td:nth-child(3):before{content:"Baseline"}.case-table td:nth-child(4):before{content:"Unit"}.case-table td:nth-child(5):before{content:"Hardware"}.case-table td:nth-child(6):before{content:"Conditions"}.case-value{font-size:1.05rem}}
.case-tech{display:flex;flex-wrap:wrap;gap:.75rem 1rem;list-style:none;margin:1.5rem 0 0;padding:0}
.case-tech li{color:var(--muted);font-family:var(--font-code,"IBM Plex Mono",ui-monospace,monospace);font-size:.9rem}
.case-tech li+li:before{color:var(--primary);content:"/";margin-right:.75rem}
.case-links{display:flex;flex-wrap:wrap;gap:.75rem;list-style:none;margin:2rem 0 0;padding:0}
.case-links a{align-items:center;border:1px solid var(--primary);border-radius:0;display:inline-flex;min-height:2.75rem;padding:.65rem 1rem;text-decoration:none;transition:background-color .2s ease,color .2s ease}
.case-links a:hover{background:var(--primary);color:var(--background)}
.case-other{display:grid;gap:2rem;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;margin:0;padding:0}
.case-other a{border-top:1px solid var(--border);color:var(--foreground);display:block;font-family:var(--font-display,Fraunces,"IBM Plex Sans",system-ui,sans-serif);font-size:1.35rem;font-weight:500;height:100%;line-height:1.25;padding:1.25rem 0;text-decoration:none;transition:border-color .2s ease,color .2s ease}
.case-other a:after{color:var(--primary);content:" →"}
.case-other a:hover{border-color:var(--primary);color:var(--primary)}
@media(max-width:820px){.case-two-column{grid-template-columns:1fr}.case-architecture{grid-template-columns:repeat(2,minmax(0,1fr))}.case-other{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.case-architecture,.case-other{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.case-page *{scroll-behavior:auto!important;transition:none!important}.case-other a:hover{transform:none}}
`;

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  const otherProjects = featuredProjects.filter((item) => item.slug !== project.slug);
  const relatedNotes = notes.filter((note) => note.relatedProjectSlugs.includes(project.slug));
  const hasArchitectureExplorer =
    project.slug === "trust-rl-plus-plus" ||
    project.slug === "astra" ||
    project.slug === "causalml-prod";
  const hasCudaBenchmarkExplorer = project.slug === "bayesopt-cuda";
  const hasRlPlayground = project.slug === "trust-rl-plus-plus";
  const hasHealingTimeline = project.slug === "astra";
  const hasMetrics = project.metrics.length > 0;
  const separateMeasurements = project.metrics.length > 1;

  return (
    <main className="case-page">
      <style>{styles}</style>
      <JsonLd data={projectBreadcrumbStructuredData(project)} />
      <article className="case-inner">
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/projects">Projects</Link></li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </nav>

        <header>
          <p className="case-eyebrow">Featured project case study</p>
          <h1 style={{ viewTransitionName: "project-" + project.slug }}>{project.title}</h1>
          <p className="case-lede">{project.summary}</p>
        </header>

        <div className="case-two-column" style={{ marginTop: "clamp(2.75rem, 6vw, 4.5rem)" }}>
          <section className="case-panel" aria-labelledby="problem-heading">
            <h2 id="problem-heading">Problem</h2>
            <p>{project.problem}</p>
          </section>
          <section className="case-panel" aria-labelledby="approach-heading">
            <h2 id="approach-heading">Approach</h2>
            <p>{project.approach}</p>
          </section>
        </div>

        <section className="case-section" aria-labelledby="architecture-heading">
          <h2 id="architecture-heading">Architecture</h2>
          <ol className="case-architecture" aria-label={`${project.title} architecture components in order`}>
            {project.architecture.map((component, index) => (
              <li key={component}>
                <span className="case-step" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span>{component}</span>
              </li>
            ))}
          </ol>
        </section>

        {hasArchitectureExplorer ? (
          <section className="case-section" aria-labelledby="architecture-explorer-heading">
            <h2 id="architecture-explorer-heading">Interactive architecture explorer</h2>
            <p>
              This diagram shows the documented components and relationships from the ordered
              list above in visual form. The list remains available as the text equivalent.
            </p>
            <div className="case-interactive">
              <ProjectCaseStudyInteractive slug={project.slug} />
            </div>
          </section>
        ) : null}

        <section className="case-section" aria-labelledby="results-heading">
          <h2 id="results-heading">Documented results</h2>
          <ul className="case-list">
            {project.documentedResults.map((result) => <li key={result}>{result}</li>)}
          </ul>
          {project.metrics.length > 0 ? (
            <div className="case-table-wrap" tabIndex={0} role="region" aria-label={`Documented metrics for ${project.title} (scrollable table)`}>
              <table className="case-table">
                <caption>Documented metrics and measurement context</caption>
                <thead>
                  <tr>
                    <th scope="col">Metric</th>
                    <th scope="col">Value</th>
                    <th scope="col">Baseline</th>
                    <th scope="col">Unit</th>
                    <th scope="col">Hardware</th>
                    <th scope="col">Conditions</th>
                  </tr>
                </thead>
                <tbody>
                  {project.metrics.map((metric) => (
                    <tr key={`${metric.label}-${metric.value}`}>
                      <td>{metric.label}</td>
                      <td className="case-value">{metric.value}</td>
                      <td>{metric.baseline ?? "Not documented"}</td>
                      <td>{metric.unit ?? "Not documented"}</td>
                      <td>{metric.hardware ?? "Not documented"}</td>
                      <td>{metric.conditions ?? "Not documented"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          <p className="case-note">
            {hasMetrics
              ? `Each measurement above is shown with its own baseline, unit, hardware, and conditions where they were documented. “Not documented” means that context was not recorded with the claim; it is left visible rather than inferred.${separateMeasurements ? " Separate measurements are listed side by side and are not presented as a head-to-head comparison." : ""}`
              : "No numeric benchmark is documented for this project. The results above are qualitative statements only, and no performance numbers are implied."}
          </p>
        </section>

        {hasHealingTimeline ? (
          <section className="case-section" aria-labelledby="healing-timeline-heading">
            <h2 id="healing-timeline-heading">Self-healing timeline</h2>
            <p>
              Play through the four documented stages in order, and compare the documented
              end-to-end detect-to-heal time (approximately 11.4 seconds) with the documented
              manual NOC baseline of 2–3 days. Intermediate stage durations are not documented,
              so none are shown.
            </p>
            <div className="case-interactive">
              <ProjectCaseStudyInteractive slug={project.slug} variant="healing-timeline" />
            </div>
          </section>
        ) : null}

        {hasRlPlayground ? (
          <section className="case-section" aria-labelledby="rl-playground-heading">
            <h2 id="rl-playground-heading">Illustrative reinforcement-learning playground</h2>
            <p>
              This optional interactive is an illustrative demonstration only. It is not
              research evidence and does not show TRUST-RL++ results.
            </p>
            <div className="case-interactive">
              <ProjectCaseStudyInteractive slug={project.slug} variant="rl-playground" />
            </div>
          </section>
        ) : null}

        {hasCudaBenchmarkExplorer ? (
          <section className="case-section" aria-labelledby="cuda-benchmark-explorer-heading">
            <h2 id="cuda-benchmark-explorer-heading">Interactive CUDA benchmark explorer</h2>
            <p>
              This explorer shows the documented measurements from the metrics table above in
              visual form. The kernel-level 3.26x speed-up over baseline PyTorch and the FP16
              mixed-precision 2.21x speed-up on RTX 5080 / Blackwell are separate documented
              claims, so they are presented separately rather than as a head-to-head comparison.
            </p>
            <div className="case-interactive">
              <ProjectCaseStudyInteractive slug={project.slug} />
            </div>
          </section>
        ) : null}

        <section className="case-section" aria-labelledby="technologies-heading">
          <h2 id="technologies-heading">Technologies</h2>
          <ul className="case-tech" aria-label={`Technologies used in ${project.title}`}>
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </section>

        <section className="case-section" aria-labelledby="design-elements-heading">
          <h2 id="design-elements-heading">{project.repositoryUrl || project.demoUrl ? "Design elements and links" : "Design elements"}</h2>
          <ul className="case-list">
            {project.evidence.map((item) => <li key={item}>{item}</li>)}
          </ul>
          {project.repositoryUrl || project.demoUrl ? (
            <ul className="case-links">
              {project.repositoryUrl ? (
                <li><a href={project.repositoryUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} repository (opens in a new tab)`}>Repository</a></li>
              ) : null}
              {project.demoUrl ? (
                <li><a href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} demo (opens in a new tab)`}>Demo</a></li>
              ) : null}
            </ul>
          ) : null}
        </section>

        {relatedNotes.length > 0 ? (
          <nav className="case-section" aria-labelledby="related-notes-heading">
            <h2 id="related-notes-heading">Engineering notes</h2>
            <ul className="case-other">
              {relatedNotes.map((note) => (
                <li key={note.slug}><Link href={`/notes/${note.slug}`}>{note.title}</Link></li>
              ))}
            </ul>
          </nav>
        ) : null}

        <nav className="case-section" aria-labelledby="other-projects-heading">
          <h2 id="other-projects-heading">Other featured projects</h2>
          <ul className="case-other">
            {otherProjects.map((item) => (
              <li key={item.slug}><Link href={`/projects/${item.slug}`}>{item.title}</Link></li>
            ))}
          </ul>
        </nav>
      </article>
    </main>
  );
}
