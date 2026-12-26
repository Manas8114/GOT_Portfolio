'use client';

import { Component, type ReactNode } from 'react';

interface ChunkErrorBoundaryProps {
  children: ReactNode;
  /** Panel-specific wording for the fallback message. */
  label?: string;
  /** Tailwind min-height class reserved before the chunk loads. */
  minHeightClass?: string;
}

const RETRY_KEY = 'chunk-reload-attempted';

/**
 * Catches failed dynamic-chunk loads (e.g. a stale tab referencing chunks
 * from a previous deploy). Retries once via a page reload — a fresh load
 * pulls the current chunk hashes — then shows a manual reload fallback
 * instead of leaving the "Loading…" placeholder spinning forever.
 */
export class ChunkErrorBoundary extends Component<
  ChunkErrorBoundaryProps,
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidMount() {
    try {
      window.sessionStorage.removeItem(RETRY_KEY);
    } catch {
      // Session storage unavailable; the manual fallback still applies.
    }
  }

  componentDidCatch(error: Error) {
    const message = `${error?.name ?? ''} ${error?.message ?? ''}`;
    const isChunkLoadError =
      /chunk|loading (css|script)|failed to fetch|networkerror|import/i.test(message);
    if (!isChunkLoadError) return;
    let alreadyRetried = false;
    try {
      alreadyRetried = window.sessionStorage.getItem(RETRY_KEY) === '1';
      if (!alreadyRetried) {
        window.sessionStorage.setItem(RETRY_KEY, '1');
      }
    } catch {
      return;
    }
    if (!alreadyRetried) {
      window.location.reload();
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div
        role="status"
        className={`flex flex-col items-center justify-center gap-4 ${this.props.minHeightClass ?? 'min-h-[24rem]'} border border-border border-t-2 border-t-primary bg-background p-6 text-center font-mono text-sm text-muted`}
      >
        <p>
          Couldn’t load {this.props.label ?? 'this panel'} — a newer version may
          be available.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex min-h-11 items-center border border-primary px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
        >
          Reload page
        </button>
      </div>
    );
  }
}
