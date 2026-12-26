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
import {
  extraCommandResult,
  FORTUNES,
  linkClassName,
  type CommandResult,
} from './terminal-extra-commands';

export { extraCommandResult, FORTUNES, linkClassName, type CommandResult };

export interface TerminalEntry {
  id: number;
  command: string | null;
  output: ReactNode;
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
