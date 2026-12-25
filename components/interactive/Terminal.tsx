'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { featuredProjects } from '@/lib/content/projects';
import { notes } from '@/lib/content/notes';
import { publications } from '@/lib/content/publications';
import { playLabSound } from '@/lib/lab-sound';
import {
  commandResult,
  extraCommandResult,
  initialEntry,
  isCommand,
  COMMANDS,
  OPEN_ROUTES,
  OPEN_TARGETS,
  SUGGESTED_COMMANDS,
  type CommandResult,
  type TerminalEntry,
  type OpenRoute,
} from './terminal-commands';
import { TerminalEntryItem } from './TerminalEntryItem';

export interface TerminalProps {
  className?: string;
  headingLevel?: 2 | 3;
  autoFocusInput?: boolean;
  onNavigate?: () => void;
}

export function Terminal({
  className,
  headingLevel = 2,
  autoFocusInput = false,
  onNavigate,
}: TerminalProps) {
  const router = useRouter();
  const pathname = usePathname();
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
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const output = outputRef.current;
    if (output) {
      output.scrollTo({ top: output.scrollHeight, behavior: 'auto' });
    }
  }, [entries]);

  useEffect(() => {
    if (autoFocusInput) inputRef.current?.focus();
  }, [autoFocusInput]);

  function addEntry(command: string, result: CommandResult) {
    const entryId = nextIdRef.current;
    nextIdRef.current += 1;
    setEntries((previous) => [
      ...previous,
      { id: entryId, command, output: result.output },
    ]);
    setAnnouncement({ id: entryId, text: result.announcement });
  }

  function executeCommand(rawInput: string) {
    const rawCommand = rawInput.trim();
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

    playLabSound('key');
    const [commandName, ...targetParts] = normalizedCommand.split(/\s+/);

    const extra = extraCommandResult(rawCommand, commandName, targetParts);
    if (extra) {
      addEntry(rawCommand, extra);
      return;
    }

    if (commandName === 'open') {
      const target = targetParts.join('-');

      if (!target) {
        addEntry(rawCommand, {
          announcement: 'Open needs a page, project, or publication slug.',
          output: (
            <div className="space-y-2">
              <p>
                Usage: <span className="text-primary">open &lt;slug&gt;</span>
              </p>
              <p>
                Examples: <span className="text-primary">open projects</span>,{' '}
                <span className="text-primary">open trust-rl-plus-plus</span>,{' '}
                <span className="text-primary">open publications</span>.
              </p>
            </div>
          ),
        });
        return;
      }

      const project = featuredProjects.find((item) => item.slug === target);
      const note = notes.find((item) => item.slug === target);
      const publication = publications.find((item) => item.slug === target);
      const route =
        target in OPEN_ROUTES ? OPEN_ROUTES[target as OpenRoute] : null;
      const href =
        route ??
        (project
          ? `/projects/${project.slug}`
          : note
            ? `/notes/${note.slug}`
            : publication
              ? `/research#publication-${publication.slug}`
              : null);
      const label = project?.title ?? note?.title ?? publication?.title ?? target;

      if (!href) {
        addEntry(rawCommand, {
          announcement: `Unknown open target: ${target}.`,
          output: (
            <div className="space-y-2">
              <p>
                Unknown open target:{' '}
                <span className="text-foreground">“{target}”</span>.
              </p>
              <p>
                Try <span className="text-primary">open projects</span>,{' '}
                <span className="text-primary">open publications</span>, or a featured
                project slug such as{' '}
                <span className="text-primary">open bayesopt-cuda</span>.
              </p>
            </div>
          ),
        });
        return;
      }

      addEntry(rawCommand, {
        announcement: `Opening ${label}.`,
        output: (
          <p>
            Opening <span className="text-foreground">{label}</span>…
          </p>
        ),
      });

      if (
        publication &&
        (pathname === '/research' || pathname === '/research/')
      ) {
        const detail = { slug: publication.slug, handled: false };
        window.dispatchEvent(
          new CustomEvent('research:reveal-publication', { detail }),
        );
        if (detail.handled) {
          if (window.location.hash !== `#publication-${publication.slug}`) {
            window.history.pushState(null, '', href);
          }
          onNavigate?.();
          return;
        }
      }

      router.push(href);
      onNavigate?.();
      return;
    }

    if (
      isCommand(normalizedCommand) &&
      normalizedCommand !== 'clear' &&
      normalizedCommand !== 'open' &&
      normalizedCommand !== 'simulate' &&
      normalizedCommand !== 'bench' &&
      normalizedCommand !== 'theme' &&
      normalizedCommand !== 'sound' &&
      normalizedCommand !== 'fortune' &&
      normalizedCommand !== 'ls' &&
      normalizedCommand !== 'cv' &&
      normalizedCommand !== 'date'
    ) {
      addEntry(rawCommand, commandResult(normalizedCommand));
      return;
    }

    addEntry(rawCommand, {
      announcement: 'Unknown command. Type help to see available commands.',
      output: (
        <p>
          Unknown command: <span className="text-foreground">“{rawCommand}”</span>.
          Type <span className="text-primary">help</span> to see available commands.
        </p>
      ),
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    executeCommand(input);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (
      event.key === 'Tab' &&
      !event.shiftKey &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey
    ) {
      const value = input.trimStart().toLowerCase();
      const openMatch = value.match(/^open\s+(\S*)$/);
      const prefix = openMatch ? openMatch[1] : value;
      const candidates = openMatch
        ? OPEN_TARGETS.filter((target) => target.startsWith(prefix))
        : value && !/\s/.test(value)
          ? COMMANDS.map((command) => command.name).filter((name) =>
              name.startsWith(value),
            )
          : [];

      if (candidates.length === 1) {
        const completed = openMatch ? `open ${candidates[0]}` : candidates[0];
        if (completed !== input.trim().toLowerCase()) {
          event.preventDefault();
          setInput(completed);
          const announcementId = nextIdRef.current;
          nextIdRef.current += 1;
          setAnnouncement({
            id: announcementId,
            text: `Completed command: ${completed}.`,
          });
          return;
        }
      }

      if (candidates.length > 1 && prefix) {
        const announcementId = nextIdRef.current;
        nextIdRef.current += 1;
        setAnnouncement({
          id: announcementId,
          text: `Completion suggestions: ${candidates.slice(0, 6).join(', ')}.`,
        });
        // Ambiguous completion deliberately does not preventDefault, so Tab
        // keeps its normal focus-navigation behaviour.
      }
    }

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
      className={`min-w-0 overflow-hidden rounded-none border border-border border-t-2 border-t-primary bg-background text-foreground ${className ?? ''}`}
    >
      <Heading id={headingId} className="sr-only">
        Interactive terminal
      </Heading>
      <div
        aria-hidden="true"
        className="flex items-center gap-3 border-b border-border px-4 py-3 sm:px-5"
      >
        <span className="h-2 w-2 shrink-0 bg-primary" />
        <span className="font-mono text-xs font-semibold text-foreground">
          Verified profile terminal
        </span>
        <span className="ml-auto hidden font-mono text-xs text-muted sm:inline">
          type help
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
              <TerminalEntryItem key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <p className="text-muted">
            Type <span className="text-primary">help</span> to see available commands.
          </p>
        )}
      </div>

      <p role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        <span key={announcement.id}>{announcement.text}</span>
      </p>

      <form onSubmit={handleSubmit} className="border-t border-border p-3 sm:p-4">
        <p id={hintId} className="mb-3 text-xs leading-5 text-muted">
          Type “help” for commands, choose a suggested command, or type “open”
          plus a page, featured-project, or publication slug. Tab completes an
          unambiguous command or open target. ArrowUp and ArrowDown browse
          history; Escape clears the current input. Use the Copy button on any
          output to copy its text.
        </p>
        <div
          role="group"
          aria-label="Suggested terminal commands"
          className="mb-3 flex flex-wrap gap-2"
        >
          {SUGGESTED_COMMANDS.map((command) => (
            <button
              key={command}
              type="button"
              aria-label={`Run terminal command: ${command}`}
              onClick={() => {
                executeCommand(command);
                inputRef.current?.focus();
              }}
              className="min-h-11 rounded-none border-b border-border px-2 py-2 font-mono text-xs font-semibold text-primary transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
            >
              {command}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor={inputId} className="sr-only">
            Terminal command
          </label>
          <span aria-hidden="true" className="shrink-0 font-mono text-primary">
            $
          </span>
          <input
            ref={inputRef}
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
            className="min-h-11 min-w-0 flex-1 rounded-none border border-border bg-surface px-3 py-2 font-mono text-base text-foreground placeholder:text-muted transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none sm:text-sm"
          />
          <button
            type="submit"
            className="min-h-11 shrink-0 rounded-none bg-primary px-5 py-2 text-sm font-semibold text-background transition-colors hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
          >
            Run
          </button>
        </div>
      </form>
    </section>
  );
}

export default Terminal;