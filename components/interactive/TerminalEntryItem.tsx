import { useEffect, useRef, useState } from 'react';
import type { TerminalEntry } from './terminal-commands';

export function TerminalEntryItem({ entry }: { entry: TerminalEntry }) {
  const outputRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  async function copyOutput() {
    const text = outputRef.current?.innerText?.trim() ?? '';
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be unavailable (insecure context or permission denied).
    }
  }

  return (
    <div className="group/entry min-w-0 space-y-2">
      <div className="flex min-w-0 items-start gap-2">
        {entry.command ? (
          <p className="flex min-w-0 flex-1 gap-2">
            <span aria-hidden="true" className="shrink-0 text-primary">
              $
            </span>
            <span className="min-w-0 break-all text-foreground">
              {entry.command}
            </span>
          </p>
        ) : (
          <span className="flex-1" />
        )}
        <button
          type="button"
          onClick={copyOutput}
          aria-label={
            copied
              ? 'Output copied to clipboard'
              : `Copy output${entry.command ? ` of ${entry.command}` : ''}`
          }
          className="shrink-0 border-b border-transparent px-1.5 py-0.5 font-mono text-[11px] text-muted transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background motion-reduce:transition-none"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div ref={outputRef} className="min-w-0 text-muted">
        {entry.output}
      </div>
    </div>
  );
}
