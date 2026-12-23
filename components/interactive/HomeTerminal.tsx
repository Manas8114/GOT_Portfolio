'use client';

import dynamic from 'next/dynamic';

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
        className="flex min-h-[24rem] items-center justify-center rounded-2xl border border-border bg-surface p-6 text-sm text-muted"
      >
        Loading interactive terminal…
      </div>
    ),
  },
);

export function HomeTerminal() {
  return <Terminal headingLevel={3} />;
}
