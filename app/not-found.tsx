import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The requested page could not be found.',
  alternates: { canonical: null },
  // Explicit null (not omission, and not images: []) so no og:/twitter:
  // title, description, card, or image is inherited from the root layout.
  // This only holds because the social image is served from app/og/route.tsx
  // rather than the root opengraph-image convention, which Next.js would
  // re-attach to this segment regardless of the nulls.
  openGraph: null,
  twitter: null,
  // A string replaces the root robots object wholesale; the object form
  // would merge with and retain the root googleBot directive, emitting a
  // second, contradictory robots meta on the 404.
  robots: 'noindex, nofollow',
};

const focusClass =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary';
const linkClass = `inline-flex min-h-11 items-center rounded-none border border-border bg-background px-5 py-2.5 font-semibold text-foreground transition-colors motion-reduce:transition-none hover:border-primary hover:text-primary ${focusClass}`;

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70dvh] w-full max-w-[88rem] items-center px-5 py-20 text-foreground sm:px-8 lg:px-12 lg:py-28">
      <section aria-labelledby="not-found-heading" className="w-full max-w-4xl border-t-2 border-primary pt-10">
        <p className="flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-10 before:bg-primary before:content-['']">
          404
        </p>
        <h1
          id="not-found-heading"
          className="mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl"
        >
          This page could not be found
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
          The address may have changed, or the page may no longer exist. Continue from one of
          the main sections below.
        </p>
        <nav aria-label="Helpful links" className="mt-10 border-t border-border pt-8">
          <ul className="flex flex-wrap gap-3">
            <li>
              <Link href="/" className={linkClass}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/research" className={linkClass}>
                Research
              </Link>
            </li>
            <li>
              <Link href="/projects" className={linkClass}>
                Projects
              </Link>
            </li>
          </ul>
        </nav>
      </section>
    </main>
  );
}
