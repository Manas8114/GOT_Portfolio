import { profile } from '@/lib/content/profile';
import { routeMetadata } from '@/lib/site';

export const metadata = routeMetadata({
  title: 'Contact',
  description: `Contact ${profile.name}, ${profile.headline}, based in ${profile.location}. ${profile.positioning}`,
  path: '/contact',
});

const focusClass =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55D6E8]';
const linkClass = `group flex min-h-24 flex-col justify-between rounded-2xl border border-white/10 bg-[#10121A] p-6 transition-colors motion-reduce:transition-none hover:border-[#6C8CFF]/70 ${focusClass}`;

const displayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const contactLinks = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: displayUrl(profile.linkedinUrl),
    href: profile.linkedinUrl,
    external: true,
  },
  {
    label: 'GitHub',
    value: displayUrl(profile.githubUrl),
    href: profile.githubUrl,
    external: true,
  },
] as const;

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-16 text-white sm:px-8 lg:py-24">
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#55D6E8] uppercase">
          Contact
        </p>
        <h1 className="mt-4 text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl">
          Let&apos;s talk research and engineering
        </h1>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">
          I am {profile.name} — {profile.headline},
          based in {profile.location}. {profile.positioning}
        </p>
      </header>

      <section aria-labelledby="contact-options-heading" className="mt-12 lg:mt-16">
        <h2 id="contact-options-heading" className="sr-only">
          Contact options
        </h2>
        <ul className="grid gap-5 md:grid-cols-3">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className={linkClass}
              >
                <span className="font-mono text-xs tracking-[0.2em] text-[#A78BFA] uppercase">
                  {link.label}
                </span>
                <span className="mt-6 font-medium break-words text-white group-hover:text-[#55D6E8]">
                  {link.value}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="cv-heading"
        className="mt-8 rounded-2xl border border-[#6C8CFF]/35 bg-[#10121A] p-6 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10"
      >
        <div className="max-w-2xl">
          <h2 id="cv-heading" className="text-2xl font-semibold sm:text-3xl">
            Curriculum vitae
          </h2>
          <p className="mt-3 leading-8 text-white/70">
            Download a concise CV covering my education at UCD and SRM, research, projects,
            achievements, and selected certificates.
          </p>
        </div>
        <a
          href="/Manas_Sharma_CV.pdf"
          download
          className={`mt-6 inline-flex shrink-0 rounded-full bg-[#6C8CFF] px-6 py-3 font-semibold text-[#08090D] transition-colors motion-reduce:transition-none hover:bg-[#55D6E8] lg:mt-0 ${focusClass}`}
        >
          Download CV
        </a>
      </section>
    </main>
  );
}
