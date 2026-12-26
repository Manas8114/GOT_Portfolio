'use client';

import dynamic from 'next/dynamic';
import { ChunkErrorBoundary } from './ChunkErrorBoundary';

/**
 * Client boundary for the ssr:false constellation import, so its JavaScript
 * stays out of the host route's first load. The server-rendered static lists
 * on Home and About remain complete without it.
 */
const Constellation = dynamic(
  () => import('./Constellation').then((mod) => mod.Constellation),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        className="flex min-h-[36rem] items-center justify-center border border-border border-t-2 border-t-primary bg-background p-6 font-mono text-sm text-muted lg:min-h-[42rem]"
      >
        Loading constellation…
      </div>
    ),
  },
);

export interface LazyConstellationProps {
  variant: 'technology' | 'research';
  heading: string;
  description: string;
  headingLevel?: 2 | 3;
}

export function LazyConstellation({
  variant,
  heading,
  description,
  headingLevel = 3,
}: LazyConstellationProps) {
  return (
    <ChunkErrorBoundary label="the constellation" minHeightClass="min-h-[36rem] lg:min-h-[42rem]">
      <Constellation
      variant={variant}
      heading={heading}
      description={description}
      headingLevel={headingLevel}
      showStaticList={false}
      />
    </ChunkErrorBoundary>
  );
}
