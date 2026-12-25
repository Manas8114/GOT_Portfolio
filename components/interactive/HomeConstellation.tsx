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
        className="flex min-h-[36rem] items-center justify-center border border-border border-t-2 border-t-primary bg-background p-6 font-mono text-sm text-muted lg:min-h-[42rem]"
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
