import Link from 'next/link';
import { LazyConstellation } from '@/components/interactive/LazyConstellation';
import {
  constellationNodesFor,
  projectsForNode,
  publicationsForNode,
  relatedSkillsForNode,
} from '@/lib/constellation';
import { certificates } from '@/lib/content/certificates';
import { profile } from '@/lib/content/profile';
import { featuredProjects } from '@/lib/content/projects';
import { publications } from '@/lib/content/publications';
import { routeMetadata } from '@/lib/site';
import { JsonLd } from '@/components/seo/JsonLd';
import { aboutStructuredData } from '@/lib/structured-data';

export const metadata = routeMetadata({
  title: 'About — UCD MSc Researcher in Dublin',
  description: `${profile.name} — ${profile.headline}. ${profile.positioning} Research interests include ${profile.researchInterests.join(', ')}.`,
  path: '/about',
  keywords: [profile.name, 'University College Dublin', 'UCD', 'Dublin', ...profile.researchInterests],
  social: {
    title: 'About Manas Sharma',
    kicker: 'Profile',
    subtitle: 'MSc Data and Computational Science at University College Dublin — reinforcement learning, Bayesian ML, and deployed AI.',
  },
});

const focusClass =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary';
const eyebrowClass =
  "flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-10 before:bg-primary before:content-['']";
const cardClass = 'border-t-2 border-primary pt-8';

export default function AboutPage() {
  const internshipProject = featuredProjects.find(
    (project) => project.slug === 'hate-speech-detection',
  );
  const internshipContext = internshipProject?.evidence
    .find((item) => item.startsWith('Internship context:'))
    ?.slice('Internship context:'.length)
    .trim();
  const internshipLabel = internshipContext ? `${internshipContext} internship` : undefined;
  const researchNodes = constellationNodesFor('research');
  const constellationLinkClass = `inline-flex min-h-11 items-center font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-foreground ${focusClass}`;

  return (
    <main className="mx-auto w-full max-w-[88rem] px-5 pb-24 pt-16 text-foreground sm:px-8 lg:px-12 lg:pb-32 lg:pt-24">
      <JsonLd data={aboutStructuredData()} />
      <header className="border-b border-border pb-14 lg:pb-20">
        <p className={eyebrowClass}>About</p>
        <h1 className="mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl">
          {profile.name}
        </h1>
        <p className="mt-7 max-w-3xl font-heading text-2xl font-medium leading-snug text-foreground/90 sm:text-3xl">{profile.headline}</p>
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted sm:text-lg">
          {profile.positioning}
        </p>
        <p className="mt-4 font-mono text-sm font-semibold text-primary">{profile.location}</p>
      </header>

      <section aria-labelledby="education-heading" className="mt-16 lg:mt-24">
        <p className={eyebrowClass}>Academic timeline</p>
        <h2 id="education-heading" className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
          Education
        </h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-2 lg:gap-14">
          {profile.education.map((education, index) => (
            <li key={`${education.degree}-${education.institution}`} className={cardClass}>
              <p className="text-sm font-semibold text-primary">
                {index === 0 ? 'Current study' : 'Undergraduate study'}
              </p>
              <h3 className="mt-4 font-heading text-3xl font-medium leading-snug tracking-[-0.025em]">{education.degree}</h3>
              <p className="mt-3 leading-7 text-muted">{education.institution}</p>
              {education.location ? (
                <p className="mt-2 text-sm text-muted">{education.location}</p>
              ) : null}
              {education.cgpa ? (
                <p className="mt-6 font-mono text-sm font-semibold text-primary">
                  CGPA {education.cgpa}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="research-heading" className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className={eyebrowClass}>Research narrative</p>
          <h2 id="research-heading" className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Research that stays connected to deployed systems
          </h2>
          <div className="mt-6 space-y-5 leading-8 text-muted">
            <p>
              My research interests are {profile.researchInterests.join('; ')}, with a
              particular interest in methods that remain inspectable when they are used in
              operational settings.
            </p>
            <p>
              That direction is reflected in research associated with{' '}
              {publications.map((publication) => publication.venue).join(', ')}, covering{' '}
              {publications.map((publication) => publication.topics[0]).join('; ')}.
            </p>
          </div>
          <Link
            href="/research"
            className={`mt-8 inline-flex min-h-11 items-center border border-primary/60 px-5 py-2.5 font-semibold text-primary transition-colors motion-reduce:transition-none hover:border-primary hover:text-foreground ${focusClass}`}
          >
            Explore the research
          </Link>
        </div>

        <div className={cardClass}>
          <h3 className="font-heading text-3xl font-medium tracking-[-0.025em]">Research interests</h3>
          <ul className="mt-6 border-t border-border" aria-label="Research interests">
            {profile.researchInterests.map((interest) => (
              <li
                key={interest}
                className="evidence-row flex items-start gap-3 border-b border-border py-4 text-foreground/85"
              >
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-primary" />
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="constellation-heading" className="mt-16 lg:mt-24">
        <p className={eyebrowClass}>Interactive map</p>
        <h2 id="constellation-heading" className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
          Research-interest constellation
        </h2>
        <p className="mt-5 max-w-3xl leading-8 text-muted">
          My documented research interests are {profile.researchInterests.join('; ')}. The
          interactive view below connects Machine Learning and AI and Data Science topics to
          the projects and publications documented as connected to them, without proficiency
          levels. The static sections on this page remain complete without it.
        </p>
        <div className="mt-8">
          <LazyConstellation
            variant="research"
            heading="Explore documented connections"
            description="Select a labelled topic to see the projects, publications, and related skills documented as connected to it."
          />
        </div>
        <details className="mt-8 border-y border-border py-6">
          <summary className={`min-h-11 cursor-pointer font-medium text-foreground ${focusClass}`}>
            All research connections as a static list
          </summary>
          <p className="mt-4 leading-7 text-muted">
            This server-rendered list uses the same documented relationships as the interactive
            constellation and remains available without JavaScript or if the interactive chunk
            cannot load.
          </p>
          <ul className="mt-6 border-t border-border">
            {researchNodes.map((node) => {
              const projects = projectsForNode(node);
              const nodePublications = publicationsForNode(node);
              const relatedSkills = relatedSkillsForNode(node);
              return (
                <li key={node.id} className="evidence-row min-w-0 break-words border-b border-border py-7">
                  <h3 className="text-lg font-semibold text-foreground">
                    {node.name} <span className="font-normal text-muted">({node.categoryTitle})</span>
                  </h3>
                  <p className="mt-4 font-medium text-foreground">Related projects</p>
                  {projects.length > 0 ? (
                    <ul className="mt-1 list-disc space-y-1 pl-5">
                      {projects.map((project) => (
                        <li key={project.slug}>
                          {project.external ? (
                            <a href={project.href} target="_blank" rel="noreferrer" className={constellationLinkClass}>
                              {project.title} ({project.kind}) <span className="sr-only">(opens in new tab)</span>{' '}
                              <span aria-hidden="true">↗</span>
                            </a>
                          ) : (
                            <Link href={project.href} className={constellationLinkClass}>
                              {project.title} ({project.kind})
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-sm text-muted">None documented yet.</p>
                  )}
                  <p className="mt-4 font-medium text-foreground">Related publications</p>
                  {nodePublications.length > 0 ? (
                    <ul className="mt-1 list-disc space-y-1 pl-5">
                      {nodePublications.map((publication) => (
                        <li key={publication.slug}>
                          <Link href="/research" className={constellationLinkClass}>
                            {publication.title} ({publication.venue}, {publication.year})
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-1 text-sm text-muted">None documented yet.</p>
                  )}
                  <p className="mt-4 font-medium text-foreground">Related skills (shared project or publication)</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {relatedSkills.length > 0
                      ? relatedSkills.map((skill) => `${skill.name} (${skill.categoryTitle})`).join(', ')
                      : 'None documented yet.'}
                  </p>
                </li>
              );
            })}
          </ul>
        </details>
      </section>

      {internshipProject ? (
        <section aria-labelledby="experience-heading" className="mt-16 lg:mt-24">
          <p className={eyebrowClass}>Experience</p>
          <h2 id="experience-heading" className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Applied experience
          </h2>
          <article className="evidence-row mt-10 border-t-2 border-primary pt-8">
            <p className="text-sm font-semibold text-primary">
              {internshipLabel ?? 'Internship'}
            </p>
            <h3 className="mt-4 font-heading text-3xl font-medium tracking-[-0.025em]">{internshipProject.title}</h3>
            <p className="mt-4 max-w-3xl leading-8 text-muted">{internshipProject.approach}</p>
            <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1" aria-label="Technologies used">
              {internshipProject.technologies.map((technology) => (
                <li
                  key={technology}
                  className="font-mono text-xs leading-6 text-muted"
                >
                  {technology}
                </li>
              ))}
            </ul>
            <Link
              href={`/projects/${internshipProject.slug}`}
              className={`mt-6 inline-flex font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-foreground ${focusClass}`}
            >
              Read the project case study
            </Link>
          </article>
        </section>
      ) : null}

      <section aria-labelledby="certificates-heading" className="mt-16 lg:mt-24">
        <p className={eyebrowClass}>Credentials</p>
        <h2 id="certificates-heading" className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
          Selected certificates
        </h2>
        <ul className="mt-10 border-t border-border">
          {certificates.map((certificate) => (
            <li key={certificate.slug} className="evidence-row reveal border-b border-border py-8">
              <h3 className="max-w-4xl font-heading text-2xl font-medium leading-snug tracking-[-0.02em] sm:text-3xl">{certificate.title}</h3>
              <p className="mt-3 text-sm font-medium text-primary">{certificate.issuer}</p>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{certificate.context}</p>
              {certificate.date ? (
                <p className="mt-5 font-mono text-xs text-muted">{certificate.date}</p>
              ) : null}
              {certificate.verifyUrl ? (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-4 inline-flex font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-foreground ${focusClass}`}
                >
                  Verify certificate: {certificate.title}{' '}
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
