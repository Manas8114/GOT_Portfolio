'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { Command } from 'cmdk';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLayoutEffect, useRef, useState } from 'react';
import { profile } from '@/lib/content/profile';
import { featuredProjects } from '@/lib/content/projects';
import { notes } from '@/lib/content/notes';
import { publications } from '@/lib/content/publications';

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type EntryKind = 'route' | 'external' | 'email' | 'download';

interface PaletteEntry {
  id: string;
  label: string;
  sublabel?: string;
  hint: string;
  keywords: string[];
  href: string;
  kind: EntryKind;
  publicationSlug?: string;
}

const groups: { heading: string; entries: PaletteEntry[] }[] = [
  {
    heading: 'Pages',
    entries: [
      { id: 'page-home', label: 'Home', hint: '/', keywords: ['homepage', 'start'], href: '/', kind: 'route' },
      { id: 'page-about', label: 'About', hint: '/about', keywords: ['bio', 'education', 'ucd', 'background'], href: '/about', kind: 'route' },
      { id: 'page-research', label: 'Research', hint: '/research', keywords: ['publications', 'papers'], href: '/research', kind: 'route' },
      { id: 'page-projects', label: 'Projects', hint: '/projects', keywords: ['case studies', 'work', 'engineering'], href: '/projects', kind: 'route' },
      { id: 'page-notes', label: 'Notes', hint: '/notes', keywords: ['notes', 'writing', 'engineering notes', 'lab notebook'], href: '/notes', kind: 'route' },
      { id: 'page-achievements', label: 'Achievements', hint: '/achievements', keywords: ['awards', 'competitions', 'hackathons'], href: '/achievements', kind: 'route' },
      { id: 'page-contact', label: 'Contact', hint: '/contact', keywords: ['email', 'reach', 'connect'], href: '/contact', kind: 'route' },
    ],
  },
  {
    heading: 'Featured projects',
    entries: featuredProjects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      sublabel: project.summary,
      hint: 'Case study',
      keywords: ['project', project.summary, ...project.technologies],
      href: `/projects/${project.slug}`,
      kind: 'route' as const,
    })),
  },
  {
    heading: 'Notes',
    entries: notes.map((note) => ({
      id: `note-${note.slug}`,
      label: note.title,
      sublabel: note.summary,
      hint: 'Engineering note',
      keywords: ['note', 'notes', 'writing', ...note.topics],
      href: `/notes/${note.slug}`,
      kind: 'route' as const,
    })),
  },
  {
    heading: 'Publications',
    entries: publications.map((publication) => ({
      id: `publication-${publication.slug}`,
      label: publication.title,
      sublabel: `${publication.venue} · ${publication.year}`,
      hint: 'Publication',
      keywords: [
        'publication',
        'paper',
        publication.venue,
        ...publication.topics,
        ...publication.methodology,
        ...(publication.award ? [publication.award] : []),
      ],
      href: `/research#publication-${publication.slug}`,
      kind: 'route' as const,
      publicationSlug: publication.slug,
    })),
  },
  {
    heading: 'Actions',
    entries: [
      {
        id: 'action-download-cv',
        label: 'Download CV',
        hint: 'PDF',
        keywords: ['resume', 'cv', 'download', 'pdf'],
        href: '/Manas_Sharma_CV.pdf',
        kind: 'download',
      },
      {
        id: 'action-email',
        label: `Email ${profile.name}`,
        hint: profile.email,
        keywords: ['email', 'mail', 'contact', profile.email],
        href: `mailto:${profile.email}`,
        kind: 'email',
      },
      {
        id: 'action-github',
        label: 'GitHub',
        hint: profile.githubUrl.replace('https://', ''),
        keywords: ['github', 'code', 'repositories'],
        href: profile.githubUrl,
        kind: 'external',
      },
      {
        id: 'action-linkedin',
        label: 'LinkedIn',
        hint: profile.linkedinUrl.replace('https://', ''),
        keywords: ['linkedin', 'profile', 'connect'],
        href: profile.linkedinUrl,
        kind: 'external',
      },
    ],
  },
];

/**
 * Controlled command palette. The header owns `open` state and should
 * dynamically import this module on first open so cmdk and Radix Dialog
 * stay out of shared first-load JS. Keep it mounted once loaded (toggle
 * `open` rather than unmounting) so Radix can return focus to the trigger.
 */
export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const suppressReturnFocusRef = useRef(false);
  const [search, setSearch] = useState('');
  const [wasOpen, setWasOpen] = useState(open);

  // Start each open with a clean query.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setSearch('');
  }

  // The palette is opened from a header trigger outside this dialog (there
  // is no Radix Trigger to return focus to), so remember what was focused
  // before Radix moves focus into the dialog and hand it back on close.
  useLayoutEffect(() => {
    if (!open) return;
    suppressReturnFocusRef.current = false;
    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      active !== document.body &&
      !active.closest('[role="dialog"]')
    ) {
      returnFocusRef.current = active;
    }
  }, [open]);

  function handleSelect(entry: PaletteEntry) {
    switch (entry.kind) {
      case 'route': {
        const slug = entry.publicationSlug;
        const onResearch =
          window.location.pathname === '/research' ||
          window.location.pathname === '/research/';
        if (slug && onResearch) {
          // Same-route selection: the explorer clears only the state that
          // excludes this publication, then focuses and scrolls to its card.
          // The event name must match ResearchExplorer. If nothing handles
          // it, fall through to ordinary navigation.
          const detail = { slug, handled: false };
          window.dispatchEvent(
            new CustomEvent('research:reveal-publication', { detail }),
          );
          if (detail.handled) {
            suppressReturnFocusRef.current = true;
            onOpenChange(false);
            if (window.location.hash !== `#publication-${slug}`) {
              window.history.pushState(null, '', entry.href);
            }
            break;
          }
        }
        onOpenChange(false);
        router.push(entry.href);
        break;
      }
      case 'external':
        onOpenChange(false);
        window.open(entry.href, '_blank', 'noopener,noreferrer');
        break;
      case 'email':
      case 'download': {
        onOpenChange(false);
        const link = document.createElement('a');
        link.href = entry.href;
        if (entry.kind === 'download') {
          link.download = 'Manas_Sharma_CV.pdf';
        }
        document.body.appendChild(link);
        link.click();
        link.remove();
        break;
      }
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/35" />
        <Dialog.Content
          className="fixed left-1/2 top-[8vh] z-50 w-[calc(100vw-2rem)] max-w-2xl -translate-x-1/2 overflow-hidden rounded-none border border-border border-t-2 border-t-primary glass-panel text-foreground outline-none sm:top-[12vh]"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            inputRef.current?.focus();
          }}
          onCloseAutoFocus={(event) => {
            if (suppressReturnFocusRef.current) {
              // Explicit same-route publication selection moves focus to
              // the revealed card instead of back to the palette trigger.
              suppressReturnFocusRef.current = false;
              event.preventDefault();
              return;
            }
            const target = returnFocusRef.current;
            if (target?.isConnected) {
              event.preventDefault();
              target.focus();
            }
          }}
        >
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search pages, featured projects, publications and actions. Use the
            arrow keys to move, Enter to open, and Escape to close.
          </Dialog.Description>
          <Command label="Command palette" loop vimBindings={false}>
            <div className="flex items-center gap-3 border-b border-border px-4 focus-within:border-primary">
              <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
              <Command.Input
                ref={inputRef}
                value={search}
                onValueChange={setSearch}
                aria-label="Search pages, projects, publications and actions"
                placeholder="Search pages, projects, publications…"
                className="h-14 w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted"
              />
              <kbd className="hidden shrink-0 rounded-none border border-primary/50 px-2 py-1 font-mono text-[10px] font-semibold text-primary sm:inline-block">
                Esc
              </kbd>
            </div>
            <Command.List
              label="Command results"
              className="max-h-[min(60vh,28rem)] overflow-y-auto overscroll-contain p-2"
            >
              <Command.Empty className="px-4 py-10 text-center text-sm text-muted">
                No results for “{search}”. Try a page, project or publication name.
              </Command.Empty>
              {groups.map((group) => (
                <Command.Group
                  key={group.heading}
                  heading={group.heading}
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-5 [&_[cmdk-group-heading]]:text-sm [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-primary"
                >
                  {group.entries.map((entry) => (
                    <Command.Item
                      key={entry.id}
                      value={entry.id}
                      keywords={[entry.label, ...entry.keywords]}
                      onSelect={() => handleSelect(entry)}
                      className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-none border-l-2 border-transparent px-3 py-3 text-sm text-muted data-[selected=true]:border-primary data-[selected=true]:bg-background data-[selected=true]:text-foreground"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-medium text-foreground">
                          {entry.label}
                        </span>
                        {entry.sublabel ? (
                          <span className="block truncate text-xs text-muted">
                            {entry.sublabel}
                          </span>
                        ) : null}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] font-semibold text-primary">
                        {entry.hint}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </Command.List>
            <div className="flex gap-4 border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted">
              <span>↑↓ Navigate</span>
              <span>↵ Open</span>
              <span>Esc Close</span>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export default CommandPalette;
