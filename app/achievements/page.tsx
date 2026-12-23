import Link from 'next/link';
import { AchievementKind, achievements } from '@/lib/content/achievements';
import { profile } from '@/lib/content/profile';
import { featuredProjects } from '@/lib/content/projects';
import { routeMetadata } from '@/lib/site';

export const metadata = routeMetadata({
  title: 'Achievements',
  description: `${achievements.length} competition and paper awards earned by ${profile.name}: ${achievements
    .map((achievement) => `${achievement.placement} at ${achievement.title}`)
    .join('; ')}.`,
  path: '/achievements',
});

const focusClass =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55D6E8]';
const accents = ['#55D6E8', '#6C8CFF', '#A78BFA'] as const;

export default function AchievementsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-16 text-white sm:px-8 lg:py-24">
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#55D6E8] uppercase">
          Achievement wall
        </p>
        <h1 className="mt-4 text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl">
          Achievements
        </h1>
        <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg">
          {achievements.length} confirmed awards:{' '}
          {achievements.filter((a) => a.kind === AchievementKind.Competition).length}{' '}
          competition results and{' '}
          {achievements.filter((a) => a.kind === AchievementKind.PaperAward).length} paper
          award, including{' '}
          {achievements
            .map((achievement) => `${achievement.placement} at ${achievement.title}`)
            .join(', ')}
          .
        </p>
      </header>

      <section aria-labelledby="awards-heading" className="mt-12 lg:mt-16">
        <h2 id="awards-heading" className="sr-only">
          Awards and competition results
        </h2>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, index) => {
            const accent = accents[index % accents.length];
            const isPaperAward = achievement.kind === AchievementKind.PaperAward;
            const relatedFeaturedProject = achievement.relatedProjectSlug
              ? featuredProjects.find((project) => project.slug === achievement.relatedProjectSlug)
              : undefined;

            return (
              <li
                key={achievement.slug}
                className={`rounded-2xl border border-white/10 bg-[#10121A] p-6 sm:p-8 ${
                  index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="rounded-full border px-3 py-1 font-mono text-xs font-medium"
                    style={{ borderColor: accent, color: accent }}
                  >
                    {achievement.placement}
                  </span>
                  <span className="font-mono text-xs tracking-[0.16em] text-white/55 uppercase">
                    {isPaperAward ? 'Paper award' : 'Competition'}
                  </span>
                  {achievement.year ? (
                    <span className="font-mono text-xs text-white/55">{achievement.year}</span>
                  ) : null}
                </div>
                <h3 className="mt-6 text-2xl leading-snug font-semibold">{achievement.title}</h3>
                <p className="mt-4 leading-8 text-white/72">{achievement.description}</p>
                {achievement.relatedPublicationSlug ? (
                  <Link
                    href="/research"
                    className={`mt-6 inline-flex font-medium text-[#55D6E8] underline decoration-[#55D6E8]/40 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-white ${focusClass}`}
                  >
                    View research
                  </Link>
                ) : null}
                {relatedFeaturedProject ? (
                  <Link
                    href={`/projects/${relatedFeaturedProject.slug}`}
                    className={`mt-6 inline-flex font-medium text-[#55D6E8] underline decoration-[#55D6E8]/40 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-white ${focusClass}`}
                  >
                    View {relatedFeaturedProject.title}
                  </Link>
                ) : achievement.relatedProjectSlug ? (
                  <Link
                    href="/projects"
                    className={`mt-6 inline-flex font-medium text-[#55D6E8] underline decoration-[#55D6E8]/40 underline-offset-4 transition-colors motion-reduce:transition-none hover:text-white ${focusClass}`}
                  >
                    View projects
                  </Link>
                ) : null}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
