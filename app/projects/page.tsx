import Link from "next/link";
import { archiveProjects, featuredProjects } from "@/lib/content/projects";
import { routeMetadata } from "@/lib/site";

export const metadata = routeMetadata({
  title: "Projects",
  description: "Featured research and engineering projects, followed by a compact verified project archive.",
  path: "/projects",
});

const styles = `
.projects-page{background:#08090D;color:#EEF0FF;min-height:100vh;padding:clamp(2.5rem,7vw,6rem) clamp(1rem,5vw,4rem) 5rem;font-family:var(--font-inter,Inter,system-ui,sans-serif)}
.projects-inner{max-width:1180px;margin:0 auto}
.projects-eyebrow{color:#55D6E8;font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace);font-size:.8rem;letter-spacing:.16em;text-transform:uppercase}
.projects-page h1,.projects-page h2,.projects-page h3{font-family:var(--font-space-grotesk,"Space Grotesk",Inter,system-ui,sans-serif);line-height:1.08}
.projects-page h1{font-size:clamp(2.6rem,7vw,5.5rem);margin:.35rem 0 1rem}
.projects-lede{color:#B8BCD1;font-size:clamp(1.05rem,2vw,1.25rem);line-height:1.7;max-width:46rem}
.projects-section{margin-top:clamp(3rem,7vw,5.5rem)}
.projects-section>h2{font-size:clamp(1.8rem,4vw,2.7rem);margin:0 0 .75rem}
.projects-section-intro{color:#B8BCD1;line-height:1.65;max-width:44rem}
.projects-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;margin-top:1.75rem}
.projects-card{background:#10121A;border:1px solid rgba(108,140,255,.3);border-radius:1.25rem;display:flex;flex-direction:column;min-height:100%;padding:1.4rem;position:relative;transition:border-color .2s ease,transform .2s ease}
.projects-card:hover{border-color:#55D6E8;transform:translateY(-3px)}
.projects-card h3{font-size:1.45rem;margin:0 0 .75rem}
.projects-card p{color:#B8BCD1;line-height:1.65;margin:0}
.projects-page a{color:#EEF0FF}
.projects-page a:focus-visible{outline:3px solid #55D6E8;outline-offset:3px}
.projects-title-link{text-decoration:none}
.projects-title-link:hover{color:#55D6E8}
.projects-title-link::after{border-radius:1.25rem;content:"";inset:0;position:absolute}
.projects-page .projects-title-link:focus-visible{outline:none}
.projects-title-link:focus-visible::after{outline:3px solid #55D6E8;outline-offset:3px}
.projects-tech{display:flex;flex-wrap:wrap;gap:.45rem;list-style:none;margin:1.1rem 0 0;padding:0}
.projects-tech li{border:1px solid rgba(167,139,250,.45);border-radius:999px;color:#D8D2FF;font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace);font-size:.72rem;padding:.3rem .55rem}
.projects-metrics{color:#B8BCD1;line-height:1.55;list-style:none;margin:1.1rem 0 0;padding:0}
.projects-metrics li+li{margin-top:.45rem}
.projects-metrics strong{color:#55D6E8;font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace)}
.projects-metric-context{display:block;font-size:.88rem;margin-top:.2rem}
.projects-case-link{color:#6C8CFF;font-weight:700;margin-top:auto;padding-top:1.4rem}
.projects-card:hover .projects-case-link{color:#55D6E8;text-decoration:underline}
.projects-archive{border-top:1px solid rgba(108,140,255,.3);list-style:none;margin:1.75rem 0 0;padding:0}
.projects-archive li{align-items:start;border-bottom:1px solid rgba(108,140,255,.22);display:grid;gap:1rem;grid-template-columns:minmax(0,1fr) auto;padding:1.15rem 0}
.projects-archive h3{font-size:1.1rem;margin:0 0 .4rem}
.projects-archive p{color:#B8BCD1;line-height:1.6;margin:0;max-width:48rem}
.projects-archive .projects-tech{margin-top:.7rem}
.projects-repo-link{color:#55D6E8!important;font-family:var(--font-jetbrains-mono,"JetBrains Mono",ui-monospace,monospace);font-size:.82rem;white-space:nowrap}
@media(max-width:980px){.projects-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:640px){.projects-grid{grid-template-columns:1fr}.projects-archive li{grid-template-columns:1fr}.projects-repo-link{white-space:normal}}
@media(prefers-reduced-motion:reduce){.projects-page *{scroll-behavior:auto!important;transition:none!important}.projects-card:hover{transform:none}}
`;

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <style>{styles}</style>
      <div className="projects-inner">
        <header>
          <p className="projects-eyebrow">Research and engineering</p>
          <h1>Projects</h1>
          <p className="projects-lede">Six featured projects with documented problems, approaches, architectures, and results, followed by a compact verified archive.</p>
        </header>

        <section className="projects-section" aria-labelledby="featured-projects-heading">
          <h2 id="featured-projects-heading">Featured projects</h2>
          <p className="projects-section-intro">Each featured project has a full case study. Documented metrics are shown with their documented baseline, hardware, and conditions where available.</p>
          <div className="projects-grid">
            {featuredProjects.map((project) => (
              <article className="projects-card" key={project.slug}>
                <h3>
                  <Link className="projects-title-link" href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p>{project.summary}</p>
                {project.metrics.length > 0 ? (
                  <ul className="projects-metrics" aria-label={`Documented metrics for ${project.title}`}>
                    {project.metrics.map((metric) => {
                      const context = [
                        metric.baseline ? `Baseline: ${metric.baseline}` : null,
                        metric.hardware ? `Hardware: ${metric.hardware}` : null,
                        metric.conditions ? `Conditions: ${metric.conditions}` : null,
                      ].filter(Boolean).join("; ");
                      const showUnit = metric.unit && !metric.label.toLowerCase().startsWith(metric.unit.toLowerCase());
                      return (
                        <li key={`${metric.label}-${metric.value}`}>
                          <strong>{metric.value}{showUnit ? (metric.unit === "x" ? "x" : ` ${metric.unit}`) : ""}</strong> {metric.label}
                          {context ? <span className="projects-metric-context">{context}</span> : null}
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
                <ul className="projects-tech" aria-label={`Technologies used in ${project.title}`}>
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <span className="projects-case-link" aria-hidden="true">Read case study</span>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" aria-labelledby="project-archive-heading">
          <h2 id="project-archive-heading">Verified archive</h2>
          <p className="projects-section-intro">Selected earlier projects with verified descriptions and repository links.</p>
          <ul className="projects-archive">
            {archiveProjects.map((project) => (
              <li key={project.slug}>
                <article>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul className="projects-tech" aria-label={`Technologies used in ${project.title}`}>
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                </article>
                {project.repositoryUrl ? (
                  <a className="projects-repo-link" href={project.repositoryUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} repository (opens in a new tab)`}>Repository</a>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
