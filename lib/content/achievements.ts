export enum AchievementKind {
  Competition = 'competition',
  PaperAward = 'paper-award',
}

export interface Achievement {
  slug: string;
  title: string;
  kind: AchievementKind;
  placement: string;
  description: string;
  year?: number;
  relatedProjectSlug?: string;
  relatedPublicationSlug?: string;
}

export const achievements: Achievement[] = [
  {
    slug: 'itu-build-a-thon-4-first-place',
    title: 'ITU Build-a-thon 4.0',
    kind: AchievementKind.Competition,
    placement: 'First Place',
    description: 'Developed intent-driven AI-native network slicing for rural ATSC 3.0 broadcasting.',
    year: 2026,
    relatedProjectSlug: 'intent-driven-atsc-slicing',
  },
  {
    slug: 'ucd-hackathon-first-place',
    title: 'UCD Hackathon',
    kind: AchievementKind.Competition,
    placement: 'First Place',
    description: 'First place at the UCD Hackathon.',
    year: 2026,
  },
  {
    slug: 'itu-build-a-thon-5-first-place',
    title: 'ITU Build-a-thon 5.0',
    kind: AchievementKind.Competition,
    placement: 'First Place',
    description: 'First place at ITU Build-a-thon 5.0.',
  },
  {
    slug: 'iit-delhi-build-a-thon-3-first-place',
    title: 'IIT Delhi Build-a-thon 3.0',
    kind: AchievementKind.Competition,
    placement: 'First Place',
    description: 'Won first place at the Build-a-thon 3.0 held at IIT Delhi for innovative technology solutions.',
    year: 2024,
  },
  {
    slug: 'ai-agentic-battle-second-place',
    title: 'AI Agentic Battle',
    kind: AchievementKind.Competition,
    placement: 'Second Place',
    description: 'Secured second position in the AI Agentic Battle competition for developing advanced AI agent systems.',
    year: 2024,
  },
  {
    slug: 'icetea-2026-best-paper-in-section',
    title: 'ICETEA 2026',
    kind: AchievementKind.PaperAward,
    placement: 'Best Paper in Section',
    description: 'Best Paper in Section for uncertainty-aware spatial modeling of electric vehicle adoption in India.',
    year: 2026,
    relatedPublicationSlug: 'uncertainty-aware-spatial-ev-adoption-india',
  },
];
