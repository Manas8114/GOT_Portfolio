import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const routes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
] as const;

const externalLinks = [
  { href: "https://linkedin.com/in/manas-sharma-516539407", label: "LinkedIn" },
  { href: "https://github.com/Manas8114", label: "GitHub" },
] as const;

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 md:flex-row md:justify-between lg:px-8">
        <div className="max-w-sm">
          <p className="font-heading text-lg font-semibold tracking-tight text-foreground">
            Manas Sharma<span aria-hidden="true" className="text-cyan">.</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            Based in Dublin, Ireland · University College Dublin (UCD)
          </p>
          <a
            href="mailto:manassharma8114@gmail.com"
            className="mt-4 inline-block text-sm font-medium text-primary hover:text-cyan"
          >
            manassharma8114@gmail.com
          </a>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
            {routes.map((route) => (
              <li key={route.href}>
                <Link href={route.href} className="text-muted hover:text-foreground">
                  {route.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-6 text-sm md:flex-col md:gap-2">
          {externalLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-muted hover:text-foreground"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" size={14} />
                <span className="sr-only">(opens in new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-4 py-4 text-xs text-muted sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Manas Sharma
        </div>
      </div>
    </footer>
  );
}
