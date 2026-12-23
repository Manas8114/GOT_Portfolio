'use client';

import dynamic from 'next/dynamic';

// Client boundary for the ssr:false dynamic import, so the constellation's
// JavaScript stays out of the About route's first load. The static heading
// and introduction in app/about/page.tsx remain complete without it.
const Constellation = dynamic(
  () => import('./Constellation').then((mod) => mod.Constellation),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="flex min-h-[36rem] items-center justify-center rounded-3xl border border-border bg-surface p-6 text-sm text-muted lg:min-h-[42rem]"
      >
        Loading research-interest constellation…
      </div>
    ),
  },
);

export function AboutConstellation() {
  return (
    <Constellation
      variant="research"
      headingLevel={3}
      showStaticList={false}
      heading="Explore documented connections"
      description="Select a labelled topic to see the projects, publications, and related skills documented as connected to it."
    />
  );
}
