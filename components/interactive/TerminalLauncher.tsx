'use client';

import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { Terminal as TerminalIcon, X } from 'lucide-react';

// Creating the lazy component does not load it. The terminal chunk is
// requested only after the launcher button is activated, keeping it out of
// the first-load JavaScript for every route. A fresh lazy component is
// created after a load error because React caches a rejected lazy promise.
const createTerminal = () =>
  lazy(async () => {
    const terminalModule = await import('./Terminal');
    return { default: terminalModule.Terminal };
  });

class TerminalErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    const message = `${error?.name ?? ''} ${error?.message ?? ''}`;
    const isChunkLoadError =
      /chunk|loading (css|script)|failed to fetch|networkerror|import/i.test(message);
    if (isChunkLoadError) {
      let alreadyRetried = false;
      try {
        alreadyRetried = window.sessionStorage.getItem('chunk-reload-attempted') === '1';
        if (!alreadyRetried) {
          window.sessionStorage.setItem('chunk-reload-attempted', '1');
        }
      } catch {
        alreadyRetried = true;
      }
      if (!alreadyRetried) {
        window.location.reload();
        return;
      }
    }
    this.props.onError();
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export function TerminalLauncher() {
  const pathname = usePathname();
  // Remember which route the overlay was opened on: links inside terminal
  // output navigate through the persistent header, and deriving `open` from
  // the pathname closes the overlay on navigation without an effect.
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Adjust state during render when navigation changes the route. This
  // prevents browser Back from reopening an overlay that was left behind
  // on the previous page.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (openPathname !== null) setOpenPathname(null);
  }

  const open = openPathname !== null && openPathname === pathname;
  const [loaded, setLoaded] = useState(false);
  const [Terminal, setTerminal] = useState(createTerminal);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = useCallback((returnFocus = false) => {
    setOpenPathname(null);
    if (returnFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const handleError = useCallback(() => {
    setOpenPathname(null);
    setLoaded(false);
    setTerminal(() => createTerminal());
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    // Keep the command palette from opening behind this modal dialog.
    if (
      !event.repeat &&
      !event.altKey &&
      !event.shiftKey &&
      event.ctrlKey !== event.metaKey &&
      event.key.toLowerCase() === 'k'
    ) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    // The terminal itself uses Escape to clear a non-empty input and marks
    // that event handled; only an unhandled Escape closes the dialog.
    if (event.key === 'Escape' && !event.defaultPrevented) {
      event.preventDefault();
      close(true);
      return;
    }

    if (event.key !== 'Tab') return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);

    if (focusable.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const overlay =
    loaded && open ? (
      <div
        className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/80 px-4 py-4 sm:py-10"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) close(true);
        }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive terminal"
          tabIndex={-1}
          onKeyDown={handleDialogKeyDown}
          className="w-full max-w-3xl outline-none"
        >
          <div className="mb-2 flex justify-end">
            <button
              type="button"
              autoFocus
              aria-label="Close interactive terminal"
              onClick={() => close(true)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-none border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
            >
              <X aria-hidden="true" size={16} />
              Close
            </button>
          </div>

          <TerminalErrorBoundary onError={handleError}>
            <Suspense
              fallback={
                <div
                  role="status"
                  className="flex min-h-[24rem] items-center justify-center rounded-none border border-border border-t-2 border-t-primary bg-background p-6 font-mono text-sm text-muted"
                >
                  Loading interactive terminal…
                </div>
              }
            >
              <Terminal
                headingLevel={2}
                autoFocusInput
                onNavigate={() => close(false)}
              />
            </Suspense>
          </TerminalErrorBoundary>
        </div>
      </div>
    ) : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={open ? 'Close interactive terminal' : 'Open interactive terminal'}
        aria-haspopup="dialog"
        aria-expanded={open}
        title="Interactive terminal"
        onClick={() => {
          if (open) {
            close(true);
          } else {
            setLoaded(true);
            setOpenPathname(pathname);
          }
        }}
        className="inline-flex h-11 min-w-11 items-center justify-center rounded-none border border-border px-2.5 text-sm font-medium text-muted transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
      >
        <TerminalIcon aria-hidden="true" size={17} />
      </button>

      {overlay ? createPortal(overlay, document.body) : null}
    </>
  );
}
