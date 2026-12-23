import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredProjects } from "@/lib/content/projects";
import { socialImage } from "@/lib/site";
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
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | Manas Sharma`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Manas Sharma`,
      description: project.summary,
      images: [socialImage],
    },
  };
}

const styles = `
.case-page{background:#08090D;color:#EEF0FF;min-height:100vh;padding:clamp(2.5rem,7vw,6rem) clamp(1rem,5vw,4rem) 5rem;font-family:var(--font-inter,Inter,system-ui,sans-serif)}
.case-inner{max-width:1120px;margin:0 auto}
.case-breadcrumb{font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace);font-size:.82rem;margin-bottom:2.5rem}
.case-breadcrumb ol{display:flex;flex-wrap:wrap;gap:.55rem;list-style:none;margin:0;padding:0}
.case-breadcrumb li+li:before{color:#A78BFA;content:"/";margin-right:.55rem}
.case-page a{color:#55D6E8}
.case-page a:focus-visible,.case-page button:focus-visible{outline:3px solid #55D6E8;outline-offset:3px}
.case-eyebrow{color:#55D6E8;font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace);font-size:.8rem;letter-spacing:.16em;text-transform:uppercase}
.case-page h1,.case-page h2{font-family:var(--font-space-grotesk,"Space Grotesk",Inter,system-ui,sans-serif);line-height:1.08}
.case-page h1{font-size:clamp(2.6rem,7vw,5.4rem);margin:.35rem 0 1rem;overflow-wrap:anywhere}
.case-lede{color:#B8BCD1;font-size:clamp(1.08rem,2vw,1.3rem);line-height:1.7;max-width:48rem}
.case-section{border-top:1px solid rgba(108,140,255,.3);margin-top:clamp(2.75rem,6vw,4.5rem);padding-top:2rem}
.case-section h2{font-size:clamp(1.7rem,4vw,2.5rem);margin:0 0 1rem}
.case-section p,.case-list{color:#B8BCD1;line-height:1.75}
.case-interactive{margin-top:1.5rem;min-width:0}
.case-two-column{display:grid;gap:1rem;grid-template-columns:repeat(2,minmax(0,1fr))}
.case-panel{background:#10121A;border:1px solid rgba(108,140,255,.3);border-radius:1.25rem;padding:1.4rem}
.case-panel h2{font-size:1.55rem}
.case-panel p{margin:0}
.case-architecture{display:grid;gap:.8rem;grid-template-columns:repeat(2,minmax(0,1fr));list-style:none;margin:0;padding:0}
.case-architecture li{align-items:start;background:#10121A;border:1px solid rgba(167,139,250,.35);border-radius:1rem;color:#EEF0FF;display:flex;gap:1rem;line-height:1.55;padding:1rem}
.case-step{color:#55D6E8;font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace);font-size:.8rem;padding-top:.15rem}
.case-list{margin:0;padding-left:1.25rem}
.case-list li+li{margin-top:.55rem}
.case-table-wrap{border-radius:.5rem;margin-top:1.5rem;overflow-x:auto}
.case-table-wrap:focus-visible{outline:3px solid #55D6E8;outline-offset:3px}
.case-table{border-collapse:collapse;min-width:780px;width:100%}
.case-table caption{color:#EEF0FF;font-family:var(--font-space-grotesk,"Space Grotesk",Inter,system-ui,sans-serif);font-size:1.15rem;font-weight:700;padding-bottom:.8rem;text-align:left}
.case-table th,.case-table td{border-bottom:1px solid rgba(108,140,255,.25);line-height:1.55;padding:.85rem;text-align:left;vertical-align:top}
.case-table th{color:#55D6E8;font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace);font-size:.75rem;letter-spacing:.08em;text-transform:uppercase}
.case-table td{color:#B8BCD1}
.case-table td:first-child{color:#EEF0FF}
.case-value{color:#55D6E8;font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace);font-weight:700}
.case-tech{display:flex;flex-wrap:wrap;gap:.55rem;list-style:none;margin:0;padding:0}
.case-tech li{border:1px solid rgba(167,139,250,.5);border-radius:999px;color:#D8D2FF;font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace);font-size:.78rem;padding:.42rem .7rem}
.case-links{display:flex;flex-wrap:wrap;gap:.75rem;list-style:none;margin:1.4rem 0 0;padding:0}
.case-links a{border:1px solid #6C8CFF;border-radius:999px;display:inline-block;padding:.65rem 1rem;text-decoration:none;transition:background-color .2s ease,color .2s ease}
.case-links a:hover{background:#6C8CFF;color:#08090D}
.case-other{display:grid;gap:.8rem;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;margin:0;padding:0}
.case-other a{background:#10121A;border:1px solid rgba(108,140,255,.3);border-radius:1rem;color:#EEF0FF;display:block;height:100%;padding:1rem;text-decoration:none;transition:border-color .2s ease,transform .2s ease}
.case-other a:hover{border-color:#55D6E8;transform:translateY(-2px)}
@media(max-width:820px){.case-two-column,.case-architecture{grid-template-columns:1fr}.case-other{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.case-other{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.case-page *{scroll-behavior:auto!important;transition:none!important}.case-other a:hover{transform:none}}
`;

export default async function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();
  const otherProjects = featuredProjects.filter((item) => item.slug !== project.slug);
  const hasArchitectureExplorer =
    project.slug === "trust-rl-plus-plus" ||
    project.slug === "astra" ||
    project.slug === "causalml-prod";
  const hasCudaBenchmarkExplorer = project.slug === "bayesopt-cuda";
  const hasRlPlayground = project.slug === "trust-rl-plus-plus";

  return (
    <main className="case-page">
      <style>{styles}</style>
      <article className="case-inner">
        <nav className="case-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/projects">Projects</Link></li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </nav>

        <header>
          <p className="case-eyebrow">Featured project case study</p>
          <h1>{project.title}</h1>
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
        </section>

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
