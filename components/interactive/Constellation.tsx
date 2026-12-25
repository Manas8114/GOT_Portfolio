'use client';

import Link from 'next/link';
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  constellationNodesFor,
  projectsForNode as projectsFor,
  publicationsForNode as publicationsFor,
  relatedSkillsForNode as relatedSkillsFor,
  type ConstellationProjectRef as ProjectRef,
  type ConstellationVariant,
} from '@/lib/constellation';
import type { Publication } from '@/lib/content/publications';

export type { ConstellationVariant };

export interface ConstellationProps {
  /** Research shows Machine Learning and AI plus Data Science skill items; technology shows Languages, Systems and Deployment, and Tools. */
  variant?: ConstellationVariant;
  heading?: string;
  description?: string;
  headingLevel?: 2 | 3;
  /** Set false when the host route renders its own server-rendered static list. */
  showStaticList?: boolean;
  className?: string;
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

const linkClass =
  'inline-flex min-h-11 items-center font-medium text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:decoration-primary motion-reduce:transition-none';

function ProjectLink({ project }: { project: ProjectRef }) {
  const label = `${project.title} (${project.kind})`;
  if (project.external) {
    return (
      <a href={project.href} target='_blank' rel='noreferrer' className={linkClass}>
        {label} <span className='sr-only'>(opens in new tab)</span> <span aria-hidden='true'>↗</span>
      </a>
    );
  }
  return (
    <Link href={project.href} className={linkClass}>
      {label}
    </Link>
  );
}

function PublicationLink({ publication }: { publication: Publication }) {
  return (
    <Link href='/research' className={linkClass}>
      {publication.title} ({publication.venue}, {publication.year})
    </Link>
  );
}

function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className='min-w-0'>
      <p className='text-sm font-semibold text-primary'>{title}</p>
      <div className='mt-2'>{children}</div>
    </div>
  );
}

function TagList({ values }: { values: string[] }) {
  return (
    <ul className='flex flex-wrap gap-x-3 gap-y-1 text-sm leading-6 text-muted'>
      {values.map((value, index) => (
        <li key={value} className='flex max-w-full items-baseline gap-3 break-words'>
          <span>{value}</span>
          {index < values.length - 1 ? (
            <span aria-hidden='true' className='text-primary'>·</span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function Constellation({
  variant = 'research',
  heading,
  description,
  headingLevel = 2,
  showStaticList = true,
  className = '',
}: ConstellationProps) {
  const reactId = useId().replace(/:/g, '');
  const headingId = `constellation-${reactId}-heading`;
  const detailId = `constellation-${reactId}-detail`;
  const nodes = useMemo(
    () => constellationNodesFor(variant),
    [variant],
  );
  const [selection, setSelection] = useState<{ variant: ConstellationVariant; id: string | null } | null>(null);
  const selectedId = selection?.variant === variant ? selection.id : (nodes[0]?.id ?? null);
  const setSelectedId = (id: string | null) => setSelection({ variant, id });
  const detailHeadingRef = useRef<HTMLHeadingElement>(null);
  const focusDetailOnSelectionRef = useRef(false);

  // The activated related-skill button unmounts once selected, so move focus
  // to the detail heading instead of letting it fall back to <body>. The flag
  // is only set by that button, so mount and unrelated re-renders never steal focus.
  useEffect(() => {
    if (!focusDetailOnSelectionRef.current || !selectedId) return;
    focusDetailOnSelectionRef.current = false;
    detailHeadingRef.current?.focus({ preventScroll: true });
  }, [selectedId]);

  const selectRelatedSkill = (id: string) => {
    focusDetailOnSelectionRef.current = true;
    setSelectedId(id);
  };

  const selected = nodes.find((node) => node.id === selectedId);
  const selectedProjects = selected ? projectsFor(selected) : [];
  const selectedPublications = selected ? publicationsFor(selected) : [];
  const relatedSkills = selected ? relatedSkillsFor(selected) : [];
  const publicationTerms = unique(
    selectedPublications.flatMap((publication) => [...publication.topics, ...publication.methodology]),
  );
  const featuredTechnologies = unique(selectedProjects.flatMap((project) => project.technologies));

  const Heading = headingLevel === 3 ? 'h3' : 'h2';
  const DetailHeading = headingLevel === 3 ? 'h4' : 'h3';
  const renderedHeading =
    heading ?? (variant === 'research' ? 'Research-interest constellation' : 'Technology constellation');
  const defaultDescription =
    variant === 'research'
      ? 'Select a research area to see the projects, publications, and skills documented as connected to it.'
      : 'Select a language, system, or tool to see the projects, publications, and skills documented as connected to it.';

  const points = nodes.map((_, index) => ({ x: 8 + ((index * 37) % 84), y: 10 + ((index * 53) % 80) }));

  return (
    <section aria-labelledby={headingId} className={`min-w-0 ${className}`}>
      <div className='max-w-3xl'>
        <p className="flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-10 before:bg-primary before:content-['']">
          {variant === 'research' ? 'Research interests' : 'Technology'}
        </p>
        <Heading id={headingId} className='mt-4 font-heading text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-foreground sm:text-5xl'>
          {renderedHeading}
        </Heading>
        <p className='mt-3 text-muted'>{description ?? defaultDescription}</p>
      </div>

      <div className='mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]'>
        <div className='relative min-w-0 overflow-hidden border-y-2 border-primary py-6 sm:py-8'>
          <svg
            aria-hidden='true'
            focusable='false'
            viewBox='0 0 100 100'
            preserveAspectRatio='none'
            className='pointer-events-none absolute inset-0 h-full w-full'
          >
            {points.map((point, index) => (
              <circle key={index} cx={point.x} cy={point.y} r={0.8} fill='var(--primary)' opacity={0.45} />
            ))}
          </svg>

          <ul aria-label={`${renderedHeading} nodes`} className='relative grid grid-cols-2 gap-2 sm:grid-cols-3'>
            {nodes.map((node) => {
              const isSelected = node.id === selectedId;
              return (
                <li key={node.id} className='min-w-0'>
                  <button
                    type='button'
                    aria-pressed={isSelected}
                    aria-controls={detailId}
                    onClick={() => setSelectedId(isSelected ? null : node.id)}
                    className={`min-h-11 w-full rounded-none border px-3 py-3 text-left transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isSelected
                        ? 'border-primary bg-surface shadow-[inset_3px_0_0_var(--primary)]'
                        : 'border-border bg-background hover:border-primary hover:bg-surface'
                    }`}
                  >
                    <span className='flex items-start justify-between gap-2'>
                      <span className='min-w-0 break-words font-medium text-foreground'>{node.name}</span>
                      {isSelected ? (
                        <span aria-hidden='true' className='mt-1.5 h-2 w-2 shrink-0 bg-primary' />
                      ) : null}
                    </span>
                    <span className='mt-1 block text-[11px] font-medium text-muted'>
                      {node.categoryTitle}
                    </span>
                    {isSelected ? <span className='mt-1 block text-xs font-semibold text-primary'>Selected</span> : null}
                  </button>
                </li>
              );
            })}
          </ul>
          <p className='relative mt-3 text-xs text-muted'>
            Decorative dots only; select a labelled node for its documented connections in text.
          </p>
        </div>

        <div id={detailId} aria-live='polite' className='min-w-0 space-y-5 border-t-2 border-primary pt-6'>
          {selected ? (
            <>
              <div>
                <DetailHeading ref={detailHeadingRef} tabIndex={-1} className='font-heading text-3xl font-medium tracking-[-0.025em] text-foreground outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'>
                  {selected.name}
                </DetailHeading>
                <p className='mt-1 text-sm text-muted'>{selected.categoryTitle}</p>
              </div>

              <DetailSection title='Related projects'>
                {selectedProjects.length > 0 ? (
                  <ul className='space-y-1'>
                    {selectedProjects.map((project) => (
                      <li key={project.slug} className='min-w-0 break-words'>
                        <ProjectLink project={project} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className='text-sm text-muted'>None documented yet.</p>
                )}
              </DetailSection>

              <DetailSection title='Related publications'>
                {selectedPublications.length > 0 ? (
                  <ul className='space-y-1'>
                    {selectedPublications.map((publication) => (
                      <li key={publication.slug} className='min-w-0 break-words'>
                        <PublicationLink publication={publication} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className='text-sm text-muted'>None documented yet.</p>
                )}
              </DetailSection>

              <DetailSection title='Related skills (shared project or publication)'>
                {relatedSkills.length > 0 ? (
                  <ul className='flex flex-wrap gap-x-4 gap-y-1'>
                    {relatedSkills.map((skill) => (
                      <li key={skill.id} className='min-w-0 break-words'>
                        {nodes.some((node) => node.id === skill.id) ? (
                          <button type='button' onClick={() => selectRelatedSkill(skill.id)} className={`${linkClass} text-left`}>
                            {skill.name}
                          </button>
                        ) : (
                          <span className='inline-flex min-h-11 items-center text-muted'>
                            {skill.name} ({skill.categoryTitle})
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className='text-sm text-muted'>None documented yet.</p>
                )}
              </DetailSection>

              {publicationTerms.length > 0 ? (
                <DetailSection title='Topics and methodology on related publications'>
                  <TagList values={publicationTerms} />
                </DetailSection>
              ) : null}

              {featuredTechnologies.length > 0 ? (
                <DetailSection title='Technologies documented on related featured projects'>
                  <TagList values={featuredTechnologies} />
                </DetailSection>
              ) : null}
            </>
          ) : (
            <>
              <DetailHeading className='font-heading text-2xl text-foreground'>Select a node</DetailHeading>
              <p className='text-muted'>Choose any labelled node to see its documented projects, publications, and related skills.</p>
            </>
          )}
        </div>
      </div>

      <p className='mt-4 text-sm text-muted'>
        Connections are derived only from documented skill relationships, exact featured-project technology matches, and
        publication topics or methodology. No proficiency levels are shown.
      </p>

      {showStaticList ? (
        <details className='mt-8 min-w-0 border-y border-border py-6'>
        <summary className='min-h-11 cursor-pointer font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none'>
          All {variant} connections as a static list
        </summary>
        <ul className='mt-6 border-t border-border'>
          {nodes.map((node) => {
            const projects = projectsFor(node);
            const nodePublications = publicationsFor(node);
            const skills = relatedSkillsFor(node);
            return (
              <li key={node.id} className='evidence-row min-w-0 break-words border-b border-border py-6'>
                <p className='font-medium text-foreground'>
                  {node.name} <span className='font-normal text-muted'>({node.categoryTitle})</span>
                </p>
                {projects.length > 0 ? (
                  <ul className='mt-1 list-disc space-y-1 pl-5'>
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <ProjectLink project={project} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className='mt-1 text-sm text-muted'>Projects: none documented yet.</p>
                )}
                {nodePublications.length > 0 ? (
                  <ul className='mt-1 list-disc space-y-1 pl-5'>
                    {nodePublications.map((publication) => (
                      <li key={publication.slug}>
                        <PublicationLink publication={publication} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className='mt-1 text-sm text-muted'>Publications: none documented yet.</p>
                )}
                {skills.length > 0 ? (
                  <p className='mt-2 text-sm text-muted'>Related skills: {skills.map((skill) => skill.name).join(', ')}</p>
                ) : (
                  <p className='mt-2 text-sm text-muted'>Related skills: none documented yet.</p>
                )}
              </li>
            );
          })}
        </ul>
        </details>
      ) : null}
    </section>
  );
}
