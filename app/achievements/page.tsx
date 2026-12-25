import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AchievementKind, achievements } from '@/lib/content/achievements';
import { profile } from '@/lib/content/profile';
import { featuredProjects } from '@/lib/content/projects';
import { routeMetadata } from '@/lib/site';

export const metadata = routeMetadata({
  title: 'Awards & Achievements',
  description: `${achievements.length} competition and paper awards earned by ${profile.name}: ${achievements
    .map((achievement) => `${achievement.placement} at ${achievement.title}`)
    .join('; ')}.`,
  path: '/achievements',
  keywords: [profile.name, ...achievements.map((achievement) => `${achievement.placement} ${achievement.title}`)],
  social: {
    title: 'Awards & Achievements',
    kicker: 'Competition and paper awards',
    subtitle: `${achievements.length} awards, including first place at ITU Build-a-thon 4.0 and the UCD Hackathon, and Best Paper in Section at ICETEA 2026.`,
  },
});

const shellClass = 'mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12';
const eyebrowClass =
  "flex items-center gap-3 text-sm font-semibold text-primary before:h-px before:w-10 before:bg-primary before:content-['']";
const focusClass =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary';
const linkClass = `inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline decoration-primary/50 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-foreground ${focusClass}`;

export default function AchievementsPage() {
  const competitionCount = achievements.filter(
    (achievement) => achievement.kind === AchievementKind.Competition,
  ).length;
  const paperAwardCount = achievements.filter(
    (achievement) => achievement.kind === AchievementKind.PaperAward,
  ).length;

  return (
    <main className="text-foreground">
      <div className={`${shellClass} pb-24 pt-16 sm:pt-20 lg:pb-32 lg:pt-24`}>
        <header className="grid gap-12 border-b border-border pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <div className="lg:col-span-8">
            <p className={eyebrowClass}>Achievement wall</p>
            <h1 className="mt-6 max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
              Recognition, documented plainly.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="border-t border-border pt-5 text-lg leading-8 text-muted">
              {achievements.length} confirmed awards: {competitionCount} competition results and{' '}
              {paperAwardCount} paper award, including{' '}
              {achievements
                .map((achievement) => `${achievement.placement} at ${achievement.title}`)
                .join(', ')}
              .
            </p>
          </div>
        </header>

        <section aria-labelledby="awards-heading" className="pt-16 lg:pt-24">
          <h2 id="awards-heading" className="sr-only">
            Awards and competition results
          </h2>
          <ul className="border-t border-border">
            {achievements.map((achievement) => {
              const isPaperAward = achievement.kind === AchievementKind.PaperAward;
              const relatedFeaturedProject = achievement.relatedProjectSlug
                ? featuredProjects.find((project) => project.slug === achievement.relatedProjectSlug)
                : undefined;

              return (
                <li key={achievement.slug}>
                  <article className="evidence-row reveal grid gap-8 border-b border-border py-10 lg:grid-cols-12 lg:py-12">
                    <div className="lg:col-span-3">
                      <p className="font-heading text-3xl font-medium leading-tight text-primary">
                        {achievement.placement}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-muted">
                        {isPaperAward ? 'Paper award' : 'Competition'}
                        {achievement.year ? ` · ${achievement.year}` : ''}
                      </p>
                    </div>

                    <div className="lg:col-span-9 lg:border-l lg:border-border lg:pl-10">
                      <h3 className="max-w-4xl text-3xl font-medium leading-tight tracking-[-0.03em] sm:text-4xl">
                        {achievement.title}
                      </h3>
                      <p className="mt-4 max-w-3xl leading-8 text-muted">
                        {achievement.description}
                      </p>

                      {achievement.relatedPublicationSlug ? (
                        <Link href="/research" className={`${linkClass} mt-6`}>
                          View research
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      ) : null}
                      {relatedFeaturedProject ? (
                        <Link
                          href={`/projects/${relatedFeaturedProject.slug}`}
                          className={`${linkClass} mt-6`}
                        >
                          View {relatedFeaturedProject.title}
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      ) : achievement.relatedProjectSlug ? (
                        <Link href="/projects" className={`${linkClass} mt-6`}>
                          View projects
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                      ) : null}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}
