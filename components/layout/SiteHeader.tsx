"use client";

import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, Search, X } from "lucide-react";
import { TerminalLauncher } from "../interactive/TerminalLauncher";

// Creating the lazy component does not load it; the import runs only when it
// is first rendered, which happens on first open intent below, so cmdk, Radix
// Dialog, and the palette's content stay out of first-load JS. A fresh lazy
// component is created after a load error because React caches a rejected
// lazy promise, which would otherwise make retrying impossible.
const createCommandPalette = () =>
  lazy(async () => {
    const paletteModule = await import("../interactive/CommandPalette");
    return { default: paletteModule.CommandPalette };
  });

// Keeps a failed palette chunk from taking down the header and navigation.
class PaletteErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

const routes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/notes", label: "Notes" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
] as const;

const cvLinkClass =
  "min-h-11 items-center justify-center gap-2 bg-primary px-4 py-2 text-sm font-semibold text-background transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none";

export default function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteLoaded, setPaletteLoaded] = useState(false);
  const [CommandPalette, setCommandPalette] = useState(createCommandPalette);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const paletteTriggerRef = useRef<HTMLButtonElement>(null);

  const togglePalette = useCallback(() => {
    if (!paletteOpen) {
      // Closing the mobile menu would unmount/hide the focused link and drop
      // focus to body before the lazy palette mounts and records its return
      // target, so hand focus to the trigger first in that path only.
      const mobileNav = document.getElementById("site-mobile-nav");
      if (mobileNav?.contains(document.activeElement)) {
        paletteTriggerRef.current?.focus();
      }
    }
    setPaletteLoaded(true);
    setMobileOpen(false);
    setPaletteOpen((value) => !value);
  }, [paletteOpen]);

  const handlePaletteError = useCallback(() => {
    if (paletteOpen) paletteTriggerRef.current?.focus();
    setPaletteOpen(false);
    setPaletteLoaded(false);
    setCommandPalette(() => createCommandPalette());
  }, [paletteOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        !event.repeat &&
        !event.altKey &&
        !event.shiftKey &&
        event.ctrlKey !== event.metaKey &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        togglePalette();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [togglePalette]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const linkClass = (href: string) =>
    `inline-flex min-h-11 items-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none ${
      isActive(href)
        ? "text-foreground underline decoration-primary decoration-2 underline-offset-8"
        : "text-muted hover:text-foreground"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-16 w-full max-w-[88rem] items-center justify-between gap-3 px-5 sm:px-8 lg:gap-4 lg:px-12">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex min-h-11 items-center font-heading text-base font-semibold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background xl:text-lg"
        >
          Manas Sharma<span aria-hidden="true" className="text-primary">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-4 text-sm lg:flex xl:gap-6">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              aria-current={isActive(route.href) ? "page" : undefined}
              className={linkClass(route.href)}
            >
              {route.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <TerminalLauncher />

          <button
            ref={paletteTriggerRef}
            type="button"
            aria-label={paletteOpen ? "Search ⌘K — close command palette" : "Search ⌘K — open command palette"}
            aria-haspopup="dialog"
            aria-expanded={paletteOpen}
            aria-keyshortcuts="Control+K Meta+K"
            onClick={togglePalette}
            className="inline-flex h-11 min-w-11 items-center justify-center gap-2 border border-border px-2.5 text-sm font-medium text-muted transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none sm:px-3"
          >
            <Search aria-hidden="true" size={16} />
            <span aria-hidden="true" className="hidden xl:inline">
              Search
            </span>
            <kbd
              aria-hidden="true"
              className="hidden rounded-none border border-primary/50 px-2 py-1 font-mono text-[10px] font-semibold text-primary lg:inline-block"
            >
              ⌘K
            </kbd>
          </button>

          <a
            href="/Manas_Sharma_CV.pdf"
            download
            className={`${cvLinkClass} hidden lg:inline-flex lg:px-3 xl:px-4`}
          >
            <Download aria-hidden="true" size={16} />
            Download CV
          </a>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="site-mobile-nav"
            onClick={() => setMobileOpen((value) => !value)}
            className="inline-flex h-11 min-w-11 items-center justify-center gap-2 border border-border px-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none sm:px-4 lg:hidden"
          >
            {mobileOpen ? <X aria-hidden="true" size={16} /> : <Menu aria-hidden="true" size={16} />}
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div id="site-mobile-nav" hidden={!mobileOpen} className="glass-panel border-t border-border lg:hidden">
        <nav aria-label="Mobile" className="mx-auto flex w-full max-w-[88rem] flex-col px-5 py-3 sm:px-8 lg:px-12">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              aria-current={isActive(route.href) ? "page" : undefined}
              onClick={() => setMobileOpen(false)}
              className={`border-b border-border/60 py-2 text-base ${linkClass(route.href)}`}
            >
              {route.label}
            </Link>
          ))}
          <a
            href="/Manas_Sharma_CV.pdf"
            download
            onClick={() => setMobileOpen(false)}
            className={`${cvLinkClass} mt-3 mb-2 inline-flex w-full`}
          >
            <Download aria-hidden="true" size={16} />
            Download CV
          </a>
        </nav>
      </div>

      {paletteLoaded ? (
        <PaletteErrorBoundary onError={handlePaletteError}>
          <Suspense fallback={null}>
            <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
          </Suspense>
        </PaletteErrorBoundary>
      ) : null}
    </header>
  );
}
