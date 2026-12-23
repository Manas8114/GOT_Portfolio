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
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55D6E8]';
const linkClass = `inline-flex rounded-full border border-white/15 bg-[#10121A] px-5 py-2.5 font-medium text-white transition-colors motion-reduce:transition-none hover:border-[#55D6E8] hover:text-[#55D6E8] ${focusClass}`;

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70dvh] w-full max-w-6xl items-center px-5 py-20 text-white sm:px-8 lg:py-28">
      <section aria-labelledby="not-found-heading" className="max-w-3xl">
        <p className="font-mono text-sm font-medium tracking-[0.24em] text-[#55D6E8] uppercase">
          404
        </p>
        <h1
          id="not-found-heading"
          className="mt-4 text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl"
        >
          This page could not be found
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
          The address may have changed, or the page may no longer exist. Continue from one of
          the main sections below.
        </p>
        <nav aria-label="Helpful links" className="mt-8">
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
