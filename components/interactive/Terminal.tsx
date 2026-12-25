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
import { usePathname, useRouter } from 'next/navigation';
import { achievements } from '@/lib/content/achievements';
import { profile } from '@/lib/content/profile';
import { featuredProjects } from '@/lib/content/projects';
import { notes } from '@/lib/content/notes';
import {
  PresentationType,
  PublicationStatus,
  publications,
} from '@/lib/content/publications';
import { skillCategories } from '@/lib/content/skills';
import { applyLabTheme, isLabTheme, LAB_THEMES } from '@/lib/lab-theme';
import { isSoundEnabled, playLabSound, setSoundEnabled } from '@/lib/lab-sound';

export interface TerminalProps {
  className?: string;
  headingLevel?: 2 | 3;
  autoFocusInput?: boolean;
  onNavigate?: () => void;
}

const COMMANDS = [
  { name: 'help', description: 'Show available commands' },
  { name: 'whoami', description: 'Show a concise verified profile summary' },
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
  {
    name: 'open',
    description: 'Open a page, featured project, or publication: open <slug>',
  },
  { name: 'simulate', description: 'Run a documented trace: simulate astra' },
  { name: 'bench', description: 'Show ASCII benchmark bars: bench cuda' },
  { name: 'theme', description: 'Switch lamp accent: theme brass|phosphor|blueprint' },
  { name: 'sound', description: 'Toggle lab audio cues: sound on|off' },
  { name: 'fortune', description: 'Draw a short systems & ML aphorism' },
  { name: 'ls', description: 'List files in this research lab' },
  { name: 'cv', description: 'Download Manas_Sharma_CV.pdf' },
  { name: 'date', description: 'Show local and Dublin time' },
  { name: 'clear', description: 'Clear terminal output' },
] as const;

type Command = (typeof COMMANDS)[number]['name'];

const OPEN_ROUTES = {
  home: '/',
  about: '/about',
  research: '/research',
  publications: '/research',
  projects: '/projects',
  notes: '/notes',
  achievements: '/achievements',
  contact: '/contact',
} as const;

type OpenRoute = keyof typeof OPEN_ROUTES;

const OPEN_TARGETS = [
  ...Object.keys(OPEN_ROUTES),
  ...featuredProjects.map((project) => project.slug),
  ...notes.map((note) => note.slug),
  ...publications.map((publication) => publication.slug),
];

const SUGGESTED_COMMANDS = [
  'help',
  'simulate astra',
  'bench cuda',
  'theme phosphor',
  'projects',
  'fortune',
] as const;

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
  'break-all text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground hover:decoration-primary motion-reduce:transition-none';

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
        Type <span className="text-primary">help</span>, choose a command below, or try{' '}
        <span className="text-primary">open trust-rl-plus-plus</span>.
      </span>
    </p>
  ),
};

const FORTUNES = [
  'All models are wrong; some are fast enough to benchmark twice.',
  'A safety shield you never inspect is just a very polite comment.',
  'First make it honest, then make it fast, then make it pretty.',
  'Before trusting a 3x speedup, ask what baseline it raced against.',
  'Explore early, exploit later, and always log your random seed.',
] as const;

let fortuneCounter = 0;

function extraCommandResult(rawCommand: string, commandName: string, args: string[]): CommandResult | null {
  const argText = args.join(' ').trim();

  if (commandName === 'simulate') {
    if (argText !== 'astra') {
      return {
        announcement: 'Usage: simulate astra.',
        output: (
          <p>
            Usage: <span className="text-primary">simulate astra</span> (runs the documented O-RAN self-healing sequence).
          </p>
        ),
      };
    }
    playLabSound('chime');
    return {
      announcement: 'ASTRA self-healing sequence displayed.',
      output: (
        <pre className="overflow-x-auto font-mono text-xs leading-6 text-foreground">
{`[01] DETECT     O-RAN xApp telemetry anomaly flagged
[02] CLASSIFY   Fault class isolated (EWC-protected model)
[03] SIMULATE   Digital twin verifies recovery action
[04] HEAL       E2 interface dispatches autonomous fix
────────────────────────────────────────────────────────
Documented end-to-end time : ≈ 11.4 seconds
Manual NOC baseline        : 2–3 days`}
        </pre>
      ),
    };
  }

  if (commandName === 'bench') {
    if (argText !== 'cuda') {
      return {
        announcement: 'Usage: bench cuda.',
        output: (
          <p>
            Usage: <span className="text-primary">bench cuda</span> (displays documented BayesOpt-CUDA speed-ups).
          </p>
        ),
      };
    }
    return {
      announcement: 'BayesOpt-CUDA benchmark bars displayed.',
      output: (
        <pre className="overflow-x-auto font-mono text-xs leading-6 text-foreground">
{`BayesOpt-CUDA (separate documented measurements)
────────────────────────────────────────────────────────
Kernel-level tiled 16×16 RBF   ████████████████████ 3.26×
  baseline: PyTorch  |  hardware: not documented

FP16 mixed precision           █████████████▌       2.21×
  baseline: not documented  |  hardware: RTX 5080 / Blackwell`}
        </pre>
      ),
    };
  }

  if (commandName === 'theme') {
    if (!argText) {
      return {
        announcement: 'Theme options displayed.',
        output: (
          <p>
            Usage: <span className="text-primary">theme {'<brass|phosphor|blueprint>'}</span>. Available:{' '}
            {LAB_THEMES.map((t) => t.id).join(', ')}.
          </p>
        ),
      };
    }
    if (!isLabTheme(argText)) {
      return {
        announcement: `Unknown theme ${argText}.`,
        output: (
          <p>
            Unknown theme <span className="text-foreground">“{argText}”</span>. Try{' '}
            <span className="text-primary">brass</span>,{' '}
            <span className="text-primary">phosphor</span>, or{' '}
            <span className="text-primary">blueprint</span>.
          </p>
        ),
      };
    }
    applyLabTheme(argText);
    playLabSound('toggle');
    return {
      announcement: `Accent theme changed to ${argText}.`,
      output: (
        <p>
          Lab lamp switched to <span className="text-primary">{argText}</span>.
        </p>
      ),
    };
  }

  if (commandName === 'sound') {
    if (argText === 'on') {
      setSoundEnabled(true);
      return {
        announcement: 'Lab sound effects enabled.',
        output: <p>Lab audio cues: <span className="text-primary">on</span>.</p>,
      };
    }
    if (argText === 'off') {
      setSoundEnabled(false);
      return {
        announcement: 'Lab sound effects muted.',
        output: <p>Lab audio cues: <span className="text-foreground">off</span>.</p>,
      };
    }
    const current = isSoundEnabled() ? 'on' : 'off';
    return {
      announcement: `Sound is currently ${current}.`,
      output: (
        <p>
          Sound is currently <span className="text-primary">{current}</span>. Use{' '}
          <span className="text-primary">sound on</span> or{' '}
          <span className="text-primary">sound off</span>.
        </p>
      ),
    };
  }

  if (commandName === 'fortune') {
    const quote = FORTUNES[fortuneCounter % FORTUNES.length];
    fortuneCounter += 1;
    return {
      announcement: quote,
      output: <p className="italic text-foreground">“{quote}”</p>,
    };
  }

  if (commandName === 'coffee') {
    playLabSound('chime');
    return {
      announcement: 'Coffee brewed.',
      output: (
        <pre className="font-mono text-xs leading-5 text-primary">
{`   ( (
    ) )
  ........
  |      |]
  \\      /   Fresh pour. Ready for another epoch.
   \`----'`}
        </pre>
      ),
    };
  }

  if (commandName === 'ls') {
    return {
      announcement: 'Directory listing displayed.',
      output: (
        <p className="font-mono text-xs leading-6 text-foreground">
          about/  research/  projects/  notes/  achievements/  contact/  <span className="text-primary">thesis.txt</span>  Manas_Sharma_CV.pdf
        </p>
      ),
    };
  }

  if (commandName === 'cat' && argText === 'thesis.txt') {
    return {
      announcement: 'thesis.txt displayed.',
      output: (
        <p className="max-w-xl leading-6 text-foreground">
          Intelligent systems should do more than optimize a reward curve: they should stay bounded by verifiable safety rules, explain their decisions in plain language, and recover gracefully when the real world shifts.
        </p>
      ),
    };
  }

  if (commandName === 'date') {
    const now = new Date();
    let dublin = '';
    try {
      dublin = new Intl.DateTimeFormat('en-IE', {
        timeZone: 'Europe/Dublin',
        dateStyle: 'medium',
        timeStyle: 'medium',
      }).format(now);
    } catch {
      dublin = 'unavailable';
    }
    return {
      announcement: 'Local and Dublin time displayed.',
      output: (
        <div className="space-y-1">
          <p>Local: {now.toString()}</p>
          <p>Dublin: {dublin}</p>
        </div>
      ),
    };
  }

  if (commandName === 'cv') {
    playLabSound('chime');
    if (typeof document !== 'undefined') {
      const anchor = document.createElement('a');
      anchor.href = '/Manas_Sharma_CV.pdf';
      anchor.download = 'Manas_Sharma_CV.pdf';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }
    return {
      announcement: 'CV download started.',
      output: (
        <p>
          Downloading{' '}
          <a href="/Manas_Sharma_CV.pdf" download className={linkClassName}>
            Manas_Sharma_CV.pdf
          </a>
          …
        </p>
      ),
    };
  }

  if (rawCommand.toLowerCase() === 'sudo hire manas') {
    playLabSound('chime');
    return {
      announcement: 'Permission granted. Contact details shown.',
      output: (
        <div className="space-y-2">
          <p className="text-primary">Permission granted.</p>
          <p>
            Reach out directly at{' '}
            <a href={`mailto:${profile.email}`} className={linkClassName}>
              {profile.email}
            </a>{' '}
            or browse{' '}
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className={linkClassName}>
              LinkedIn
            </a>
            .
          </p>
        </div>
      ),
    };
  }

  return null;
}

function isCommand(value: string): value is Command {
  return COMMANDS.some((command) => command.name === value);
}

type StandardCommand = Exclude<
  Command,
  | 'clear'
  | 'open'
  | 'simulate'
  | 'bench'
  | 'theme'
  | 'sound'
  | 'fortune'
  | 'ls'
  | 'cv'
  | 'date'
>;

function commandResult(command: StandardCommand): CommandResult {
  switch (command) {
    case 'help':
      return {
        announcement: 'Help output added.',
        output: (
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1">
            {COMMANDS.map((entry) => (
              <div key={entry.name} className="contents">
                <dt className="text-primary">{entry.name}</dt>
                <dd className="min-w-0">{entry.description}</dd>
              </div>
            ))}
          </dl>
        ),
      };
    case 'whoami':
      return {
        announcement: 'Whoami output added.',
        output: (
          <div className="space-y-2">
            <p className="text-foreground">
              {profile.name} — {profile.headline}
            </p>
            <p>{profile.positioning}</p>
            <p>Location: {profile.location}</p>
            <p>Research interests: {profile.researchInterests.join(', ')}</p>
            <p>
              Try <span className="text-primary">open projects</span> or{' '}
              <span className="text-primary">open publications</span> to explore the
              verified work.
            </p>
          </div>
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
                  <span aria-hidden="true" className="shrink-0 text-primary">
                    &gt;
                  </span>
                  <span className="min-w-0">{interest}</span>
                </li>
              ))}
            </ul>
            <p>
              Type <span className="text-primary">publications</span> to see the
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
                <dt className="text-primary">{category.title}</dt>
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

function TerminalEntryItem({ entry }: { entry: TerminalEntry }) {
  const outputRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  async function copyOutput() {
    const text = outputRef.current?.innerText?.trim() ?? '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be unavailable (insecure context or permission denied).
    }
  }

  return (
    <div className="group/entry min-w-0 space-y-2">
      <div className="flex min-w-0 items-start gap-2">
        {entry.command ? (
          <p className="flex min-w-0 flex-1 gap-2">
            <span aria-hidden="true" className="shrink-0 text-primary">
              $
            </span>
            <span className="min-w-0 break-all text-foreground">
              {entry.command}
            </span>
          </p>
        ) : (
          <span className="flex-1" />
        )}
        <button
          type="button"
          onClick={copyOutput}
          aria-label={
            copied
              ? 'Output copied to clipboard'
              : `Copy output${entry.command ? ` of ${entry.command}` : ''}`
          }
          className="shrink-0 border-b border-transparent px-1.5 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background motion-reduce:transition-none"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div ref={outputRef} className="min-w-0 text-muted">
        {entry.output}
      </div>
    </div>
  );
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
