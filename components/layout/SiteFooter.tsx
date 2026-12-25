import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/content/profile";
import { DublinClock, LabControls } from "./LabControls";

const routes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/notes", label: "Notes" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
] as const;

const externalLinks = [
  { href: profile.linkedinUrl, label: "LinkedIn" },
  { href: profile.githubUrl, label: "GitHub" },
] as const;

const linkClass =
  "inline-flex min-h-11 items-center gap-1 text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none";

export default function SiteFooter() {
  return (
    <footer className="border-t-2 border-primary bg-background">
      <div className="mx-auto grid w-full max-w-[88rem] gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="font-heading text-6xl font-medium leading-[0.95] tracking-[-0.04em] text-foreground sm:text-8xl">
            Manas Sharma<span aria-hidden="true" className="text-primary">.</span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            Research and engineering in reinforcement learning, explainable AI, and intelligent systems. Based in Dublin, Ireland, at University College Dublin (UCD).
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-7 inline-flex min-h-11 items-center whitespace-nowrap text-[clamp(1rem,4.5vw,1.125rem)] font-semibold text-primary underline decoration-primary/50 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none"
          >
            {profile.email}
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <p className="flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-8 before:bg-primary before:content-['']">Index</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-8 lg:grid-cols-1">
            {routes.map((route) => (
              <li key={route.href}>
                <Link href={route.href} className={linkClass}>
                  {route.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <p className="flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-8 before:bg-primary before:content-['']">Elsewhere</p>
          <ul className="mt-4 flex gap-6 lg:flex-col lg:gap-0">
            {externalLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer" className={linkClass}>
                  {link.label}
                  <ArrowUpRight aria-hidden="true" size={14} />
                  <span className="sr-only">(opens in new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-[88rem] flex-wrap items-center justify-between gap-4 px-5 py-5 font-mono text-xs text-muted sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <DublinClock />
          </div>
          <LabControls />
        </div>
      </div>
    </footer>
  );
}
