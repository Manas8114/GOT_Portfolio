'use client';

import dynamic from 'next/dynamic';

// Client boundary for the ssr:false dynamic import, so the constellation's
// JavaScript stays out of the homepage's first load. The server-rendered
// static technology index in app/page.tsx remains complete without it.
const Constellation = dynamic(
  () => import('./Constellation').then((mod) => mod.Constellation),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="flex min-h-[36rem] items-center justify-center rounded-3xl border border-border bg-surface p-6 text-sm text-muted lg:min-h-[42rem]"
      >
        Loading technology constellation…
      </div>
    ),
  },
);

export function HomeConstellation() {
  return (
    <Constellation
      variant="technology"
      headingLevel={3}
      heading="Technology constellation preview"
      description="Select a labelled language, system, or tool to see the projects, publications, and related skills documented as connected to it."
    />
  );
}
