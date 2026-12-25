import { ArrowUpRight, Download } from 'lucide-react';
import { CopyEmailButton } from '@/components/interactive/CopyEmailButton';
import { profile } from '@/lib/content/profile';
import { routeMetadata } from '@/lib/site';

export const metadata = routeMetadata({
  title: 'Contact — Dublin / UCD',
  description: `Contact ${profile.name}, ${profile.headline}, based in ${profile.location}. ${profile.positioning} Research interests: ${profile.researchInterests.join(', ')}.`,
  path: '/contact',
  keywords: [profile.name, 'contact', profile.location, 'University College Dublin', ...profile.researchInterests],
  social: {
    title: 'Contact',
    kicker: 'Dublin / UCD',
    subtitle: `Get in touch with ${profile.name} about research and engineering — email, LinkedIn, or GitHub.`,
  },
});

const shellClass = 'mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12';
const eyebrowClass =
  "flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-10 before:bg-primary before:content-['']";
const focusClass =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary';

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
    <main className="text-foreground">
      <div className={`${shellClass} pb-24 pt-16 sm:pt-20 lg:pb-32 lg:pt-24`}>
        <header className="grid gap-12 border-b border-border pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-8">
            <p className={eyebrowClass}>Contact</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
              Let’s talk research and engineering.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="border-t border-border pt-5 text-lg leading-8 text-muted">
              I am {profile.name} — {profile.headline}, based in {profile.location}.{' '}
              {profile.positioning}
            </p>
          </div>
        </header>

        <section aria-labelledby="contact-options-heading" className="pt-16 lg:pt-24">
          <h2 id="contact-options-heading" className="sr-only">
            Contact options
          </h2>
          <ul className="border-t border-border">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className={`evidence-row group grid min-h-28 grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-3 border-b border-border py-8 transition-colors motion-reduce:transition-none sm:grid-cols-[10rem_minmax(0,1fr)_auto] sm:items-center sm:gap-8 ${focusClass}`}
                >
                  <span className="col-span-2 text-sm font-semibold text-primary sm:col-span-1">{link.label}</span>
                  <span className="min-w-0 whitespace-nowrap font-heading text-[clamp(0.9rem,4vw,2.25rem)] font-medium leading-tight tracking-[-0.035em] group-hover:text-primary">
                    {link.value}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-6 w-6 text-muted transition-colors group-hover:text-primary motion-reduce:transition-none"
                  />
                  {link.external ? <span className="sr-only">(opens in new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <CopyEmailButton />
          </div>
        </section>

        <section
          aria-labelledby="cv-heading"
          className="mt-16 grid gap-10 border-t-2 border-primary py-12 lg:mt-24 lg:grid-cols-12 lg:items-end lg:py-16"
        >
          <div className="lg:col-span-8">
            <p className={eyebrowClass}>Curriculum vitae</p>
            <h2
              id="cv-heading"
              className="mt-4 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl"
            >
              The concise record.
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-muted">
              Download a concise CV covering my education at UCD and SRM, research, projects,
              achievements, and selected certificates.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <a
              href="/Manas_Sharma_CV.pdf"
              download
              className={`inline-flex min-h-12 items-center gap-2 bg-primary px-6 py-3 font-semibold text-background transition-colors motion-reduce:transition-none hover:brightness-110 ${focusClass}`}
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
