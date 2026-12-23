import Link from 'next/link';
import { AboutConstellation } from '@/components/interactive/AboutConstellation';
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

export const metadata = routeMetadata({
  title: 'About',
  description: `${profile.name} — ${profile.headline}. ${profile.positioning}`,
  path: '/about',
});

const focusClass =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55D6E8]';
const eyebrowClass =
  'font-mono text-xs font-medium tracking-[0.22em] text-[#55D6E8] uppercase';
const cardClass = 'rounded-2xl border border-white/10 bg-[#10121A] p-6 sm:p-8';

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
  const constellationLinkClass = `inline-flex min-h-11 items-center font-medium text-[#55D6E8] underline decoration-[#55D6E8]/40 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-white ${focusClass}`;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-16 text-white sm:px-8 lg:py-24">
      <header className="max-w-3xl">
        <p className={eyebrowClass}>About</p>
        <h1 className="mt-4 text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-5 text-xl text-white/85">{profile.headline}</p>
        <p className="mt-4 text-base leading-8 text-white/70 sm:text-lg">
          {profile.positioning}
        </p>
        <p className="mt-4 font-mono text-sm text-[#A78BFA]">{profile.location}</p>
      </header>

      <section aria-labelledby="education-heading" className="mt-16 lg:mt-24">
        <p className={eyebrowClass}>Academic timeline</p>
        <h2 id="education-heading" className="mt-3 text-3xl font-semibold sm:text-4xl">
          Education
        </h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {profile.education.map((education, index) => (
            <li key={`${education.degree}-${education.institution}`} className={cardClass}>
              <p className="font-mono text-xs tracking-[0.2em] text-[#6C8CFF] uppercase">
                {index === 0 ? 'Current study' : 'Undergraduate study'}
              </p>
              <h3 className="mt-4 text-2xl leading-snug font-semibold">{education.degree}</h3>
              <p className="mt-3 leading-7 text-white/75">{education.institution}</p>
              {education.location ? (
                <p className="mt-2 text-sm text-white/60">{education.location}</p>
              ) : null}
              {education.cgpa ? (
                <p className="mt-5 inline-flex rounded-full border border-[#55D6E8]/40 px-3 py-1 font-mono text-sm text-[#55D6E8]">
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
          <h2 id="research-heading" className="mt-3 text-3xl font-semibold sm:text-4xl">
            Research that stays connected to deployed systems
          </h2>
          <div className="mt-6 space-y-5 leading-8 text-white/75">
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
            className={`mt-7 inline-flex rounded-full border border-[#6C8CFF]/60 px-5 py-2.5 font-medium text-[#A9BCFF] transition-colors motion-reduce:transition-none hover:border-[#55D6E8] hover:text-[#55D6E8] ${focusClass}`}
          >
            Explore the research
          </Link>
        </div>

        <div className={cardClass}>
          <h3 className="text-xl font-semibold">Research interests</h3>
          <ul className="mt-5 space-y-3" aria-label="Research interests">
            {profile.researchInterests.map((interest) => (
              <li
                key={interest}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-white/80"
              >
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#55D6E8]" />
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="constellation-heading" className="mt-16 lg:mt-24">
        <p className={eyebrowClass}>Interactive map</p>
        <h2 id="constellation-heading" className="mt-3 text-3xl font-semibold sm:text-4xl">
          Research-interest constellation
        </h2>
        <p className="mt-5 max-w-3xl leading-8 text-white/75">
          My documented research interests are {profile.researchInterests.join('; ')}. The
          interactive view below connects Machine Learning and AI and Data Science topics to
          the projects and publications documented as connected to them, without proficiency
          levels. The static sections on this page remain complete without it.
        </p>
        <div className="mt-8">
          <AboutConstellation />
        </div>
        <details className={`${cardClass} mt-8`}>
          <summary className={`min-h-11 cursor-pointer font-medium text-white ${focusClass}`}>
            All research connections as a static list
          </summary>
          <p className="mt-4 leading-7 text-white/70">
            This server-rendered list uses the same documented relationships as the interactive
            constellation and remains available without JavaScript or if the interactive chunk
            cannot load.
          </p>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {researchNodes.map((node) => {
              const projects = projectsForNode(node);
              const nodePublications = publicationsForNode(node);
              const relatedSkills = relatedSkillsForNode(node);
              return (
                <li key={node.id} className="min-w-0 break-words">
                  <h3 className="text-lg font-semibold text-white">
                    {node.name} <span className="font-normal text-white/60">({node.categoryTitle})</span>
                  </h3>
                  <p className="mt-4 font-medium text-white">Related projects</p>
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
                    <p className="mt-1 text-sm text-white/60">None documented yet.</p>
                  )}
                  <p className="mt-4 font-medium text-white">Related publications</p>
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
                    <p className="mt-1 text-sm text-white/60">None documented yet.</p>
                  )}
                  <p className="mt-4 font-medium text-white">Related skills (shared project or publication)</p>
                  <p className="mt-1 text-sm leading-6 text-white/70">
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
          <h2 id="experience-heading" className="mt-3 text-3xl font-semibold sm:text-4xl">
            Applied experience
          </h2>
          <article className={`${cardClass} mt-8`}>
            <p className="font-mono text-xs tracking-[0.2em] text-[#A78BFA] uppercase">
              {internshipLabel ?? 'Internship'}
            </p>
            <h3 className="mt-4 text-2xl font-semibold">{internshipProject.title}</h3>
            <p className="mt-4 max-w-3xl leading-8 text-white/75">{internshipProject.approach}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
              {internshipProject.technologies.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-white/70"
                >
                  {technology}
                </li>
              ))}
            </ul>
            <Link
              href={`/projects/${internshipProject.slug}`}
              className={`mt-6 inline-flex font-medium text-[#55D6E8] underline decoration-[#55D6E8]/40 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-white ${focusClass}`}
            >
              Read the project case study
            </Link>
          </article>
        </section>
      ) : null}

      <section aria-labelledby="certificates-heading" className="mt-16 lg:mt-24">
        <p className={eyebrowClass}>Credentials</p>
        <h2 id="certificates-heading" className="mt-3 text-3xl font-semibold sm:text-4xl">
          Selected certificates
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate) => (
            <li key={certificate.slug} className={`${cardClass} flex flex-col`}>
              <h3 className="text-lg leading-snug font-semibold">{certificate.title}</h3>
              <p className="mt-3 text-sm font-medium text-[#A9BCFF]">{certificate.issuer}</p>
              <p className="mt-3 flex-1 text-sm leading-7 text-white/70">{certificate.context}</p>
              {certificate.date ? (
                <p className="mt-5 font-mono text-xs text-white/55">{certificate.date}</p>
              ) : null}
              {certificate.verifyUrl ? (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-4 inline-flex font-medium text-[#55D6E8] underline decoration-[#55D6E8]/40 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-white ${focusClass}`}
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
