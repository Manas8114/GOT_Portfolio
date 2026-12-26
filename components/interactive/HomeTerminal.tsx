'use client';

import dynamic from 'next/dynamic';
import { ChunkErrorBoundary } from './ChunkErrorBoundary';

// Client boundary for the ssr:false dynamic import, so the terminal's
// JavaScript stays out of the homepage first load. The static heading and
// introduction in app/page.tsx remain complete without it.
const Terminal = dynamic(
  () => import('./Terminal').then((mod) => mod.Terminal),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="flex min-h-[24rem] items-center justify-center border border-border border-t-2 border-t-primary bg-background p-6 font-mono text-sm text-muted"
      >
        Loading interactive terminal…
      </div>
    ),
  },
);

export function HomeTerminal() {
  return (
    <ChunkErrorBoundary label="the interactive terminal">
      <Terminal headingLevel={3} />
    </ChunkErrorBoundary>
  );
}
