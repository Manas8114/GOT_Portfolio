'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { achievements } from '@/lib/content/achievements';
import { profile } from '@/lib/content/profile';
import { featuredProjects } from '@/lib/content/projects';
import {
  PresentationType,
  PublicationStatus,
  publications,
} from '@/lib/content/publications';
import { skillCategories } from '@/lib/content/skills';

export interface TerminalProps {
  className?: string;
  headingLevel?: 2 | 3;
}

const COMMANDS = [
  { name: 'help', description: 'Show available commands' },
  { name: 'about', description: 'Show profile summary' },
  { name: 'research', description: 'Show research interests' },
  {
    name: 'projects',
    description: `List the ${featuredProjects.length} featured projects`,
  },
  {
    name: 'publications',
    description: `List the ${publications.length} publications`,
  },
  { name: 'skills', description: 'List skills by category' },
  {
    name: 'achievements',
    description: `List the ${achievements.length} achievements`,
  },
  { name: 'contact', description: 'Show contact links' },
  { name: 'github', description: 'Show the GitHub profile link' },
  { name: 'linkedin', description: 'Show the LinkedIn profile link' },
  { name: 'clear', description: 'Clear terminal output' },
] as const;

type Command = (typeof COMMANDS)[number]['name'];

interface TerminalEntry {
  id: number;
  command: string | null;
  output: ReactNode;
}

interface CommandResult {
  output: ReactNode;
  announcement: string;
}

const linkClassName =
  'break-all text-cyan underline decoration-cyan/50 underline-offset-4 transition-colors hover:decoration-cyan motion-reduce:transition-none';

const statusLabels: Record<PublicationStatus, string> = {
  [PublicationStatus.Accepted]: 'Accepted',
  [PublicationStatus.Presented]: 'Presented',
  [PublicationStatus.CopyrightPending]: 'IEEE copyright pending',
};

const presentationLabels: Record<PresentationType, string> = {
  [PresentationType.Oral]: 'Oral presentation',
  [PresentationType.Presented]: 'Presented',
};

const initialEntry: TerminalEntry = {
  id: 0,
  command: null,
  output: (
    <p>
      <span className="text-foreground">{profile.name}</span>
      {` — ${profile.headline}.`}
      <span className="block">
        Type <span className="text-cyan">help</span> to see available commands.
      </span>
    </p>
  ),
};

function isCommand(value: string): value is Command {
  return COMMANDS.some((command) => command.name === value);
}

function commandResult(command: Exclude<Command, 'clear'>): CommandResult {
  switch (command) {
    case 'help':
      return {
        announcement: 'Help output added.',
        output: (
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1">
            {COMMANDS.map((entry) => (
              <div key={entry.name} className="contents">
                <dt className="text-cyan">{entry.name}</dt>
                <dd className="min-w-0">{entry.description}</dd>
              </div>
            ))}
          </dl>
        ),
      };
    case 'about':
      return {
        announcement: 'About output added.',
        output: (
          <div className="space-y-2">
            <p className="text-foreground">
              {profile.name} — {profile.headline}
            </p>
            <p>{profile.positioning}</p>
            <p>Based in {profile.location}.</p>
          </div>
        ),
      };
    case 'research':
      return {
        announcement: 'Research output added.',
        output: (
          <div className="space-y-2">
            <p className="text-foreground">Research interests</p>
            <ul className="space-y-1">
              {profile.researchInterests.map((interest) => (
                <li key={interest} className="flex gap-2">
                  <span aria-hidden="true" className="shrink-0 text-cyan">
                    &gt;
                  </span>
                  <span className="min-w-0">{interest}</span>
                </li>
              ))}
            </ul>
            <p>
              Type <span className="text-cyan">publications</span> to see the
              publication list.
            </p>
          </div>
        ),
      };
    case 'projects':
      return {
        announcement: 'Projects output added.',
        output: (
          <ul className="space-y-3">
            {featuredProjects.map((project) => (
              <li key={project.slug} className="min-w-0 space-y-1">
                <p>
                  <a href={`/projects/${project.slug}`} className={linkClassName}>
                    {project.title}
                  </a>
                </p>
                <p>{project.summary}</p>
                <p className="text-xs">{project.technologies.join(' · ')}</p>
              </li>
            ))}
          </ul>
        ),
      };
    case 'publications':
      return {
        announcement: 'Publications output added.',
        output: (
          <ul className="space-y-3">
            {publications.map((publication) => {
              const status = statusLabels[publication.status];
              const venue = publication.venue.includes(String(publication.year))
                ? publication.venue
                : `${publication.venue} ${publication.year}`;
              const presentation = publication.presentation
                ? presentationLabels[publication.presentation]
                : null;

              return (
                <li key={publication.slug} className="min-w-0 space-y-1">
                  <p className="text-foreground">{publication.title}</p>
                  <p>
                    {venue} · {status}
                    {presentation && presentation !== status
                      ? ` · ${presentation}`
                      : ''}
                  </p>
                  {publication.award || publication.paperId ? (
                    <p>
                      {[publication.award, publication.paperId ? `Paper ID ${publication.paperId}` : null]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ),
      };
    case 'skills':
      return {
        announcement: 'Skills output added.',
        output: (
          <dl className="space-y-3">
            {skillCategories.map((category) => (
              <div key={category.slug} className="min-w-0 space-y-1">
                <dt className="text-cyan">{category.title}</dt>
                <dd>{category.items.map((item) => item.name).join(', ')}</dd>
              </div>
            ))}
          </dl>
        ),
      };
    case 'achievements':
      return {
        announcement: 'Achievements output added.',
        output: (
          <ul className="space-y-3">
            {achievements.map((achievement) => (
              <li key={achievement.slug} className="min-w-0 space-y-1">
                <p className="text-foreground">
                  {achievement.placement} — {achievement.title}
                  {achievement.year ? ` (${achievement.year})` : ''}
                </p>
                <p>{achievement.description}</p>
              </li>
            ))}
          </ul>
        ),
      };
    case 'contact':
      return {
        announcement: 'Contact output added.',
        output: (
          <ul className="space-y-1">
            <li>
              Email:{' '}
              <a href={`mailto:${profile.email}`} className={linkClassName}>
                {profile.email}
              </a>
            </li>
            <li>
              LinkedIn:{' '}
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className={linkClassName}
              >
                {profile.linkedinUrl}
              </a>
            </li>
            <li>
              GitHub:{' '}
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={linkClassName}
              >
                {profile.githubUrl}
              </a>
            </li>
            <li>Location: {profile.location}</li>
          </ul>
        ),
      };
    case 'github':
      return {
        announcement: 'GitHub output added.',
        output: (
          <p>
            GitHub:{' '}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={linkClassName}
            >
              {profile.githubUrl}
            </a>
          </p>
        ),
      };
    case 'linkedin':
      return {
        announcement: 'LinkedIn output added.',
        output: (
          <p>
            LinkedIn:{' '}
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className={linkClassName}
            >
              {profile.linkedinUrl}
            </a>
          </p>
        ),
      };
  }
}

export function Terminal({ className, headingLevel = 2 }: TerminalProps) {
  const Heading = headingLevel === 3 ? 'h3' : 'h2';
  const id = useId().replace(/:/g, '');
  const headingId = `${id}-heading`;
  const inputId = `${id}-input`;
  const hintId = `${id}-hint`;
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState<TerminalEntry[]>([initialEntry]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState({ id: 0, text: '' });
  const draftRef = useRef('');
  const nextIdRef = useRef(1);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const output = outputRef.current;
    if (output) {
      output.scrollTo({ top: output.scrollHeight, behavior: 'auto' });
    }
  }, [entries]);

  function addEntry(command: string, result: CommandResult) {
    const entryId = nextIdRef.current;
    nextIdRef.current += 1;
    setEntries((previous) => [
      ...previous,
      { id: entryId, command, output: result.output },
    ]);
    setAnnouncement({ id: entryId, text: result.announcement });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const rawCommand = input.trim();
    if (!rawCommand) return;

    const normalizedCommand = rawCommand.toLowerCase();
    setHistory((previous) => [...previous, rawCommand]);
    setHistoryIndex(null);
    draftRef.current = '';
    setInput('');

    if (normalizedCommand === 'clear') {
      const entryId = nextIdRef.current;
      nextIdRef.current += 1;
      setEntries([]);
      setAnnouncement({ id: entryId, text: 'Terminal cleared.' });
      return;
    }

    if (isCommand(normalizedCommand) && normalizedCommand !== 'clear') {
      addEntry(rawCommand, commandResult(normalizedCommand));
      return;
    }

    addEntry(rawCommand, {
      announcement: 'Unknown command. Type help to see available commands.',
      output: (
        <p>
          Unknown command: <span className="text-foreground">“{rawCommand}”</span>.
          Type <span className="text-cyan">help</span> to see available commands.
        </p>
      ),
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      if (input) event.preventDefault();
      setInput('');
      setHistoryIndex(null);
      draftRef.current = '';
      return;
    }

    if (event.key === 'ArrowUp') {
      if (history.length === 0) return;
      event.preventDefault();
      if (historyIndex === null) {
        draftRef.current = input;
        const nextIndex = history.length - 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      } else {
        const nextIndex = Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      if (historyIndex === null) return;
      event.preventDefault();
      if (historyIndex < history.length - 1) {
        const nextIndex = historyIndex + 1;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      } else {
        setHistoryIndex(null);
        setInput(draftRef.current);
        draftRef.current = '';
      }
    }
  }

  return (
    <section
      aria-labelledby={headingId}
      className={`min-w-0 overflow-hidden rounded-2xl border border-border bg-surface text-foreground ${className ?? ''}`}
    >
      <Heading id={headingId} className="sr-only">
        Interactive terminal
      </Heading>
      <div
        aria-hidden="true"
        className="flex items-center gap-2 border-b border-border px-4 py-3"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-secondary/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-cyan/80" />
        <span className="ml-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          Terminal
        </span>
      </div>

      <div
        ref={outputRef}
        role="region"
        tabIndex={0}
        aria-label="Terminal output"
        className="max-h-[28rem] min-w-0 overflow-y-auto overscroll-contain p-4 font-mono text-sm leading-6 [overflow-wrap:anywhere] sm:p-5"
      >
        {entries.length > 0 ? (
          <div className="space-y-5">
            {entries.map((entry) => (
              <div key={entry.id} className="min-w-0 space-y-2">
                {entry.command ? (
                  <p className="flex min-w-0 gap-2">
                    <span aria-hidden="true" className="shrink-0 text-cyan">
                      $
                    </span>
                    <span className="min-w-0 break-all text-foreground">
                      {entry.command}
                    </span>
                  </p>
                ) : null}
                <div className="min-w-0 text-muted">{entry.output}</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted">
            Type <span className="text-cyan">help</span> to see available commands.
          </p>
        )}
      </div>

      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        <span key={announcement.id}>{announcement.text}</span>
      </p>

      <form onSubmit={handleSubmit} className="border-t border-border p-3 sm:p-4">
        <p id={hintId} className="mb-2 text-xs leading-5 text-muted">
          Type “help” for commands. Use ArrowUp and ArrowDown for command history.
          Escape clears the current input.
        </p>
        <div className="flex items-center gap-2">
          <label htmlFor={inputId} className="sr-only">
            Terminal command
          </label>
          <span aria-hidden="true" className="shrink-0 font-mono text-cyan">
            $
          </span>
          <input
            id={inputId}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            aria-describedby={hintId}
            placeholder="Type a command"
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            className="min-h-11 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 font-mono text-base text-foreground placeholder:text-muted sm:text-sm"
          />
          <button
            type="submit"
            className="min-h-11 shrink-0 rounded-lg border border-border bg-surface-raised px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary motion-reduce:transition-none"
          >
            Run
          </button>
        </div>
      </form>
    </section>
  );
}

export default Terminal;
