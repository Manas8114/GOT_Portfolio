'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  PresentationType,
  PublicationStatus,
  type Publication,
} from '@/lib/content/publications';

export interface ResearchExplorerProps {
  publications: Publication[];
}

const ALL = 'all';

const statusLabels: Record<PublicationStatus, string> = {
  [PublicationStatus.Accepted]: 'Accepted',
  [PublicationStatus.Presented]: 'Presented',
  [PublicationStatus.CopyrightPending]: 'IEEE copyright pending',
};

const presentationLabels: Record<PresentationType, string> = {
  [PresentationType.Oral]: 'Oral presentation',
  [PresentationType.Presented]: 'Presented',
};

interface FilterSelectProps {
  id: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function FilterSelect({ id, label, value, options, onChange }: FilterSelectProps) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full rounded-none border border-border bg-background px-3 py-2 text-base text-foreground transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none sm:text-sm"
      >
        <option value={ALL}>
          {label === 'Methodology' ? 'All methodologies' : `All ${label.toLowerCase()}s`}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

function matchesSearch(publication: Publication, query: string): boolean {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return true;

  const haystack = [
    publication.title,
    publication.venue,
    String(publication.year),
    statusLabels[publication.status],
    publication.presentation ? presentationLabels[publication.presentation] : '',
    publication.award ?? '',
    publication.paperId ?? '',
    publication.authors?.join(' ') ?? '',
    publication.abstract ?? '',
    publication.doi ?? '',
    ...publication.topics,
    ...publication.methodology,
  ]
    .join(' ')
    .toLowerCase();

  return terms.every((term) => haystack.includes(term));
}

function TagList({ label, values }: { label: string; values: string[] }) {
  if (values.length === 0) return null;

  return (
    <div className="min-w-0">
      <dt className="text-sm font-semibold text-primary">{label}</dt>
      <dd className="mt-2">
        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm leading-6 text-muted" aria-label={label}>
          {values.map((value, index) => (
            <li key={value} className="flex max-w-full items-baseline gap-3 break-words">
              <span>{value}</span>
              {index < values.length - 1 ? (
                <span aria-hidden="true" className="text-primary">·</span>
              ) : null}
            </li>
          ))}
        </ul>
      </dd>
    </div>
  );
}

export function ResearchExplorer({ publications }: ResearchExplorerProps) {
  const id = useId().replace(/:/g, '');
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [year, setYear] = useState(ALL);
  const [topic, setTopic] = useState(ALL);
  const [venue, setVenue] = useState(ALL);
  const [methodology, setMethodology] = useState(ALL);
  const [reveal, setReveal] = useState<{ slug: string; request: number } | null>(null);
  const revealRequestRef = useRef(0);
  const handledRevealRef = useRef(0);

  const years = useMemo(
    () =>
      [...new Set(publications.map((publication) => publication.year))]
        .sort((a, b) => b - a)
        .map(String),
    [publications],
  );
  const topics = useMemo(
    () => uniqueSorted(publications.flatMap((publication) => publication.topics)),
    [publications],
  );
  const venues = useMemo(
    () => uniqueSorted(publications.map((publication) => publication.venue)),
    [publications],
  );
  const methodologies = useMemo(
    () => uniqueSorted(publications.flatMap((publication) => publication.methodology)),
    [publications],
  );

  const results = useMemo(
    () =>
      publications.filter(
        (publication) =>
          (year === ALL || String(publication.year) === year) &&
          (topic === ALL || publication.topics.includes(topic)) &&
          (venue === ALL || publication.venue === venue) &&
          (methodology === ALL || publication.methodology.includes(methodology)) &&
          matchesSearch(publication, query),
      ),
    [methodology, publications, query, topic, venue, year],
  );

  const isFiltered =
    query.trim() !== '' || year !== ALL || topic !== ALL || venue !== ALL || methodology !== ALL;

  // Explicit command-palette selection while already on /research. The
  // event name must match CommandPalette. Initial-page hash navigation is
  // untouched, so mounting never steals focus.
  useEffect(() => {
    function onReveal(event: Event) {
      const detail = (event as CustomEvent<{ slug: string; handled: boolean }>).detail;
      const publication = publications.find((candidate) => candidate.slug === detail.slug);
      if (!publication) return;
      detail.handled = true;
      // Clear only the state that excludes the selected publication.
      if (!matchesSearch(publication, query)) setQuery('');
      if (year !== ALL && String(publication.year) !== year) setYear(ALL);
      if (topic !== ALL && !publication.topics.includes(topic)) setTopic(ALL);
      if (venue !== ALL && publication.venue !== venue) setVenue(ALL);
      if (methodology !== ALL && !publication.methodology.includes(methodology)) {
        setMethodology(ALL);
      }
      revealRequestRef.current += 1;
      setReveal({ slug: publication.slug, request: revealRequestRef.current });
    }

    window.addEventListener('research:reveal-publication', onReveal);
    return () => window.removeEventListener('research:reveal-publication', onReveal);
  }, [methodology, publications, query, topic, venue, year]);

  useEffect(() => {
    if (!reveal || handledRevealRef.current === reveal.request) return;
    if (!results.some((publication) => publication.slug === reveal.slug)) return;
    const target = document.getElementById(`publication-${reveal.slug}`);
    if (!target) return; // Wait for the cleared filters to render the card.
    handledRevealRef.current = reveal.request;
    target.focus({ preventScroll: true });
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });
  }, [reveal, results]);

  function resetFilters() {
    setQuery('');
    setYear(ALL);
    setTopic(ALL);
    setVenue(ALL);
    setMethodology(ALL);
    // The clear button disables (or unmounts from the empty state) once
    // filters reset, which would drop keyboard focus to <body>.
    searchRef.current?.focus();
  }

  return (
    <section aria-labelledby={`${id}-heading`} className="min-w-0">
      <h2 id={`${id}-heading`} className="sr-only">
        Publication explorer
      </h2>

      <form
        role="search"
        aria-label="Filter publications"
        onSubmit={(event) => event.preventDefault()}
        className="border-y-2 border-primary py-6 sm:py-8"
      >
        <div>
          <label htmlFor={`${id}-search`} className="mb-2 block text-sm font-semibold text-primary">
            Search publications
          </label>
          <input
            ref={searchRef}
            id={`${id}-search`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by title, venue, topic, or methodology"
            autoComplete="off"
            className="min-h-11 w-full rounded-none border border-border bg-background px-3 py-2 text-base text-foreground transition-colors placeholder:text-muted hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none sm:text-sm"
          />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect id={`${id}-year`} label="Year" value={year} options={years} onChange={setYear} />
          <FilterSelect id={`${id}-topic`} label="Topic" value={topic} options={topics} onChange={setTopic} />
          <FilterSelect id={`${id}-venue`} label="Venue" value={venue} options={venues} onChange={setVenue} />
          <FilterSelect
            id={`${id}-methodology`}
            label="Methodology"
            value={methodology}
            options={methodologies}
            onChange={setMethodology}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p role="status" aria-live="polite" className="font-mono text-sm font-semibold text-primary">
            Showing {results.length} of {publications.length}{' '}
            {publications.length === 1 ? 'publication' : 'publications'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            disabled={!isFiltered}
            className="min-h-11 rounded-none border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
          >
            Clear search and filters
          </button>
        </div>
      </form>

      {results.length > 0 ? (
        <ul className="mt-10 border-t border-border">
          {results.map((publication) => {
            const status = statusLabels[publication.status];
            const presentation = publication.presentation
              ? presentationLabels[publication.presentation]
              : null;
            const doiHref = publication.doi
              ? publication.doi.startsWith('http')
                ? publication.doi
                : `https://doi.org/${publication.doi}`
              : null;

            return (
              <li key={publication.slug} className="min-w-0">
                <article
                  id={`publication-${publication.slug}`}
                  tabIndex={-1}
                  aria-labelledby={`${id}-${publication.slug}-title`}
                  className="evidence-row reveal min-w-0 scroll-mt-24 space-y-5 border-b border-l-2 border-border py-9 pl-6 pr-2 outline-none [border-left-color:var(--primary)] [overflow-wrap:anywhere] focus-visible:ring-2 focus-visible:ring-primary sm:py-11 sm:pl-8 sm:pr-4"
                >
                  <div className="space-y-2">
                    <h3
                      id={`${id}-${publication.slug}-title`}
                      className="max-w-4xl font-heading text-3xl font-medium leading-tight tracking-[-0.025em] text-foreground sm:text-4xl"
                    >
                      {publication.title}
                    </h3>
                    {publication.authors && publication.authors.length > 0 ? (
                      <p className="text-sm text-muted">{publication.authors.join(', ')}</p>
                    ) : null}
                    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                      <span className="font-semibold text-primary">{publication.venue}</span>
                      {!publication.venue.includes(String(publication.year)) ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{publication.year}</span>
                        </>
                      ) : null}
                      <span aria-hidden="true">·</span>
                      <span>{status}</span>
                      {presentation && presentation !== status ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{presentation}</span>
                        </>
                      ) : null}
                    </p>
                  </div>

                  {publication.award || publication.paperId ? (
                    <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      {publication.award ? (
                        <span className="font-semibold text-primary">{publication.award}</span>
                      ) : null}
                      {publication.paperId ? (
                        <span className="font-mono text-muted">Paper ID {publication.paperId}</span>
                      ) : null}
                    </p>
                  ) : null}

                  {publication.abstract ? (
                    <p className="text-sm leading-6 text-muted">
                      <span className="font-medium text-foreground">Abstract: </span>
                      {publication.abstract}
                    </p>
                  ) : null}

                  <dl className="grid gap-4 sm:grid-cols-2">
                    <TagList label="Topics" values={publication.topics} />
                    <TagList label="Methodology" values={publication.methodology} />
                  </dl>

                  {doiHref || publication.url ? (
                    <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      {doiHref && publication.doi ? (
                        <a
                          href={doiHref}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-11 items-center break-all font-medium text-primary underline decoration-primary/50 underline-offset-4 hover:decoration-primary"
                        >
                          DOI: {publication.doi}
                        </a>
                      ) : null}
                      {publication.url ? (
                        <a
                          href={publication.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Paper link for ${publication.title}`}
                          className="inline-flex min-h-11 items-center font-medium text-primary underline decoration-primary/50 underline-offset-4 hover:decoration-primary"
                        >
                          Paper link
                        </a>
                      ) : null}
                    </p>
                  ) : null}
                </article>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-10 border-y border-border py-12 text-center sm:py-16">
          <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] text-foreground">No publications match your search</h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Try a different search term, or clear the search and filters to see every publication.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 min-h-11 rounded-none border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          >
            Clear search and filters
          </button>
        </div>
      )}
    </section>
  );
}
