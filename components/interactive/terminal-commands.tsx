import type { ReactNode } from 'react';
import { achievements } from '@/lib/content/achievements';
import { profile } from '@/lib/content/profile';
import { featuredProjects } from '@/lib/content/projects';
import { notes } from '@/lib/content/notes';
import {
  publicationStatusLabels as statusLabels,
  presentationLabels,
  publications,
} from '@/lib/content/publications';
import { skillCategories } from '@/lib/content/skills';
import { applyLabTheme, isLabTheme, LAB_THEMES } from '@/lib/lab-theme';
import { isSoundEnabled, playLabSound, setSoundEnabled } from '@/lib/lab-sound';

export interface TerminalEntry {
  id: number;
  command: string | null;
  output: ReactNode;
}

export interface CommandResult {
  output: ReactNode;
  announcement: string;
}

export const initialEntry: TerminalEntry = {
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

export const linkClassName =
  'break-all text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground hover:decoration-primary motion-reduce:transition-none';

export const COMMANDS = [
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

export type Command = (typeof COMMANDS)[number]['name'];

export const OPEN_ROUTES = {
  home: '/',
  about: '/about',
  research: '/research',
  publications: '/research',
  projects: '/projects',
  notes: '/notes',
  achievements: '/achievements',
  contact: '/contact',
} as const;

export type OpenRoute = keyof typeof OPEN_ROUTES;

export const OPEN_TARGETS = [
  ...Object.keys(OPEN_ROUTES),
  ...featuredProjects.map((project) => project.slug),
  ...notes.map((note) => note.slug),
  ...publications.map((publication) => publication.slug),
];

export const SUGGESTED_COMMANDS = [
  'help',
  'simulate astra',
  'bench cuda',
  'theme phosphor',
  'projects',
  'fortune',
] as const;

export const FORTUNES = [
  'All models are wrong; some are fast enough to benchmark twice.',
  'A safety shield you never inspect is just a very polite comment.',
  'First make it honest, then make it fast, then make it pretty.',
  'Before trusting a 3x speedup, ask what baseline it raced against.',
  'Explore early, exploit later, and always log your random seed.',
] as const;

let fortuneCounter = 0;

export function extraCommandResult(rawCommand: string, commandName: string, args: string[]): CommandResult | null {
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

export function isCommand(value: string): value is Command {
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

export function commandResult(command: StandardCommand): CommandResult {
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